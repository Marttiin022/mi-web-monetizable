import React, { useEffect } from "react";

// === Minimal, single-file React site for a monetizable content project ===
// Stack hints: Tailwind CSS, shadcn/ui optional, deploy on Vercel/Netlify.
// Replace ADSENSE placeholders with your real client + slot IDs when approved.

function AdSlot({ id, format = "rectangle" }) {
  useEffect(() => {
    // AdSense bootstrap (will safely no-op if script not present)
    try {
      // @ts-ignore
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {}
  }, []);
  return (
    <div className="w-full flex justify-center my-4">
      <ins
        className="adsbygoogle block"
        style={{ display: "block" }}
        data-ad-client="ca-pub-XXXXXXXXXXXXXXXX" // TODO: replace
        data-ad-slot={id}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}

function Badge({ children }) {
  return (
    <span className="inline-flex items-center rounded-2xl border px-3 py-1 text-xs font-medium bg-white/60 backdrop-blur border-black/10 shadow-sm">
      {children}
    </span>
  );
}

function Card({ title, excerpt, tag }) {
  return (
    <div className="rounded-2xl border border-black/10 bg-white/70 backdrop-blur p-5 shadow-sm hover:shadow-md transition">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
        {tag && <Badge>{tag}</Badge>}
      </div>
      <p className="mt-2 text-sm text-black/70 leading-6">{excerpt}</p>
      <button className="mt-4 inline-flex items-center rounded-2xl bg-black text-white px-4 py-2 text-sm font-medium hover:opacity-90">
        Leer guía
      </button>
    </div>
  );
}

export default function Site() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-violet-50 text-slate-900">
      {/* Top bar */}
      <header className="sticky top-0 z-50 bg-white/70 backdrop-blur border-b border-black/10">
        <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-2xl bg-black flex items-center justify-center">
              <span className="text-white text-xs font-bold">AI</span>
            </div>
            <div>
              <div className="text-base font-bold">AI Cashflow</div>
              <div className="text-[11px] text-black/60 -mt-0.5">Automatiza. Publica. Monetiza.</div>
            </div>
          </div>
          <nav className="hidden sm:flex items-center gap-5 text-sm">
            <a className="hover:opacity-70" href="#guia">Guía</a>
            <a className="hover:opacity-70" href="#ideas">Ideas</a>
            <a className="hover:opacity-70" href="#automatizacion">Automatización</a>
            <a className="hover:opacity-70" href="#legal">Legal</a>
          </nav>
          <a className="rounded-2xl border border-black/20 px-3 py-1.5 text-sm hover:bg-black hover:text-white transition" href="#newsletter">Newsletter</a>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 pt-10 pb-6">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
              Gana dinero con webs <span className="bg-black text-white px-2 rounded-xl">automatizadas</span>
            </h1>
            <p className="mt-4 text-black/70 leading-7">
              Crea un sitio estilo <strong>programmatic SEO</strong> alimentado por IA, optimizado para
              <strong> AdSense</strong> y afiliación. Publica a escala con calidad.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <button className="rounded-2xl bg-black text-white px-4 py-2 text-sm font-medium hover:opacity-90">
                Comenzar ahora
              </button>
              <button className="rounded-2xl border border-black/20 px-4 py-2 text-sm hover:bg-black hover:text-white">
                Ver demo
              </button>
            </div>
            <div className="mt-4 flex gap-2">
              <Badge>SEO</Badge>
              <Badge>Ads</Badge>
              <Badge>Automatización</Badge>
              <Badge>IA</Badge>
            </div>
          </div>
          <div className="rounded-3xl border border-black/10 bg-white/70 backdrop-blur p-5 shadow-sm">
            <div className="rounded-2xl bg-black/90 text-white p-4 font-mono text-xs h-56 overflow-auto">
              {/* Mock of code/"hacker" screen for vibe */}
              <pre>{`$ generate batch --topic "mejores herramientas IA para docentes"
✓ scraping fuentes…
✓ clustering entidades…
✓ validación factual…
✓ renderizando 24 páginas…
✓ enviado a sitemap.xml

Done in 42.3s`}</pre>
            </div>
            <div className="mt-3 text-xs text-black/60">Render de automatización (demo)</div>
          </div>
        </div>
      </section>

      <AdSlot id="0000000001" />

      {/* Guides */}
      <section id="guia" className="max-w-6xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold tracking-tight">Guía paso a paso</h2>
        <div className="grid md:grid-cols-3 gap-5 mt-4">
          <Card title="1. Elige nicho con intención" tag="Keyword"
                excerpt="Combina keywords transaccionales + informativas. Evalúa CPC, RPM y dificultad. Apunta a clústers que permitan plantillas programáticas."/>
          <Card title="2. Estructura programática" tag="PSEO"
                excerpt="Define una plantilla de artículo + CSV con variables (ciudad, herramienta, precio, etc.). Genera cientos de páginas con calidad y control humano."/>
          <Card title="3. Monetiza y cumple" tag="Ads"
                excerpt="Configura AdSense/afiliación, política de privacidad y consentimiento de cookies (GDPR). Optimiza layout y Core Web Vitals."/>
        </div>
      </section>

      <AdSlot id="0000000002" />

      {/* Idea grid */}
      <section id="ideas" className="max-w-6xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold tracking-tight">Ideas de sitios</h2>
        <div className="grid md:grid-cols-3 gap-5 mt-4">
          <Card title="Comparador de prompts" tag="Afiliación"
                excerpt="Listas programáticas de prompts para sectores + enlaces a cursos/herramientas."/>
          <Card title="Directorio de herramientas IA" tag="RPM alto"
                excerpt="Fichas por categoría/uso con filtros, opiniones y comparativas automatizadas."/>
          <Card title="Planes de estudio con IA" tag="Evergreen"
                excerpt="Currículos por asignatura/edad, descargables y captación de leads."/>
        </div>
      </section>

      <section id="automatizacion" className="max-w-6xl mx-auto px-4 py-10">
        <div className="rounded-3xl border border-black/10 bg-white/70 backdrop-blur p-6">
          <h2 className="text-2xl font-bold tracking-tight">Automatización</h2>
          <ol className="list-decimal ml-5 mt-3 space-y-2 text-sm text-black/80">
            <li>Scrape limpio de fuentes (API/robots-respect) → dataset consolidado.</li>
            <li>Plantilla MDX con variables + validación factual y de estilo.</li>
            <li>Render estático (SSG) + sitemap.xml + ping a buscadores.</li>
            <li>Programación de publicaciones (cron) y refresco de contenidos.</li>
            <li>Webhooks a indexación, monitor de rankings y alertas.</li>
          </ol>
          <div className="mt-4 grid md:grid-cols-2 gap-4 text-sm">
            <div className="rounded-2xl border border-black/10 p-4">
              <h3 className="font-semibold">Checklist técnico</h3>
              <ul className="mt-2 space-y-1 list-disc ml-4">
                <li>Core Web Vitals ≥ buenos (LCP, CLS, INP)</li>
                <li>Schema.org (Article, FAQ, Breadcrumb)</li>
                <li>OpenGraph/Twitter cards</li>
                <li>robots.txt, sitemap.xml, canonical</li>
                <li>i18n opcional (es → en)</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-black/10 p-4">
              <h3 className="font-semibold">Monetización</h3>
              <ul className="mt-2 space-y-1 list-disc ml-4">
                <li>AdSense/Ezoic: ≥ 30–50 artículos para aprobación</li>
                <li>Afiliación: Amazon/Software (SaaS) + comparativas</li>
                <li>Leads: newsletter + lead magnets (PDF/plantillas)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="newsletter" className="max-w-6xl mx-auto px-4 pb-10">
        <div className="rounded-3xl border border-black/10 bg-white/70 backdrop-blur p-6 flex flex-col md:flex-row items-center gap-4">
          <div className="md:w-2/3">
            <h3 className="text-xl font-bold">Recibe tácticas accionables</h3>
            <p className="text-sm text-black/70">Una vez por semana. Sin spam. Cancela cuando quieras.</p>
          </div>
          <form className="md:w-1/3 flex gap-2 w-full">
            <input placeholder="tu@email.com" className="flex-1 rounded-2xl border border-black/20 px-3 py-2 text-sm" />
            <button className="rounded-2xl bg-black text-white px-4 py-2 text-sm font-medium hover:opacity-90" type="button">Unirme</button>
          </form>
        </div>
      </section>

      <section id="legal" className="max-w-6xl mx-auto px-4 pb-16 text-xs text-black/70">
        <div className="rounded-3xl border border-black/10 bg-white/60 backdrop-blur p-5">
          <p><strong>Nota:</strong> Añade Política de Privacidad, Aviso Legal y Política de Cookies con consentimiento (GDPR/UE). Coloca el banner de cookies antes de cargar anuncios.</p>
        </div>
      </section>

      <footer className="border-t border-black/10 bg-white/70 backdrop-blur">
        <div className="max-w-6xl mx-auto p-4 text-xs flex flex-col sm:flex-row gap-2 sm:gap-4 items-center justify-between">
          <div>© {new Date().getFullYear()} AI Cashflow</div>
          <div className="flex gap-3">
            <a href="#">Privacidad</a>
            <a href="#">Cookies</a>
            <a href="#">Contacto</a>
          </div>
        </div>
      </footer>

      {/* Include AdSense script only AFTER getting approved */}
      <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossOrigin="anonymous"></script>
    </div>
  );
}
