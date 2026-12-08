import { Link, useParams } from "react-router-dom";
import { Arrow } from "../components/ui";
import { CASES } from "../data/site";
import NotFound from "./NotFound";

const Shot = ({ className = "" }) => <div className={`bg-neutral-800 ${className}`} />; // بدّلها بـ <img> لسكرينات المشروع

export default function CaseStudyDetails() {
  const { id } = useParams();
  const c = CASES.find((x) => x.id === id);
  if (!c) return <NotFound />;
  const related = CASES.filter((x) => x.id !== c.id).slice(0, 2);
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 py-16">
        <p className="text-sm font-bold">{c.client}</p>
        <h1 className="mt-6 max-w-2xl text-4xl font-bold leading-tight md:text-5xl">{c.title}</h1>
        <p className="mt-4 max-w-md text-sm text-neutral-600">{c.summary}</p>
        {c.cover ? <img src={c.cover} alt="" className="mt-12 aspect-[16/7] w-full object-cover" /> : <Shot className="mt-12 aspect-[16/7]" />}
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-[1fr_200px]">
        <div className="space-y-8">
          {([["Project brief", c.brief], ["Problem statement", c.problem], ["Solution", c.solution]] as const).map(([h, t]) => (
            <div key={h}><h2 className="text-xl font-bold">{h}</h2><p className="mt-2 max-w-xl text-sm text-neutral-700">{t}</p></div>
          ))}
        </div>
        <div><h2 className="text-xl font-bold">Our Role</h2><ul className="mt-2 space-y-1 text-sm text-neutral-700">{c.role.map((r) => <li key={r}>{r}</li>)}</ul></div>
      </section>

      <section className="mx-auto mt-20 grid max-w-6xl gap-6 px-6 md:grid-cols-[2fr_1fr]"><Shot className="aspect-square" /><Shot className="aspect-[1/2] md:aspect-auto" /></section>

      <section className="mx-auto max-w-6xl px-6 py-24 text-center">
        <p className="text-xs">Connecting Data</p>
        <h2 className="mt-3 text-4xl font-bold">How Deloitte found freedom,<br />Flexibility, and Success.</h2>
        <p className="mx-auto mt-4 max-w-md text-sm text-neutral-600">{c.summary}</p>
        <Shot className="mt-12 aspect-video" />
        <div className="mt-6 grid gap-6 md:grid-cols-2"><Shot className="aspect-square" /><Shot className="aspect-square bg-lime-brand" /></div>
      </section>

      <section className="mx-auto max-w-6xl px-6">
        {c.stats.map((st, i) => (
          <div key={i} className="flex items-center gap-12 border-b border-black py-8">
            <span className="w-40 text-6xl font-bold">{st.n}</span><p className="max-w-sm text-sm">{st.t}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-5xl px-6 py-24">
        <h2 className="text-center text-4xl font-bold">Related Case Studies</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {related.map((r, i) => (
            <Link key={r.id} to={`/case-studies/${r.id}`} className={`${i ? "bg-black text-white" : "bg-lime-brand"} block p-8 transition hover:-translate-y-1`}>
              <p className="text-xs">{r.client}</p>
              <h3 className="mt-4 text-xl font-bold">{r.title}</h3>
              <span className="mt-6 inline-flex items-center gap-2 text-xs">View Case Study <Arrow /></span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
