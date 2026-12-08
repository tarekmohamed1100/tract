import { FormEvent, useRef, useState } from "react";
import { Arrow } from "../components/ui";
import { SITE } from "../data/site";

type Values = { name: string; service: string; email: string; terms: boolean };
type Errors = Partial<Record<keyof Values, string>>;

const field = (bad?: string) =>
  `mx-2 w-56 max-w-full border-b-2 bg-transparent px-2 py-1 placeholder:text-neutral-500 focus:outline-none ${bad ? "border-red-600" : "border-black focus:border-lime-600"}`;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = "Enter your name";
  if (!v.service) e.service = "Choose what you're looking for";
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = "Enter an email like name@example.com";
  if (!v.terms) e.terms = "Accept the terms to send your enquiry";
  return e;
}

export default function Contact() {
  const [v, setV] = useState<Values>({ name: "", service: "", email: "", terms: false });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const set = (k: keyof Values, val: string | boolean) => {
    setV((p) => ({ ...p, [k]: val }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    const found = validate(v);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    setStatus("sending");
    try {
      if (SITE.formEndpoint) {
        const res = await fetch(SITE.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(v) });
        if (!res.ok) throw new Error(String(res.status));
      } else {
        await new Promise((r) => setTimeout(r, 900)); // وضع تجريبي لحد ما تحط VITE_FORM_ENDPOINT
      }
      setStatus("sent");
    } catch {
      setStatus("failed"); // البيانات بتفضل في الفورم عشان يعيد المحاولة
    }
  }

  const err = (k: keyof Values) =>
    errors[k] && <span id={`${k}-error`} className="block text-sm text-red-700">{errors[k]}</span>;
  const a11y = (k: keyof Values) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-error` : undefined });

  if (status === "sent")
    return (
      <section className="mx-auto max-w-6xl px-6 py-24" role="status">
        <h1 className="text-4xl font-bold">Thanks, {v.name.split(" ")[0]}!</h1>
        <p className="mt-4 text-neutral-700">Your enquiry is sent. We'll reply to {v.email} within 2 working days.</p>
      </section>
    );

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <p className="text-sm">/ Get in touch</p>
      <h1 className="mt-2 text-4xl font-bold">Schedule an appointment</h1>
      <form ref={formRef} noValidate onSubmit={submit} className="mt-10 space-y-8 text-xl leading-loose md:text-2xl">
        <p>
          <label htmlFor="name">Hey, my name is</label>
          <input id="name" name="name" autoComplete="name" placeholder="Your name" value={v.name} onChange={(e) => set("name", e.target.value)} className={field(errors.name)} {...a11y("name")} />
          <label htmlFor="service">and I'm looking for</label>
          <select id="service" name="service" value={v.service} onChange={(e) => set("service", e.target.value)} className={field(errors.service)} {...a11y("service")}>
            <option value="" disabled>Choose a service</option>
            <option>UI/UX design</option><option>Web development</option><option>Branding</option>
          </select>
          {err("name")}{err("service")}
        </p>
        <p>
          <label htmlFor="email">Get in touch with me at</label>
          <input id="email" name="email" type="email" autoComplete="email" placeholder="name@example.com" value={v.email} onChange={(e) => set("email", e.target.value)} className={field(errors.email)} {...a11y("email")} />!
          {err("email")}
        </p>
        <div>
          <label className="flex cursor-pointer items-center gap-3 text-sm">
            <input name="terms" type="checkbox" checked={v.terms} onChange={(e) => set("terms", e.target.checked)} className="h-5 w-5 accent-black" {...a11y("terms")} />
            I accept the terms and conditions
          </label>
          {err("terms")}
        </div>
        <button aria-busy={status === "sending"} className="inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 text-sm text-white transition hover:opacity-80 active:scale-95">
          {status === "sending" ? "Sending enquiry…" : <>Send enquiry <Arrow /></>}
        </button>
        <p aria-live="polite" className="text-sm text-red-700">
          {status === "failed" && "Your enquiry wasn't sent. Check your connection and select Send enquiry again."}
        </p>
      </form>
    </section>
  );
}
