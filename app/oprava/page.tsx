import type { Metadata } from "next";
import Image from "next/image";
import OpravaForm from "./OpravaForm";
import { YEAR_FOUNDED } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "Oprava žaluzií Mladá Boleslav od 300 Kč | Kaňka stínění",
  description:
    "Přetržená šňůra, zaseklá žaluzie? Opravujeme žaluzie v Mladé Boleslavi a okolí od 300 Kč. Rodinná firma od roku 1992. Ozveme se ještě ten den.",
  alternates: { canonical: "/oprava" },
};

const TEL_HREF = "tel:+420776385776";
const TEL = "776 385 776";

const btn =
  "inline-flex items-center justify-center rounded-md bg-[#b45309] px-7 py-3.5 text-base font-bold text-white shadow-[3px_3px_0_#1c1917] transition hover:bg-[#92400e] active:translate-x-px active:translate-y-px active:shadow-[1px_1px_0_#1c1917]";

const Check = () => (
  <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-amber-700" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

const photos = [
  { img: "/realizace/zaluzie-1.jpg", t: "Původní stav", s: "Stará žaluzie s přetrženými šňůrami." },
  { img: "/realizace/zaluzie-2.jpg", t: "Okno po demontáži", s: "Stará žaluzie je pryč, okno připravené." },
  { img: "/realizace/zaluzie-3.jpg", t: "Příprava na montáž", s: "Nové šňůry a kování na parapetu." },
];

const towns = ["Mladá Boleslav", "Bakov nad Jizerou", "Benátky nad Jizerou", "Mnichovo Hradiště", "Turnov", "Jičín"];

export default function Oprava() {
  return (
    <div className="min-h-screen bg-[#f6f2ea] pb-20 text-stone-900 md:pb-0">
      {/* hlavička */}
      <header className="sticky top-0 z-30 border-b border-stone-200 bg-[#f6f2ea]/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6 md:h-16">
          <a href="/" className="flex items-center gap-2.5" aria-label="Kaňka stínění, úvodní stránka">
            <Image src="/logo/kanka-stineni-mark.png" alt="" width={40} height={40} className="h-9 w-auto" />
            <span className="font-serif text-lg font-semibold leading-none">Kaňka stínění</span>
          </a>
          <a href={TEL_HREF} data-umami-event="oprava-telefon-hlavicka" className="flex items-center gap-2 rounded-lg bg-amber-600 px-4 py-2 text-sm font-bold text-white hover:bg-amber-700">
            <svg aria-hidden className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" /></svg>
            {TEL}
          </a>
        </div>
      </header>

      {/* hero + formulář */}
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-amber-700">Mladá Boleslav a okolí</p>
          <h1 className="mt-3 font-serif text-[40px] font-semibold leading-[1.02] tracking-tight sm:text-6xl">
            Oprava žaluzií<br />
            <span className="text-amber-700">již od 300 Kč</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-stone-700">
            Přetržená šňůra, zaseklá žaluzie? Většinou to jde spravit a nové kupovat nemusíte.
          </p>

          <ul className="mt-6 space-y-2.5 text-[17px] text-stone-800">
            {[
              `Rodinná firma od roku ${YEAR_FOUNDED}`,
              "Přes 1000 spokojených zákazníků",
              "Ozveme se ještě ten den",
              "Cenu domluvíme předem",
            ].map((x) => (
              <li key={x} className="flex items-center gap-2.5"><Check />{x}</li>
            ))}
          </ul>

          <div className="mt-7 hidden gap-3 sm:flex">
            <a href={TEL_HREF} data-umami-event="oprava-telefon-hero" className={btn}>Zavolat {TEL}</a>
          </div>
        </div>

        <div id="poptavka" className="scroll-mt-20 rounded-2xl border border-stone-200 bg-white p-5 shadow-[0_8px_30px_rgba(28,25,23,0.08)] sm:p-7">
          <h2 className="font-serif text-2xl font-semibold">Zjistěte cenu opravy</h2>
          <p className="mb-5 mt-1 text-sm text-stone-600">Stačí jméno a telefon. Ozveme se a řekneme, co a za kolik jde opravit.</p>
          <OpravaForm />
        </div>
      </section>

      {/* co opravujeme */}
      <section className="border-y border-stone-200 bg-[#efe8d9]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <h2 className="font-serif text-3xl font-semibold sm:text-4xl">Co opravujeme</h2>
          <p className="mt-3 max-w-2xl text-stone-700">
            Opravujeme žaluzie, rolety, markýzy, plisé, japonské stěny i garážová vrata. Pokud se dá opravit, opravíme. Nové Vám prodávat nebudeme, když to není potřeba.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {["Přetržené šňůry", "Výměna nylonové struny a kolíku", "Zaseklé žaluzie", "Rolety", "Markýzy", "Plisé", "Garážová vrata"].map((x) => (
              <li key={x} className="rounded-full border border-stone-300 bg-white px-4 py-2 text-[15px] font-medium text-stone-800">{x}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ceník */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
        <h2 className="font-serif text-3xl font-semibold sm:text-4xl">Ceník oprav</h2>
        <p className="mt-3 max-w-2xl text-stone-700">Orientační ceny. Konečnou částku Vám řekneme předem, ještě než se do čehokoli pustíme.</p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {[
            ["Oprava páru strun na žaluzii", "300 Kč"],
            ["Montáž nebo demontáž žaluzie", "300–400 Kč"],
            ["Montáž rolety (podle velikosti a typu)", "400–500 Kč"],
            ["Montáž sítě nebo plisé", "300–400 Kč"],
          ].map(([t, c]) => (
            <li key={t} className="flex items-center justify-between gap-4 rounded-xl border border-stone-200 bg-white px-5 py-5 shadow-[0_2px_10px_rgba(28,25,23,0.05)]">
              <span className="text-[17px] font-medium text-stone-800">{t}</span>
              <span className="shrink-0 font-serif text-2xl font-semibold text-amber-700">{c}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <a href="#poptavka" data-umami-event="oprava-cenik-poptavka" className={btn}>Chci opravu</a>
        </div>
      </section>

      {/* skutečná oprava */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
        <h2 className="font-serif text-3xl font-semibold sm:text-4xl">Takhle vypadá oprava u nás</h2>
        <p className="mt-3 max-w-2xl text-stone-700">Skutečná výměna přetržené žaluzie v rodinném domě, bez fotobankových obrázků.</p>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {photos.map((p) => (
            <figure key={p.img} className="overflow-hidden rounded-xl border border-stone-200 bg-white">
              <div className="relative h-[240px] bg-stone-100 sm:h-[260px]">
                <Image src={p.img} alt={p.t} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              </div>
              <figcaption className="p-4">
                <p className="font-bold">{p.t}</p>
                <p className="mt-1 text-sm text-stone-600">{p.s}</p>
              </figcaption>
            </figure>
          ))}
          <figure className="overflow-hidden rounded-xl border border-stone-200 bg-white">
            <div className="relative h-[240px] bg-stone-900 sm:h-[260px]">
              <video
                src="/realizace/zaluzie-struna.mp4"
                poster="/realizace/zaluzie-struna.jpg"
                controls
                playsInline
                preload="none"
                aria-label="Výměna nylonové struny a zasazení kolíku u žaluzie"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <figcaption className="p-4">
              <p className="font-bold">Výměna struny a kolíku</p>
              <p className="mt-1 text-sm text-stone-600">Krátké video z montáže.</p>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* postup */}
      <section className="border-y border-stone-200 bg-stone-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <h2 className="font-serif text-3xl font-semibold sm:text-4xl">Jak to probíhá</h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              ["1", "Zavoláte nebo napíšete", "Řeknete, co se stalo, a nechte nám telefon."],
              ["2", "Ozveme se ještě ten den", "Probereme závadu a domluvíme cenu."],
              ["3", "Opravíme", "Domluvíme termín a žaluzii dáme zpátky do provozu."],
            ].map(([n, t, d]) => (
              <li key={n} className="flex gap-4">
                <span className="font-serif text-4xl font-semibold leading-none text-amber-500">{n}</span>
                <div>
                  <p className="text-lg font-bold">{t}</p>
                  <p className="mt-1 text-stone-300">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* kde jezdíme + závěr */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="font-serif text-3xl font-semibold sm:text-4xl">Kde jezdíme</h2>
            <p className="mt-3 text-stone-700">{towns.join(", ")} a okolí. Napište, kde bydlíte, a hned řekneme, jestli to je možné.</p>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-6">
            <p className="font-serif text-2xl font-semibold">Máte rozbitou žaluzii?</p>
            <p className="mt-1 text-stone-700">Oprava již od 300 Kč. Zavolejte, nebo nám nechte telefon.</p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <a href={TEL_HREF} data-umami-event="oprava-telefon-zaver" className={btn}>Zavolat {TEL}</a>
              <a href="#poptavka" className="inline-flex items-center justify-center rounded-md border border-stone-400 px-6 py-3.5 font-semibold text-stone-800 hover:bg-white">Nechat telefon</a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-stone-200 bg-stone-900 px-4 py-8 text-center text-sm text-stone-400">
        <p>Kaňka stínění, Kosmonosy · od roku {YEAR_FOUNDED}</p>
        <p className="mt-2">
          <a href="/" className="underline hover:text-white">Celý web</a> ·{" "}
          <a href="/ochrana-osobnich-udaju" className="underline hover:text-white">Ochrana osobních údajů</a>
        </p>
      </footer>

      {/* sticky lišta na mobilu */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex border-t border-stone-200 bg-white/95 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] backdrop-blur md:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
        <a href={TEL_HREF} data-umami-event="oprava-telefon-lista" className="flex flex-1 items-center justify-center gap-2 border-r border-stone-200 py-3.5 text-sm font-semibold text-stone-800">Zavolat</a>
        <a href="#poptavka" data-umami-event="oprava-formular-lista" className="flex flex-1 items-center justify-center bg-amber-600 py-3.5 text-sm font-bold text-white">Zjistit cenu</a>
      </div>
    </div>
  );
}
