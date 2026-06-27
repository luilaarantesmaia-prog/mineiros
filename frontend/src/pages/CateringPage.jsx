import React, { useState } from "react";
import { CalendarIcon, Send } from "lucide-react";
import { format } from "date-fns";
import { useLang } from "../i18n/LangContext";
import { toast } from "sonner";
import { Calendar } from "../components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../components/ui/popover";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const inputCls =
  "w-full rounded-xl border border-[#6B3A2A]/20 bg-white px-4 py-3 font-body text-sm text-[#6B3A2A] placeholder:text-[#6B3A2A]/40 focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/40 focus:border-[#2D6A4F]";

export const CateringPage = () => {
  const { t, lang } = useLang();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    guest_count: "",
    event_type: "",
    message: "",
  });
  const [date, setDate] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const onChange = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !date || !form.guest_count) {
      toast.error(lang === "pt" ? "Preencha os campos obrigatórios." : "Please fill the required fields.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch(`${API}/catering`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          guest_count: Number(form.guest_count),
          event_date: format(date, "yyyy-MM-dd"),
          language: lang,
        }),
      });
      if (!res.ok) throw new Error("bad response");
      toast.success(t.catering.form.success);
      setForm({ name: "", email: "", phone: "", guest_count: "", event_type: "", message: "" });
      setDate(null);
    } catch (err) {
      toast.error(t.catering.form.error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main data-testid="page-catering" className="bg-[#FDF6EC]">
      <section className="relative overflow-hidden bg-[#2D6A4F] text-[#FDF6EC]">
        <div className="absolute inset-0 mn-grain opacity-30" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <p className="font-ui text-xs font-bold uppercase tracking-[0.25em] text-[#F4A261]">{t.catering.eyebrow}</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-bold max-w-3xl">{t.catering.title}</h1>
          <p className="mt-4 max-w-xl text-[#FDF6EC]/90">{t.catering.subtitle}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {t.catering.steps.map((s, i) => (
            <div key={i} data-testid={`catering-step-${i + 1}`} className="rounded-2xl border border-[#6B3A2A]/10 bg-white p-6 mn-shadow-card">
              <div className="font-ui text-xs font-bold uppercase tracking-[0.25em] text-[#F4A261]">Step {i + 1}</div>
              <h3 className="mt-2 font-display text-xl text-[#2D6A4F]">{s.t}</h3>
              <p className="mt-2 text-sm text-[#6B3A2A]/80">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-24 sm:px-6 lg:px-8">
        <form
          data-testid="catering-form"
          onSubmit={onSubmit}
          className="rounded-3xl border border-[#6B3A2A]/10 bg-white p-6 sm:p-10 mn-shadow-card"
        >
          <h2 className="font-display text-2xl text-[#2D6A4F]">
            {lang === "pt" ? "Solicite um Orçamento" : "Request a Quote"}
          </h2>
          <p className="mt-1 text-sm text-[#6B3A2A]/70">
            {lang === "pt"
              ? "48h de antecedência. Resposta em até 24h."
              : "48h notice. Response within 24h."}
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="font-ui text-[11px] font-bold uppercase tracking-wider text-[#6B3A2A]/70">{t.catering.form.name} *</label>
              <input data-testid="catering-name" required value={form.name} onChange={onChange("name")} className={`mt-1 ${inputCls}`} />
            </div>
            <div>
              <label className="font-ui text-[11px] font-bold uppercase tracking-wider text-[#6B3A2A]/70">{t.catering.form.email} *</label>
              <input data-testid="catering-email" type="email" required value={form.email} onChange={onChange("email")} className={`mt-1 ${inputCls}`} />
            </div>
            <div>
              <label className="font-ui text-[11px] font-bold uppercase tracking-wider text-[#6B3A2A]/70">{t.catering.form.phone}</label>
              <input data-testid="catering-phone" value={form.phone} onChange={onChange("phone")} className={`mt-1 ${inputCls}`} />
            </div>
            <div>
              <label className="font-ui text-[11px] font-bold uppercase tracking-wider text-[#6B3A2A]/70">{t.catering.form.eventDate} *</label>
              <Popover>
                <PopoverTrigger asChild>
                  <button
                    type="button"
                    data-testid="catering-date-trigger"
                    className={`mt-1 inline-flex w-full items-center justify-between ${inputCls}`}
                  >
                    <span className={date ? "text-[#6B3A2A]" : "text-[#6B3A2A]/40"}>
                      {date ? format(date, "PPP") : (lang === "pt" ? "Escolha a data" : "Pick a date")}
                    </span>
                    <CalendarIcon className="h-4 w-4 text-[#2D6A4F]" />
                  </button>
                </PopoverTrigger>
                <PopoverContent align="start" className="w-auto p-0">
                  <Calendar mode="single" selected={date} onSelect={setDate} initialFocus disabled={(d) => d < new Date(Date.now() - 86400000)} />
                </PopoverContent>
              </Popover>
            </div>
            <div>
              <label className="font-ui text-[11px] font-bold uppercase tracking-wider text-[#6B3A2A]/70">{t.catering.form.guestCount} *</label>
              <input data-testid="catering-guests" type="number" min="1" required value={form.guest_count} onChange={onChange("guest_count")} className={`mt-1 ${inputCls}`} />
            </div>
            <div>
              <label className="font-ui text-[11px] font-bold uppercase tracking-wider text-[#6B3A2A]/70">{t.catering.form.eventType}</label>
              <select data-testid="catering-event-type" value={form.event_type} onChange={onChange("event_type")} className={`mt-1 ${inputCls}`}>
                <option value="">{t.catering.form.eventTypePlaceholder}</option>
                {t.catering.eventTypes.map((et) => (
                  <option key={et} value={et}>{et}</option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="font-ui text-[11px] font-bold uppercase tracking-wider text-[#6B3A2A]/70">{t.catering.form.message}</label>
              <textarea data-testid="catering-message" rows={4} value={form.message} onChange={onChange("message")} className={`mt-1 ${inputCls} resize-none`} />
            </div>
          </div>

          <button
            data-testid="catering-submit"
            type="submit"
            disabled={submitting}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F4A261] py-4 font-ui text-sm font-bold uppercase tracking-wider text-white hover:bg-[#E08B49] disabled:opacity-60 transition-colors"
          >
            <Send className="h-4 w-4" />
            {submitting ? t.catering.form.sending : t.catering.form.submit}
          </button>
        </form>
      </section>
    </main>
  );
};
