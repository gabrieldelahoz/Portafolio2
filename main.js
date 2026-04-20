/* ─────────────────────────────────────────
   PORTFOLIO — main.js
   ───────────────────────────────────────── */

/* ── Datos de proyectos con slides para el carrusel ── */
const PROJECTS = {
  nexus: {
    title: "Nexus — Identidad Corporativa",
    category: "Branding · 2024",
    desc: "Desarrollo completo de identidad visual para Nexus, una firma de consultoría tecnológica. El sistema abarca logotipo, paleta de color, tipografía corporativa, papelería y guía de marca de 60 páginas.",
    tags: ["Logotipo", "Sistema visual", "Brand guide", "Papelería", "Tipografía"],
    client: "Nexus Corp",
    year: "2024",
    slides: [
      { bg: "#1a1a2e", svg: `<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg"><circle cx="200" cy="180" r="110" fill="#0033ff" opacity="0.9"/><circle cx="290" cy="180" r="110" fill="#ff4d2e" opacity="0.7"/><text x="245" y="175" text-anchor="middle" font-family="'Bebas Neue',sans-serif" font-size="46" fill="#f5f2ec">NEXUS</text><text x="245" y="200" text-anchor="middle" font-family="monospace" font-size="10" fill="#c8ff00" letter-spacing="5">BRAND IDENTITY</text></svg>` },
      { bg: "#0033ff", svg: `<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg"><rect x="80" y="60" width="320" height="240" fill="none" stroke="#c8ff00" stroke-width="1"/><text x="240" y="150" text-anchor="middle" font-family="'Bebas Neue',sans-serif" font-size="80" fill="#c8ff00" opacity="0.18">N</text><rect x="120" y="100" width="240" height="3" fill="#c8ff00"/><text x="240" y="180" text-anchor="middle" font-family="monospace" font-size="9" fill="#f5f2ec" letter-spacing="6" opacity="0.8">SISTEMA TIPOGRÁFICO</text><rect x="120" y="200" width="100" height="2" fill="#ff4d2e"/><rect x="120" y="215" width="160" height="2" fill="rgba(245,242,236,0.3)"/><rect x="120" y="228" width="130" height="2" fill="rgba(245,242,236,0.3)"/></svg>` },
      { bg: "#f5f2ec", svg: `<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg"><rect x="60" y="50" width="160" height="100" fill="#0033ff"/><rect x="60" y="155" width="160" height="3" fill="#ff4d2e"/><rect x="260" y="50" width="160" height="100" fill="#0d0d0d"/><rect x="260" y="155" width="160" height="3" fill="#c8ff00"/><text x="140" y="110" text-anchor="middle" font-family="'Bebas Neue',sans-serif" font-size="28" fill="#c8ff00">NEXUS</text><text x="340" y="110" text-anchor="middle" font-family="'Bebas Neue',sans-serif" font-size="28" fill="#f5f2ec">NEXUS</text><text x="240" y="240" text-anchor="middle" font-family="monospace" font-size="8" fill="#9a9490" letter-spacing="4">VARIACIONES DE MARCA</text><rect x="100" y="210" width="40" height="40" fill="#0033ff"/><rect x="150" y="210" width="40" height="40" fill="#ff4d2e"/><rect x="200" y="210" width="40" height="40" fill="#0d0d0d"/><rect x="250" y="210" width="40" height="40" fill="#c8ff00"/><rect x="300" y="210" width="40" height="40" fill="#9a9490"/></svg>` },
    ]
  },
  forma: {
    title: "Forma Magazine — Editorial",
    category: "Editorial · 2024",
    desc: "Diseño de dirección de arte para Forma, una revista independiente de arquitectura y diseño contemporáneo. Dirección de arte de las ediciones 3 y 4, incluyendo sistema de grilla, jerarquía tipográfica y selección fotográfica.",
    tags: ["Dirección de arte", "Maquetación", "Tipografía", "Grilla editorial", "InDesign"],
    client: "Forma Magazine",
    year: "2024",
    slides: [
      { bg: "#c8ff00", svg: `<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg"><rect x="90" y="30" width="160" height="220" fill="#f5f2ec"/><rect x="90" y="30" width="160" height="70" fill="#0d0d0d"/><text x="120" y="78" font-family="'Bebas Neue',sans-serif" font-size="32" fill="#c8ff00">FORMA</text><rect x="100" y="118" width="140" height="3" fill="#ff4d2e"/><rect x="100" y="130" width="100" height="2" fill="#ddd"/><rect x="100" y="140" width="120" height="2" fill="#ddd"/><rect x="100" y="150" width="90" height="2" fill="#ddd"/><rect x="100" y="170" width="55" height="35" fill="#0033ff"/><text x="127" y="191" text-anchor="middle" font-family="monospace" font-size="7" fill="#c8ff00">VOL 3</text><rect x="265" y="30" width="135" height="220" fill="#f5f2ec" opacity="0.7"/><text x="332" y="170" text-anchor="middle" font-family="'Bebas Neue',sans-serif" font-size="70" fill="#c8ff00" opacity="0.2">F</text></svg>` },
      { bg: "#0d0d0d", svg: `<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg"><rect x="50" y="40" width="180" height="280" fill="#1a1a1a"/><rect x="250" y="40" width="180" height="280" fill="#1a1a1a"/><rect x="50" y="40" width="180" height="90" fill="#ff4d2e"/><text x="70" y="95" font-family="'Bebas Neue',sans-serif" font-size="28" fill="#0d0d0d">FORMA</text><text x="70" y="112" font-family="monospace" font-size="7" fill="#0d0d0d" opacity="0.7">ARQUITECTURA · DISEÑO</text><rect x="65" y="148" width="150" height="2" fill="#333"/><rect x="65" y="160" width="110" height="2" fill="#333"/><rect x="65" y="172" width="130" height="2" fill="#333"/><rect x="65" y="184" width="100" height="2" fill="#333"/><rect x="250" y="40" width="180" height="280" fill="none" stroke="#333" stroke-width="1"/><text x="340" y="200" text-anchor="middle" font-family="'Bebas Neue',sans-serif" font-size="80" fill="#c8ff00" opacity="0.08">04</text><rect x="265" y="80" width="150" height="3" fill="#c8ff00"/></svg>` },
      { bg: "#f5f2ec", svg: `<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg"><rect x="40" y="40" width="400" height="5" fill="#0d0d0d"/><text x="240" y="100" text-anchor="middle" font-family="'Bebas Neue',sans-serif" font-size="55" fill="#0d0d0d">ARQUITECTURA</text><text x="240" y="145" text-anchor="middle" font-family="'Bebas Neue',sans-serif" font-size="55" fill="#0d0d0d">VIVA</text><rect x="40" y="160" width="400" height="2" fill="#e8e4dc"/><rect x="40" y="180" width="180" height="3" fill="#ff4d2e"/><rect x="240" y="180" width="200" height="3" fill="#0033ff"/><rect x="40" y="200" width="120" height="2" fill="#ccc"/><rect x="40" y="212" width="150" height="2" fill="#ccc"/><rect x="240" y="200" width="130" height="2" fill="#ccc"/><rect x="240" y="212" width="100" height="2" fill="#ccc"/><rect x="40" y="310" width="400" height="5" fill="#0d0d0d"/></svg>` },
    ]
  },
  orbita: {
    title: "Orbita Studio — Web UI",
    category: "Web Design · 2023",
    desc: "Rediseño completo de la interfaz web para Orbita Studio, agencia creativa en Medellín. Sistema de diseño, componentes UI y prototipado de alta fidelidad en Figma, con enfoque en conversión y experiencia de usuario.",
    tags: ["UI Design", "UX Research", "Figma", "Sistema de diseño", "Prototipado"],
    client: "Orbita Studio",
    year: "2023",
    slides: [
      { bg: "#0033ff", svg: `<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg"><rect x="40" y="30" width="400" height="260" rx="8" fill="#0d0d0d"/><rect x="40" y="30" width="400" height="35" rx="0" fill="#1a1a1a"/><circle cx="60" cy="47" r="6" fill="#ff4d2e"/><circle cx="78" cy="47" r="6" fill="#c8ff00"/><circle cx="96" cy="47" r="6" fill="#0033ff"/><rect x="60" y="85" width="140" height="10" rx="5" fill="#c8ff00"/><rect x="60" y="103" width="220" height="4" rx="2" fill="#333"/><rect x="60" y="115" width="180" height="4" rx="2" fill="#333"/><rect x="60" y="135" width="90" height="36" rx="0" fill="#ff4d2e"/><text x="105" y="157" text-anchor="middle" font-family="monospace" font-size="8" fill="#f5f2ec">VER TRABAJO</text><rect x="220" y="80" width="190" height="180" rx="0" fill="#1a1a1a"/><circle cx="315" cy="170" r="55" fill="#0033ff" opacity="0.7"/><circle cx="315" cy="170" r="30" fill="#c8ff00" opacity="0.9"/></svg>` },
      { bg: "#f5f2ec", svg: `<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg"><text x="240" y="60" text-anchor="middle" font-family="monospace" font-size="9" fill="#9a9490" letter-spacing="5">COMPONENTES UI</text><rect x="40" y="80" width="120" height="80" fill="#0d0d0d"/><rect x="40" y="80" width="120" height="80" fill="none" stroke="#c8ff00" stroke-width="1" opacity="0.3"/><text x="100" y="125" text-anchor="middle" font-family="monospace" font-size="7" fill="#c8ff00">BTN PRIMARY</text><rect x="175" y="80" width="120" height="80" fill="#0033ff"/><text x="235" y="125" text-anchor="middle" font-family="monospace" font-size="7" fill="#f5f2ec">BTN SECONDARY</text><rect x="310" y="80" width="120" height="80" fill="#ff4d2e"/><text x="370" y="125" text-anchor="middle" font-family="monospace" font-size="7" fill="#0d0d0d">BTN ACCENT</text><rect x="40" y="175" width="390" height="3" fill="#e8e4dc"/><rect x="40" y="195" width="60" height="60" fill="#c8ff00"/><rect x="110" y="195" width="60" height="60" fill="#0033ff"/><rect x="180" y="195" width="60" height="60" fill="#ff4d2e"/><rect x="250" y="195" width="60" height="60" fill="#0d0d0d"/><rect x="320" y="195" width="60" height="60" fill="#f5f2ec" stroke="#e8e4dc" stroke-width="1"/></svg>` },
      { bg: "#0d0d0d", svg: `<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg"><rect x="160" y="20" width="160" height="320" rx="16" fill="#1a1a1a"/><rect x="160" y="20" width="160" height="320" rx="16" fill="none" stroke="#333" stroke-width="1"/><rect x="175" y="50" width="130" height="8" rx="4" fill="#c8ff00"/><rect x="175" y="68" width="90" height="4" rx="2" fill="#333"/><rect x="175" y="90" width="130" height="80" rx="0" fill="#0033ff" opacity="0.8"/><circle cx="240" cy="130" r="22" fill="#c8ff00"/><rect x="175" y="185" width="130" height="4" rx="2" fill="#444"/><rect x="175" y="197" width="100" height="4" rx="2" fill="#444"/><rect x="175" y="215" width="130" height="35" rx="0" fill="#ff4d2e"/><text x="240" y="236" text-anchor="middle" font-family="monospace" font-size="7" fill="#f5f2ec">CONTACTAR</text><rect x="185" y="265" width="30" height="4" rx="2" fill="#444"/><rect x="220" y="265" width="30" height="4" rx="2" fill="#c8ff00"/><rect x="255" y="265" width="30" height="4" rx="2" fill="#444"/></svg>` },
    ]
  },
  terra: {
    title: "Terra Arquitectura — Marca",
    category: "Branding · 2023",
    desc: "Identidad visual completa para Terra, estudio de arquitectura bogotano especializado en construcción sostenible. La marca evoca solidez y conexión con la tierra, comunicando precisión técnica y sensibilidad ambiental.",
    tags: ["Logotipo", "Identidad visual", "Señalética", "Papelería corporativa", "Manual de marca"],
    client: "Terra Arquitectura",
    year: "2023",
    slides: [
      { bg: "#ff4d2e", svg: `<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg"><polygon points="100,310 240,70 380,310" fill="none" stroke="#0d0d0d" stroke-width="3"/><polygon points="100,310 240,70 380,310" fill="#0d0d0d" opacity="0.1"/><text x="240" y="210" text-anchor="middle" font-family="'Bebas Neue',sans-serif" font-size="52" fill="#0d0d0d">TERRA</text><text x="240" y="233" text-anchor="middle" font-family="monospace" font-size="8" fill="#0d0d0d" letter-spacing="5" opacity="0.7">ARQUITECTURA</text><line x1="80" y1="320" x2="400" y2="320" stroke="#0d0d0d" stroke-width="1" opacity="0.3"/></svg>` },
      { bg: "#0d0d0d", svg: `<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg"><rect x="50" y="40" width="170" height="250" fill="#1a1a1a"/><rect x="50" y="40" width="170" height="250" fill="none" stroke="#ff4d2e" stroke-width="1"/><polygon points="90,220 135,100 180,220" fill="none" stroke="#ff4d2e" stroke-width="1.5"/><text x="135" y="270" text-anchor="middle" font-family="'Bebas Neue',sans-serif" font-size="14" fill="#f5f2ec">TERRA</text><rect x="240" y="40" width="190" height="250" fill="#1a1a1a"/><rect x="255" y="60" width="160" height="1" fill="#333"/><rect x="255" y="80" width="100" height="1" fill="#333"/><rect x="255" y="100" width="130" height="1" fill="#333"/><polygon points="265,230 310,120 355,230" fill="none" stroke="#c8ff00" stroke-width="1"/><text x="310" y="260" text-anchor="middle" font-family="monospace" font-size="7" fill="#9a9490" letter-spacing="3">PAPELERÍA</text></svg>` },
      { bg: "#f5f2ec", svg: `<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg"><rect x="40" y="40" width="400" height="5" fill="#ff4d2e"/><text x="240" y="110" text-anchor="middle" font-family="'Bebas Neue',sans-serif" font-size="70" fill="#0d0d0d" opacity="0.06">TERRA</text><rect x="40" y="130" width="180" height="180" fill="#0d0d0d"/><polygon points="70,290 140,160 210,290" fill="none" stroke="#ff4d2e" stroke-width="2"/><rect x="240" y="130" width="200" height="180" fill="#ff4d2e"/><polygon points="265,290 340,160 415,290" fill="none" stroke="#0d0d0d" stroke-width="2"/><text x="340" y="230" text-anchor="middle" font-family="'Bebas Neue',sans-serif" font-size="18" fill="#0d0d0d">TERRA</text></svg>` },
    ]
  },
  aura: {
    title: "Aura Coffee — Packaging",
    category: "Packaging · 2024",
    desc: "Diseño de packaging para la línea de café orgánico Aura. El sistema incluye tres variedades con códigos de color únicos, manteniendo coherencia visual en toda la línea. Impresión offset en papel reciclado.",
    tags: ["Packaging", "Ilustración", "Impresión offset", "Sistema de producto", "Retail"],
    client: "Aura Coffee Co.",
    year: "2024",
    slides: [
      { bg: "#f5f2ec", svg: `<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg"><rect x="80" y="40" width="100" height="200" fill="#0033ff"/><rect x="180" y="40" width="100" height="200" fill="#0d0d0d"/><rect x="280" y="40" width="100" height="200" fill="#ff4d2e"/><rect x="80" y="40" width="300" height="50" fill="#c8ff00"/><text x="230" y="73" text-anchor="middle" font-family="'Bebas Neue',sans-serif" font-size="20" fill="#0d0d0d">AURA COFFEE</text><text x="130" y="155" text-anchor="middle" font-family="monospace" font-size="7" fill="#f5f2ec" letter-spacing="2">ORGANIC</text><text x="230" y="155" text-anchor="middle" font-family="monospace" font-size="7" fill="#c8ff00" letter-spacing="2">BLEND</text><text x="330" y="155" text-anchor="middle" font-family="monospace" font-size="7" fill="#f5f2ec" letter-spacing="2">DARK</text><circle cx="130" cy="130" r="24" fill="none" stroke="#f5f2ec" stroke-width="1"/><text x="130" y="134" text-anchor="middle" font-family="monospace" font-size="7" fill="#f5f2ec">100%</text><circle cx="230" cy="130" r="24" fill="none" stroke="#c8ff00" stroke-width="1"/><circle cx="330" cy="130" r="24" fill="none" stroke="#f5f2ec" stroke-width="1"/></svg>` },
      { bg: "#0d0d0d", svg: `<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg"><rect x="140" y="30" width="200" height="300" fill="#c8ff00"/><rect x="140" y="30" width="200" height="80" fill="#0d0d0d"/><text x="240" y="75" text-anchor="middle" font-family="'Bebas Neue',sans-serif" font-size="28" fill="#c8ff00">AURA</text><rect x="155" y="115" width="170" height="2" fill="#0d0d0d" opacity="0.3"/><text x="240" y="160" text-anchor="middle" font-family="monospace" font-size="8" fill="#0d0d0d" letter-spacing="3">COLOMBIA</text><text x="240" y="180" text-anchor="middle" font-family="monospace" font-size="8" fill="#0d0d0d" letter-spacing="3">ORIGIN</text><circle cx="240" cy="230" r="35" fill="none" stroke="#0d0d0d" stroke-width="1.5"/><text x="240" y="226" text-anchor="middle" font-family="'Bebas Neue',sans-serif" font-size="14" fill="#0d0d0d">250g</text><text x="240" y="242" text-anchor="middle" font-family="monospace" font-size="7" fill="#0d0d0d">WHOLE BEAN</text></svg>` },
      { bg: "#c8ff00", svg: `<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg"><text x="240" y="50" text-anchor="middle" font-family="monospace" font-size="8" fill="#0d0d0d" letter-spacing="5" opacity="0.5">DETALLE DE IMPRESIÓN</text><rect x="40" y="70" width="180" height="90" fill="#0d0d0d"/><text x="130" y="120" text-anchor="middle" font-family="'Bebas Neue',sans-serif" font-size="36" fill="#c8ff00">AURA</text><rect x="40" y="180" width="55" height="55" fill="#0033ff"/><rect x="100" y="180" width="55" height="55" fill="#ff4d2e"/><rect x="160" y="180" width="55" height="55" fill="#c8ff00" stroke="#0d0d0d" stroke-width="1"/><rect x="260" y="70" width="180" height="90" fill="#f5f2ec" stroke="#e8e4dc" stroke-width="1"/><text x="350" y="118" text-anchor="middle" font-family="monospace" font-size="7" fill="#9a9490" letter-spacing="2">PAPEL RECICLADO</text><rect x="260" y="180" width="180" height="55" fill="#0d0d0d"/><text x="350" y="212" text-anchor="middle" font-family="monospace" font-size="7" fill="#c8ff00" letter-spacing="3">OFFSET PRINTING</text></svg>` },
    ]
  },
  pulso: {
    title: "Pulso — Revista Cultural",
    category: "Editorial · 2023",
    desc: "Pulso es una publicación cultural independiente de Barranquilla. Diseñé la identidad visual de la revista y dirección de arte para las ediciones 10, 11 y 12, con un enfoque en tipografía expresiva y composición dinámica.",
    tags: ["Dirección de arte", "Identidad de publicación", "Tipografía expresiva", "Fotografía editorial"],
    client: "Pulso Magazine",
    year: "2023",
    slides: [
      { bg: "#0d0d0d", svg: `<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg"><rect x="60" y="30" width="160" height="300" fill="#1a1a1a"/><rect x="60" y="30" width="160" height="80" fill="#ff4d2e"/><text x="80" y="82" font-family="'Bebas Neue',sans-serif" font-size="36" fill="#0d0d0d">PULSO</text><rect x="75" y="125" width="130" height="2" fill="#333"/><rect x="75" y="137" width="100" height="2" fill="#333"/><rect x="75" y="149" width="115" height="2" fill="#333"/><rect x="75" y="175" width="55" height="30" fill="#c8ff00"/><text x="102" y="194" text-anchor="middle" font-family="monospace" font-size="7" fill="#0d0d0d">N°12</text><rect x="260" y="30" width="160" height="300" fill="#1a1a1a"/><rect x="260" y="30" width="160" height="300" fill="none" stroke="#c8ff00" stroke-width="1"/><text x="340" y="200" text-anchor="middle" font-family="'Bebas Neue',sans-serif" font-size="80" fill="#c8ff00" opacity="0.12">12</text><rect x="275" y="130" width="130" height="2" fill="#333"/><rect x="275" y="142" width="100" height="2" fill="#333"/></svg>` },
      { bg: "#ff4d2e", svg: `<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg"><rect x="40" y="40" width="400" height="6" fill="#0d0d0d"/><text x="240" y="120" text-anchor="middle" font-family="'Bebas Neue',sans-serif" font-size="80" fill="#0d0d0d">PULSO</text><text x="240" y="155" text-anchor="middle" font-family="'Bebas Neue',sans-serif" font-size="80" fill="#0d0d0d" opacity="0.15">PULSO</text><rect x="40" y="175" width="400" height="3" fill="#0d0d0d"/><text x="240" y="220" text-anchor="middle" font-family="monospace" font-size="9" fill="#0d0d0d" letter-spacing="6">CULTURA · ARTE · CIUDAD</text><rect x="40" y="310" width="400" height="6" fill="#0d0d0d"/></svg>` },
      { bg: "#f5f2ec", svg: `<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg"><rect x="40" y="40" width="190" height="280" fill="#0d0d0d"/><rect x="40" y="40" width="190" height="100" fill="#ff4d2e"/><text x="55" y="100" font-family="'Bebas Neue',sans-serif" font-size="40" fill="#0d0d0d">PULSO</text><rect x="55" y="155" width="160" height="2" fill="#333"/><rect x="55" y="168" width="130" height="2" fill="#333"/><rect x="55" y="181" width="145" height="2" fill="#333"/><rect x="250" y="40" width="190" height="280" fill="#f5f2ec" stroke="#e8e4dc" stroke-width="1"/><text x="345" y="110" text-anchor="middle" font-family="'Bebas Neue',sans-serif" font-size="22" fill="#0d0d0d">EDICIÓN</text><text x="345" y="160" text-anchor="middle" font-family="'Bebas Neue',sans-serif" font-size="70" fill="#ff4d2e">12</text><rect x="265" y="200" width="160" height="2" fill="#e8e4dc"/><rect x="265" y="215" width="120" height="2" fill="#e8e4dc"/><rect x="265" y="228" width="140" height="2" fill="#e8e4dc"/></svg>` },
    ]
  }
};

/* ── Estado del carrusel ── */
let currentSlide = 0;
let currentProject = null;

/* ── Cursor personalizado ── */
function initCursor() {
  const isDesktop = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // 🔥 AQUÍ VA (primer filtro)
  if (!isDesktop) {
    document.getElementById('cursor')?.remove();
    document.getElementById('cursor-ring')?.remove();
    return;
  }
  
  const cursor = document.getElementById('cursor');
  const ring   = document.getElementById('cursor-ring');
  if (!cursor || !ring) return;

  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
  });

  (function loop() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(loop);
  })();

  document.querySelectorAll('a, button, .project-card, .skill-item, .filter-btn').forEach(el => {
    el.addEventListener('mouseenter', () => { cursor.classList.add('hover'); ring.classList.add('hover'); });
    el.addEventListener('mouseleave', () => { cursor.classList.remove('hover'); ring.classList.remove('hover'); });
  });
}

/* ── Nav: scroll shadow + active links ── */
function initNav() {
  const nav      = document.querySelector('nav');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 30);

    let current = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 200) current = s.id; });
    navLinks.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  });
}

/* ── Scroll reveal ── */
function initReveal() {
  const reveals  = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
  }, { threshold: 0.12 });
  reveals.forEach(r => observer.observe(r));
}

/* ── Filtro de proyectos ── */
function filterProjects(cat, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.project-card').forEach(card => {
    card.classList.toggle('dimmed', cat !== 'all' && card.dataset.cat !== cat);
  });
}

/* ── Modal ── */
function openModal(projectKey) {
  const project = PROJECTS[projectKey];
  if (!project) return;
  currentProject = projectKey;
  currentSlide = 0;

  document.getElementById('modal-title').textContent    = project.title;
  document.getElementById('modal-category').textContent = project.category;
  document.getElementById('modal-desc').textContent     = project.desc;
  document.getElementById('modal-client').textContent   = project.client;
  document.getElementById('modal-year').textContent     = project.year;

  // Tags
  const tagsEl = document.getElementById('modal-tags');
  tagsEl.innerHTML = project.tags.map(t => `<span class="modal-tag">${t}</span>`).join('');

  // Slides
  renderSlides(project);

  document.getElementById('modal-backdrop').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function renderSlides(project) {
  const track  = document.getElementById('carousel-track');
  const dotsEl = document.getElementById('carousel-dots');

  track.innerHTML = project.slides.map(slide =>
    `<div class="carousel-slide" style="background:${slide.bg};">${slide.svg}</div>`
  ).join('');

  dotsEl.innerHTML = project.slides.map((_, i) =>
    `<button class="carousel-dot${i === 0 ? ' active' : ''}" onclick="goToSlide(${i})" aria-label="Slide ${i+1}"></button>`
  ).join('');

  goToSlide(0);
}

function goToSlide(index) {
  const project = PROJECTS[currentProject];
  if (!project) return;
  currentSlide = Math.max(0, Math.min(index, project.slides.length - 1));

  document.getElementById('carousel-track').style.transform = `translateX(-${currentSlide * 100}%)`;
  document.querySelectorAll('.carousel-dot').forEach((d, i) => d.classList.toggle('active', i === currentSlide));
}

function prevSlide() {
  const project = PROJECTS[currentProject];
  goToSlide(currentSlide > 0 ? currentSlide - 1 : project.slides.length - 1);
}

function nextSlide() {
  const project = PROJECTS[currentProject];
  goToSlide(currentSlide < project.slides.length - 1 ? currentSlide + 1 : 0);
}

function closeModal() {
  document.getElementById('modal-backdrop').classList.remove('open');
  document.body.style.overflow = '';
}

/* ── Formulario ── */
function handleSubmit(btn) {
  btn.textContent   = '✓ Mensaje enviado — te contactaré pronto';
  btn.style.background = 'var(--electric)';
  btn.style.color      = 'var(--acid)';
  btn.disabled = true;
}

/* ── Keyboard: Escape cierra modal, flechas navegan ── */
document.addEventListener('keydown', e => {
  const modal = document.getElementById('modal-backdrop');
  if (!modal.classList.contains('open')) return;
  if (e.key === 'Escape')    closeModal();
  if (e.key === 'ArrowLeft') prevSlide();
  if (e.key === 'ArrowRight') nextSlide();
});

/* ── Touch swipe en carrusel ── */
let touchStartX = 0;
document.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
document.addEventListener('touchend',   e => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) diff > 0 ? nextSlide() : prevSlide();
});

/* ── Init ── */
document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initNav();
  initReveal();
});
