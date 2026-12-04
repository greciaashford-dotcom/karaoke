/* Pre-renderiza HTML estático y meta tags para las páginas públicas tras `craco build`. */
const fs = require("fs");
const path = require("path");

const SITE_URL = (process.env.REACT_APP_SITE_URL || "https://okumekaraoke.com").replace(/\/$/, "");
const BUILD = path.join(__dirname, "..", "build");
const BRAND = "Okume Karaoke";
const ADDRESS = "Calle de Coslada, 14, 28028 Madrid";
const PHONE = "+34 680 59 03 64";
const LOGO = "https://assets.zyrosite.com/A1a5zx5q1vs656b0/logo_okume_karaoke-removebg-preview-Yyv0x9rkzXcyLOyo.png";

const nav = `<nav><a href="/">Inicio</a> <a href="/canciones-karaoke-madrid">Canciones karaoke Madrid</a> <a href="/#reservas">Reservas</a></nav>`;
const footer = `<footer><p>${BRAND} · ${ADDRESS} · <a href="tel:+34680590364">${PHONE}</a> · <a href="mailto:info@okumekaraoke.com">info@okumekaraoke.com</a></p>
<p><a href="/privacidad">Privacidad</a> · <a href="/terminos">Términos</a> · <a href="/cookies">Cookies</a></p>
<p>Diseñado y desarrollado por <a href="https://destacaenlinea.com" rel="noopener">Destaca en Línea LLC</a></p></footer>`;

const PAGES = [
  {
    route: "/",
    priority: "1.0",
    changefreq: "weekly",
    title: `${BRAND} | Karaoke en Madrid con más de 88.000 canciones`,
    description:
      "Okume Karaoke, el karaoke más exclusivo de Madrid. Más de 88.000 canciones, escenario con luces de concierto, cócteles y reserva de mesa online en Calle de Coslada 14.",
    body: `<h1>Okume Karaoke, Madrid canta diferente</h1>
<p>Okume Karaoke es el karaoke más exclusivo de Madrid: escenario con luces de concierto, sonido profesional, cócteles de autor y un catálogo de más de 88.000 canciones en español, inglés y muchos idiomas más.</p>
<h2>Reserva tu mesa en Madrid</h2>
<p>Reserva online tu mesa indicando fecha, hora y número de personas. Perfecto para cumpleaños, despedidas de soltero, cenas de empresa y planes con amigos en ${ADDRESS}.</p>
<h2>Pide tus canciones desde el móvil</h2>
<p>Busca en el catálogo de karaoke y envía tu petición desde el móvil: el equipo la añade a la cola y te avisa cuando llega tu turno sobre el escenario.</p>
<h2>Dónde estamos</h2>
<p>${ADDRESS}. Teléfono y WhatsApp: ${PHONE}.</p>`,
  },
  {
    route: "/canciones-karaoke-madrid",
    priority: "0.9",
    changefreq: "weekly",
    title: `Canciones de karaoke en Madrid | Catálogo de ${BRAND}`,
    description:
      "Busca entre más de 88.000 canciones de karaoke disponibles en Okume Karaoke Madrid: pop, rock, reggaetón, flamenco, baladas y clásicos internacionales.",
    body: `<h1>Canciones de karaoke en Madrid</h1>
<p>Explora el catálogo de Okume Karaoke: más de 88.000 canciones de karaoke listas para cantar en Madrid. Busca por título o por artista y pide tu canción desde el móvil cuando estés en la sala.</p>
<h2>Estilos disponibles</h2>
<p>Pop español e internacional, rock, baladas, reggaetón y música latina, flamenco y copla, bandas sonoras, clásicos de los 80 y 90 y los últimos éxitos.</p>
<h2>Cómo pedir una canción</h2>
<p>Busca la canción en el catálogo, pulsa sobre ella e indica tu nombre y tu correo. Tu petición entra en la cola de canciones de la noche.</p>`,
  },
  {
    route: "/privacidad",
    priority: "0.3",
    changefreq: "yearly",
    title: `Política de privacidad | ${BRAND}`,
    description:
      "Política de privacidad de Okume Karaoke: qué datos personales tratamos, con qué finalidad, durante cuánto tiempo y cómo ejercer tus derechos.",
    body: `<h1>Política de privacidad</h1>
<p>En Okume Karaoke tratamos los datos personales que nos facilitas al reservar una mesa, pedir una canción o suscribirte a nuestras comunicaciones, con la finalidad de gestionar tu reserva, atender tus peticiones y enviarte información sobre el karaoke.</p>
<h2>Responsable y finalidad</h2>
<p>Responsable: Okume Karaoke, ${ADDRESS}. Finalidad: gestión de reservas, peticiones de canciones y comunicaciones comerciales consentidas.</p>
<h2>Tus derechos</h2>
<p>Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a info@okumekaraoke.com. También puedes darte de baja de nuestros correos en cualquier momento desde el enlace incluido en cada envío.</p>`,
  },
  {
    route: "/terminos",
    priority: "0.3",
    changefreq: "yearly",
    title: `Términos y condiciones | ${BRAND}`,
    description:
      "Términos y condiciones de uso de la web de Okume Karaoke y condiciones de las reservas de mesa y peticiones de canciones.",
    body: `<h1>Términos y condiciones</h1>
<p>Estos términos regulan el uso de la web de Okume Karaoke y las reservas de mesa realizadas a través de ella.</p>
<h2>Reservas</h2>
<p>Las reservas quedan sujetas a confirmación por parte del local según disponibilidad. Te recomendamos llegar puntual; pasados 20 minutos la mesa podría liberarse.</p>
<h2>Uso de la sala</h2>
<p>El acceso puede estar sujeto a condiciones de aforo y edad mínima. Nos reservamos el derecho de admisión conforme a la normativa vigente.</p>`,
  },
  {
    route: "/cookies",
    priority: "0.3",
    changefreq: "yearly",
    title: `Política de cookies | ${BRAND}`,
    description:
      "Política de cookies de Okume Karaoke: tipos de cookies que utilizamos, su finalidad y cómo configurarlas o rechazarlas.",
    body: `<h1>Política de cookies</h1>
<p>Usamos cookies propias y de terceros para que la web funcione correctamente, recordar tus preferencias y analizar el tráfico de forma agregada.</p>
<h2>Tipos de cookies</h2>
<p>Cookies técnicas necesarias para el funcionamiento de la web y cookies analíticas que nos ayudan a mejorar la experiencia.</p>
<h2>Cómo gestionarlas</h2>
<p>Puedes aceptar o rechazar las cookies no necesarias desde el aviso que aparece al entrar y cambiar tu decisión borrando los datos del navegador.</p>`,
  },
];

const jsonLd = (page) => {
  const business = {
    "@context": "https://schema.org",
    "@type": "NightClub",
    name: BRAND,
    url: `${SITE_URL}/`,
    image: LOGO,
    telephone: "+34680590364",
    email: "info@okumekaraoke.com",
    address: { "@type": "PostalAddress", streetAddress: "Calle de Coslada, 14", postalCode: "28028", addressLocality: "Madrid", addressCountry: "ES" },
    sameAs: ["https://instagram.com/okume.madrid"],
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: page.title.split(" | ")[0], item: `${SITE_URL}${page.route}` },
    ],
  };
  return page.route === "/" ? [business] : [business, breadcrumb];
};

const buildHead = (page, template) => {
  const canonical = `${SITE_URL}${page.route === "/" ? "/" : page.route}`;
  const tags = [
    `<title>${page.title}</title>`,
    `<meta name="description" content="${page.description}" />`,
    `<link rel="canonical" href="${canonical}" />`,
    `<meta name="robots" content="index,follow" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${BRAND}" />`,
    `<meta property="og:locale" content="es_ES" />`,
    `<meta property="og:title" content="${page.title}" />`,
    `<meta property="og:description" content="${page.description}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${LOGO}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${page.title}" />`,
    `<meta name="twitter:description" content="${page.description}" />`,
    ...jsonLd(page).map((data) => `<script type="application/ld+json">${JSON.stringify(data)}</script>`),
  ].join("\n        ");

  return template
    .replace(/<title>[\s\S]*?<\/title>\s*/, "")
    .replace(/<meta name="description"[^>]*>\s*/, "")
    .replace("</head>", `        ${tags}\n    </head>`);
};

const buildBody = (page, html) =>
  html.replace(
    '<div id="root"></div>',
    `<div id="root"><div id="prerendered-seo"><header><a href="/"><img src="${LOGO}" alt="${BRAND}" width="170" height="80" /></a>${nav}</header><main>${page.body}</main>${footer}</div></div>`,
  );

const sitemap = () =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PAGES.map(
    (page) =>
      `  <url>\n    <loc>${SITE_URL}${page.route === "/" ? "/" : page.route}</loc>\n    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>\n    <changefreq>${page.changefreq}</changefreq>\n    <priority>${page.priority}</priority>\n  </url>`,
  ).join("\n")}\n</urlset>\n`;

const robots = () => `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /baja\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;

function main() {
  const indexPath = path.join(BUILD, "index.html");
  if (!fs.existsSync(indexPath)) {
    console.error("[prerender] No existe build/index.html. Ejecuta el build primero.");
    process.exit(1);
  }
  const template = fs.readFileSync(indexPath, "utf8");
  for (const page of PAGES) {
    const html = buildBody(page, buildHead(page, template));
    const target = page.route === "/" ? indexPath : path.join(BUILD, page.route.slice(1), "index.html");
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, html);
    console.log(`[prerender] ${page.route} -> ${path.relative(BUILD, target)}`);
  }
  fs.writeFileSync(path.join(BUILD, "sitemap.xml"), sitemap());
  fs.writeFileSync(path.join(BUILD, "robots.txt"), robots());
  console.log(`[prerender] sitemap.xml y robots.txt generados para ${SITE_URL}`);
}

main();
