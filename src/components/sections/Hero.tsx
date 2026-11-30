import { CalendarDays, Clock, Store } from "lucide-react";
import bandaFoto from "@/assets/turta-dulce-craciun.jpg.asset.json";
import { siteContent } from "@/content/site-content";
import { CALENDAR_HREF } from "@/lib/calendar";

/** Ornament folcloric de colț (triunghiuri, romburi, puncte). */
function ColtOrnament({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M6 46 L6 6 L46 6" stroke="var(--brand)" strokeWidth="7" />
      <path d="M20 40 L20 20 L40 20" stroke="var(--ocru)" strokeWidth="3" />
      <path d="M28 28 L38 28 L33 36 Z" fill="var(--carbune)" />
      <path d="M54 10 L62 18 L54 26 L46 18 Z" fill="var(--brand)" />
      <path d="M72 12 L78 18 L72 24 L66 18 Z" fill="var(--ocru)" />
      <path d="M62 4 L68 4 L65 9 Z" fill="var(--ocru)" />
      <path d="M80 4 L86 4 L83 9 Z" fill="var(--carbune)" />
      <path d="M10 54 L18 62 L10 70 L2 62 Z" fill="var(--brand)" />
      <path d="M12 78 L18 84 L12 90 L6 84 Z" fill="var(--ocru)" />
      <circle cx="46" cy="34" r="2.6" fill="var(--carbune)" />
      <circle cx="56" cy="40" r="2.6" fill="var(--ocru)" />
      <circle cx="34" cy="52" r="2.6" fill="var(--ocru)" />
      <circle cx="40" cy="62" r="2.6" fill="var(--carbune)" />
    </svg>
  );
}

const iconiteFolclorice = [
  { label: "Turtă dulce", path: <path d="M14 3 a4 4 0 1 1 0 8 a4 4 0 1 1 0-8 Z M6 12 H22 L19 16 H17 L19 25 H15 L14 20 L13 25 H9 L11 16 H9 Z" /> },
  { label: "Colinde", path: <path d="M14 2 C9 6 7 12 7 19 H21 C21 12 19 6 14 2 Z M4 21 H24 V23 H4 Z M12 24 a2 2 0 0 0 4 0 Z" /> },
  { label: "Meșteri populari", path: <path d="M14 2 L17 9 L24 6 L21 13 L26 14 L21 15 L24 22 L17 19 L14 26 L11 19 L4 22 L7 15 L2 14 L7 13 L4 6 L11 9 Z" /> },
  { label: "Bradul de Crăciun", path: <path d="M14 2 L20 10 H17 L22 17 H18 L24 23 H4 L10 17 H6 L11 10 H8 Z M12 23 H16 V27 H12 Z" /> },
];

const parteneri = ["rtv România", "Asociația Kogaion 115", "Radio DA"];

const icsHref = CALENDAR_HREF;

const { buton: butonExpozant } = siteContent.expozanti;
/** Butonul din hero coboară la secțiunea „Ești meșter popular sau producător?". */
const expozantHref = "#expo";

export function Hero() {

  return (
    <section
      id="top"
      className="relative flex min-h-svh flex-col overflow-hidden bg-crem pt-28 md:min-h-svh md:pt-32"
    >
      {/* Grain subtil peste tot fundalul */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.045]"
      >
        <filter id="hero-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" />
        </filter>
        <rect width="100%" height="100%" filter="url(#hero-grain)" />
      </svg>

      {/* Ramă dublă: bordură roșie + linie aurie interioară */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 right-2 bottom-2 left-2 md:top-32 z-20 border-[3px] border-brand sm:right-3 sm:bottom-3 sm:left-3"
      >
        <div className="absolute inset-[6px] border border-ocru/70" />
      </div>

      {/* Ornamente în cele 4 colțuri */}
      <div aria-hidden="true" className="pointer-events-none absolute top-28 right-2 bottom-2 left-2 md:top-32 z-20 sm:right-3 sm:bottom-3 sm:left-3">
        <ColtOrnament className="absolute top-1 left-1 h-14 w-14 sm:h-20 sm:w-20" />
        <ColtOrnament className="absolute top-1 right-1 h-14 w-14 scale-x-[-1] sm:h-20 sm:w-20" />
        <ColtOrnament className="absolute bottom-1 left-1 h-14 w-14 scale-y-[-1] sm:h-20 sm:w-20" />
        <ColtOrnament className="absolute right-1 bottom-1 h-14 w-14 scale-[-1] sm:h-20 sm:w-20" />
      </div>

      {/* Conținut central */}
      <div className="relative z-10 flex min-h-0 flex-1 flex-col items-center justify-center px-14 pt-16 pb-8 text-center sm:px-20 md:pt-14 md:pb-6">
        <p className="mb-4 font-serif text-sm font-semibold text-carbune sm:text-lg">Târgul 100 de Tradiții Românești</p>
        <h1 className="section-title max-w-full text-carbune">
          <span className="block text-2xl sm:text-4xl">Târg de</span>
          <span className="block text-3xl leading-tight font-black text-brand sm:text-5xl md:text-6xl">Crăciun</span>
        </h1>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-carbune sm:text-base">{siteContent.hero.paragraf}</p>

        {/* Linie aurie cu romb */}
        <div aria-hidden="true" className="mt-7 flex w-full max-w-md items-center gap-3 md:mt-4">
          <span className="h-px flex-1 bg-ocru/70" />
          <span className="h-2 w-2 rotate-45 bg-ocru" />
          <span className="h-px flex-1 bg-ocru/70" />
        </div>

        {/* Plăcuța „intrarea este gratuită” */}
        <a
          href="#locatie"
          className="mt-7 flex items-center gap-3 rounded-xl bg-brand px-5 py-2 text-crem shadow-soft transition-colors hover:bg-brand/90 md:mt-4 md:px-6 md:py-2.5"
        >
          <span aria-hidden="true" className="text-sm text-ocru">
            ★
          </span>
          <p className="leading-tight">
            <span className="eyebrow block text-[0.6rem] text-crem/85">Intrarea este</span>
            <span className="section-title block text-lg font-black sm:text-2xl">Gratuită!</span>
          </p>
          <span aria-hidden="true" className="text-sm text-ocru">
            ★
          </span>
        </a>


        {/* Card comun: data, ora și locația */}
        <div className="mt-7 w-full max-w-lg overflow-hidden rounded-xl border border-ocru/60 bg-crem-dark/40 px-4 py-4 sm:max-w-2xl sm:px-6 md:mt-4 md:py-3">
          <div className="flex min-w-0 flex-col items-center justify-center gap-3 sm:flex-row sm:items-stretch sm:gap-8">
            <div className="flex min-w-0 flex-col items-center gap-1.5 text-center sm:flex-row sm:gap-3 sm:text-left">
              <CalendarDays className="h-5 w-5 shrink-0 text-brand sm:h-6 sm:w-6" aria-hidden="true" />
              <div className="min-w-0">
                <p className="whitespace-nowrap font-serif text-2xl leading-none font-bold text-carbune sm:text-3xl">
                  18 – 20
                </p>
                <p className="eyebrow mt-1 whitespace-nowrap text-[10px] sm:text-xs">Decembrie 2026</p>
              </div>
            </div>
            <span aria-hidden="true" className="h-px w-12 bg-ocru/60 sm:h-auto sm:w-px" />
            <div className="flex min-w-0 flex-col items-center gap-1.5 text-center sm:flex-row sm:gap-3 sm:text-left">
              <Clock className="h-5 w-5 shrink-0 text-brand sm:h-6 sm:w-6" aria-hidden="true" />
              <div className="min-w-0">
                <p className="whitespace-nowrap font-serif text-[1.4rem] leading-none font-bold text-carbune sm:text-2xl md:text-3xl">
                  10:00 – 18:00
                </p>
                <p className="eyebrow mt-1 whitespace-nowrap text-[10px] sm:text-xs">Program zilnic</p>
              </div>
            </div>
          </div>

        </div>


        {/* Butoane */}
        <div className="mt-7 flex w-full max-w-md flex-col items-center gap-3 sm:w-auto sm:max-w-none sm:flex-row md:mt-4">
          <a
            href={icsHref}
            download="targul-100-traditii-romanesti.ics"
            className="inline-flex h-11 w-full items-center justify-center whitespace-nowrap rounded-md bg-brand px-6 text-sm font-semibold text-crem transition-colors hover:bg-brand/90 sm:w-auto"
          >
            Adaugă în calendar
          </a>
          <a
            href={expozantHref}
            className="inline-flex h-11 w-full items-center justify-center gap-2.5 rounded-md border border-ocru bg-crem-dark/50 px-4 text-[13px] font-semibold text-carbune transition-colors hover:bg-ocru/20 sm:w-auto sm:whitespace-nowrap sm:px-6 sm:text-sm"
          >
            <Store className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
            {butonExpozant}
          </a>
          <a
            href="#atractii"
            className="inline-flex h-11 w-full items-center justify-center rounded-md border border-brand px-6 text-sm font-semibold text-brand transition-colors hover:bg-brand hover:text-crem sm:w-auto sm:whitespace-nowrap"
          >
            Vezi ce se întâmplă
          </a>
        </div>

      </div>

      {/* Bandă foto */}
      <div className="relative z-10 h-[132px] w-full shrink-0 md:h-[150px]">
        <img
          src={bandaFoto.url}
          alt="Turtă dulce decorată de Crăciun, cu crenguțe de brad și bobițe roșii"
          width={1920}
          height={576}
          className="h-full w-full object-cover object-[75%_45%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-crem via-crem/25 to-crem"
        />
      </div>

      {/* Iconițe folclorice */}
      <div className="relative z-10 shrink-0 px-10 pt-2 pb-1">
        <ul className="mx-auto grid max-w-4xl grid-cols-2 items-center gap-x-4 gap-y-3 md:flex md:justify-center md:gap-0">
          {iconiteFolclorice.map((item, i) => (
            <li key={item.label} className="flex items-center justify-center md:contents">
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className="mx-6 hidden h-1.5 w-1.5 rotate-45 bg-ocru md:block"
                />
              )}
              <div className="flex flex-col items-center gap-1.5 text-center">
                <svg
                  viewBox="0 0 28 28"
                  className="h-6 w-6 fill-brand stroke-brand"
                  strokeWidth="1"
                  aria-hidden="true"
                >
                  {item.path}
                </svg>
                <span className="text-[0.65rem] leading-tight font-semibold tracking-[0.18em] text-carbune uppercase">
                  {item.label}
                </span>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-semibold text-carbune/80">
          <span className="eyebrow text-[0.6rem]">Parteneri</span>
          {parteneri.map((nume) => (
            <span key={nume} className="flex items-center gap-3">
              <span aria-hidden="true" className="h-1 w-1 rotate-45 bg-ocru" />
              {nume}
            </span>
          ))}
        </p>
      </div>

      {/* Bandă ondulată */}
      <div aria-hidden="true" className="relative z-10 shrink-0 px-6 pb-3">
        <svg className="h-5 w-full" viewBox="0 0 240 24" preserveAspectRatio="none">
          <defs>
            <pattern id="hero-val" width="40" height="24" patternUnits="userSpaceOnUse">
              <path
                d="M0 18 Q10 4 20 18 Q30 32 40 18"
                fill="none"
                stroke="var(--brand)"
                strokeWidth="2"
              />
              <path d="M20 4 L23 8 L20 12 L17 8 Z" fill="var(--ocru)" />
            </pattern>
          </defs>
          <rect width="240" height="24" fill="url(#hero-val)" />
        </svg>
      </div>
    </section>
  );
}
