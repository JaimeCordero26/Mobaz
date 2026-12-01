# Mobaz — Sitio Web Corporativo

Landing page para **Mobaz**, constructora familiar con sede en Guanacaste, Costa Rica (grupo Mobaz-Inge, fundada en 2014).

---

## Stack tecnológico

| Capa | Tecnología |
|---|---|
| Framework | [Next.js 16](https://nextjs.org/) (App Router) |
| Estilos | [Tailwind CSS v4](https://tailwindcss.com/) |
| Hosting | [Cloudflare Workers](https://developers.cloudflare.com/workers/) vía [OpenNext](https://opennext.js.org/cloudflare) |
| Proyectos del portafolio | Estáticos en el código (`src/data/projects.ts` + fotos en `public/projects/`) |
| Iconos | [Lucide React](https://lucide.dev/) |

---

## Estructura del proyecto

```
├── public/
│   ├── logo/               ← Logo del sitio (cualquier formato, se sirve como asset estático)
│   ├── brand/               ← Variante blanca del logo (footer/fondos oscuros)
│   ├── icons/               ← Íconos decorativos (partículas del Hero)
│   ├── projects/            ← Fotos de los proyectos del portafolio
│   └── team/                ← Fotos del equipo
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx          ← Acerca de nosotros (misión/visión/valores)
│   │   ├── Team.tsx           ← Conozca a nuestros profesionales
│   │   ├── Services.tsx
│   │   ├── Portfolio.tsx      ← Portafolio filtrable con carrusel
│   │   ├── Contact.tsx        ← Formulario WhatsApp (elige a quién enviar)
│   │   ├── Footer.tsx
│   │   ├── BuildingSkyline.tsx    ← Decoración SVG de fondo
│   │   └── ParticleBackground.tsx ← Partículas animadas del Hero
│   └── data/
│       └── projects.ts        ← Proyectos del portafolio (nombre, ubicación, categoría, fotos)
└── wrangler.jsonc            ← Config del Worker
```

---

## Correr en desarrollo

```bash
npm install
npm run dev
```

- Landing: http://localhost:3000

## Deploy

Conectado a Cloudflare Workers Builds (git push a `main` dispara build + deploy automático). Build command: `npm run build`. Deploy command: `npm run deploy` (corre `opennextjs-cloudflare build && opennextjs-cloudflare deploy`).

---

## Agregar o editar proyectos del portafolio

1. Copiar las fotos a `public/projects/` (JPG/PNG/WEBP, idealmente < 300 KB cada una).
2. Agregar o editar la entrada en `src/data/projects.ts`. La primera foto de `images` es la portada de la tarjeta. El orden del array es el orden en que se muestran.
3. `git push` a `main` → deploy automático.

---

## Cambiar contactos de WhatsApp

En `src/components/Contact.tsx` y `src/components/Footer.tsx`, array `CONTACTS`:

```ts
const CONTACTS = [
  { name: "Jason Mora", phone: "83276566" },
  { name: "Bryan Mora", phone: "83425820" },
];
```

## Agregar categorías de proyectos

Editar `categories`, `categoryKeys` y `categoryColors` en `src/components/Portfolio.tsx` y agregar la traducción en `messages/*.json`.
