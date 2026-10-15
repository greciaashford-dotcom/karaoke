"""Importa clientes desde un Excel y envía la bienvenida a los nuevos."""
import asyncio
import os
import sys

import openpyxl
from dotenv import load_dotenv
from motor.motor_asyncio import AsyncIOMotorClient

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
load_dotenv(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), ".env"))

from okume.common import clean, is_email, now_iso  # noqa: E402
from okume.emails import build_client, send_welcome_email  # noqa: E402


def read_rows(path: str, sheet_name: str) -> list[dict]:
    sheet = openpyxl.load_workbook(path, read_only=True, data_only=True)[sheet_name]
    rows = []
    for index, row in enumerate(sheet.iter_rows(values_only=True)):
        if index == 0:
            continue
        name, email, phone = (clean(str(v)) if v is not None else "" for v in row[:3])
        email = email.lower()
        if is_email(email):
            rows.append({"name": name, "email": email, "phone": phone})
    return rows


async def main(path: str, sheet_name: str, send: bool) -> None:
    db = AsyncIOMotorClient(os.environ["MONGO_URL"])[os.environ["DB_NAME"]]
    rows = read_rows(path, sheet_name)
    seen, created, updated = set(), [], 0
    for row in rows:
        if row["email"] in seen:
            continue
        seen.add(row["email"])
        existing = await db.clients.find_one({"email": row["email"]})
        if existing:
            patch = {key: row[key] for key in ("name", "phone") if row[key] and not existing.get(key)}
            if patch:
                await db.clients.update_one({"email": row["email"]}, {"$set": patch})
                updated += 1
            continue
        client = build_client(email=row["email"], name=row["name"], phone=row["phone"], source="peticion-cancion")
        await db.clients.insert_one(dict(client))
        created.append(client)
    print(f"filas={len(rows)} unicos={len(seen)} nuevos={len(created)} actualizados={updated}")

    if not send:
        return
    sent = failed = 0
    for client in created:
        fresh = await db.clients.find_one({"email": client["email"]}, {"_id": 0})
        if fresh.get("welcomeSentAt") or fresh.get("subscribed") is False:
            continue
        if await send_welcome_email(db, fresh):
            stamp = now_iso()
            await db.clients.update_one({"email": client["email"]}, {"$set": {"welcomeSentAt": stamp, "lastEmailAt": stamp}})
            sent += 1
        else:
            failed += 1
        await asyncio.sleep(0.7)
    print(f"bienvenidas enviadas={sent} fallidas={failed}")


if __name__ == "__main__":
    asyncio.run(main(sys.argv[1], sys.argv[2], "--send" in sys.argv))
