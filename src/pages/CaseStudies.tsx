import { Link } from "react-router-dom";
import { Arrow } from "../components/ui";

import { CASES } from "../data/site";

export default function CaseStudies() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-5xl font-bold">Case Studies</h1>
      <p className="mt-4 max-w-lg text-sm text-neutral-600">We love what we do and we do it with passion. We value the experimentation of the message and smart incentives.</p>
      <div className="mt-16 grid gap-x-16 gap-y-12 md:grid-cols-2">
        {CASES.map((c, i) => (
          <article key={c.id} className={`group relative ${i % 2 ? "md:mt-24" : ""}`}>
            <div className="grid aspect-[4/5] place-items-center bg-black transition-transform duration-300 group-hover:-translate-y-1 text-3xl font-bold text-lime-brand">{c.cover ? <img src={c.cover} alt="" className="h-full w-full object-cover" /> : c.client}</div>
            <p className="mt-4 text-xs">{c.client}</p>
            <h2 className="mt-2 text-xl font-bold">{c.title}</h2>
            <Link to={`/case-studies/${c.id}`} className="mt-4 inline-flex items-center gap-2 text-xs after:absolute after:inset-0">View case study <Arrow /></Link>
          </article>
        ))}
      </div>
    </section>
  );
}
