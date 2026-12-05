"use client";

import { useState } from "react";

const EMAIL_OK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TEL = "776 385 776";

type Status = "idle" | "sending" | "ok" | "error";

export default function OpravaForm() {
  const [form, setForm] = useState({ name: "", phone: "", message: "", website: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [err, setErr] = useState("");

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  async function odeslat(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim()) {
      setErr("Napište prosím jméno.");
      setStatus("error");
      return;
    }
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 9 && !EMAIL_OK.test(form.phone.trim())) {
      setErr("Napište prosím telefon, na kterém se Vám můžeme ozvat.");
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("https://forms.build-offer.cz/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          email: "",
          message: `OPRAVA ŽALUZIÍ (stránka /oprava)\n\n${form.message.trim() || "Bez popisu závady."}`,
          website: form.website,
          _site: "kankastineni",
          _subject: "Nová poptávka na OPRAVU z webu Kaňka stínění",
        }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.success) {
        setStatus("ok");
        setForm({ name: "", phone: "", message: "", website: "" });
      } else {
        setErr(`Odeslání se nepovedlo. Zavolejte nám prosím na ${TEL}, rádi to vyřešíme hned.`);
        setStatus("error");
      }
    } catch {
      setErr(`Odeslání se nepovedlo, zkontrolujte připojení. Nebo nám zavolejte na ${TEL}.`);
      setStatus("error");
    }
  }

  if (status === "ok") {
    return (
      <div className="py-8 text-center" role="status">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-2xl text-green-600">✓</div>
        <h3 className="font-serif text-2xl font-semibold text-stone-900">Poptávka odeslána</h3>
        <p className="mt-2 text-stone-600">Ozveme se Vám, většinou ještě dnes.</p>
        <p className="mt-4 text-sm text-stone-500">
          Spěchá to? Zavolejte na{" "}
          <a href="tel:+420776385776" className="font-semibold text-amber-700 underline">{TEL}</a>.
        </p>
      </div>
    );
  }

  const field =
    "w-full rounded-lg border border-stone-300 bg-white px-4 py-3 text-base text-stone-900 placeholder:text-stone-400 outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-600/20";

  return (
    <form onSubmit={odeslat} noValidate>
      <div className="space-y-3">
        <div>
          <label htmlFor="o-name" className="mb-1 block text-sm font-semibold text-stone-700">Jméno</label>
          <input id="o-name" name="name" value={form.name} onChange={onChange} type="text" autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="o-phone" className="mb-1 block text-sm font-semibold text-stone-700">Telefon</label>
          <input id="o-phone" name="phone" value={form.phone} onChange={onChange} type="tel" inputMode="tel" autoComplete="tel" className={field} />
        </div>
        <div>
          <label htmlFor="o-message" className="mb-1 block text-sm font-semibold text-stone-700">Co se stalo? <span className="font-normal text-stone-400">(nepovinné)</span></label>
          <textarea id="o-message" name="message" value={form.message} onChange={onChange} rows={3} placeholder="Např. přetržená šňůra, zasekává se, nejde vytáhnout…" className={`${field} resize-none`} />
        </div>
        <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
          <label htmlFor="o-web">Web</label>
          <input id="o-web" name="website" value={form.website} onChange={onChange} type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      {status === "error" && (
        <p role="alert" className="mt-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{err}</p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        data-umami-event="oprava-odeslat"
        className="mt-5 inline-flex w-full items-center justify-center rounded-md bg-[#b45309] px-7 py-4 text-base font-bold text-white shadow-[3px_3px_0_#1c1917] transition hover:bg-[#92400e] active:translate-x-px active:translate-y-px active:shadow-[1px_1px_0_#1c1917] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "sending" ? "Odesíláme…" : "Zjistit cenu opravy"}
      </button>
      <p className="mt-3 text-xs leading-relaxed text-stone-500">
        Odesláním souhlasíte se zpracováním údajů pouze pro vyřízení poptávky.{" "}
        <a href="/ochrana-osobnich-udaju" className="underline">Zásady ochrany osobních údajů</a>.
      </p>
    </form>
  );
}
