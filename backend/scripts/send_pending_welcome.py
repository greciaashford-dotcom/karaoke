"""Envía el correo de bienvenida a clientes suscritos que aún no lo recibieron."""
import asyncio
import os
import sys

from dotenv import load_dotenv
from motor.motor_asyncio import AsyncIOMotorClient

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
load_dotenv(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), ".env"))

from okume.common import now_iso  # noqa: E402
from okume.emails import send_welcome_email  # noqa: E402


async def main(source: str) -> None:
    db = AsyncIOMotorClient(os.environ["MONGO_URL"])[os.environ["DB_NAME"]]
    criteria = {"subscribed": True, "welcomeSentAt": None, **({"source": source} if source else {})}
    pending = await db.clients.find(criteria, {"_id": 0}).to_list(length=None)
    print(f"pendientes={len(pending)}", flush=True)
    sent = failed = 0
    for client in pending:
        if await send_welcome_email(db, client):
            stamp = now_iso()
            await db.clients.update_one({"email": client["email"]}, {"$set": {"welcomeSentAt": stamp, "lastEmailAt": stamp}})
            sent += 1
        else:
            failed += 1
        if (sent + failed) % 10 == 0:
            print(f"progreso enviadas={sent} fallidas={failed}", flush=True)
        await asyncio.sleep(0.7)
    print(f"bienvenidas enviadas={sent} fallidas={failed}", flush=True)


if __name__ == "__main__":
    asyncio.run(main(sys.argv[1] if len(sys.argv) > 1 else ""))
