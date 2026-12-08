import { useState } from "react";
import { Arrow, PillButton } from "../components/ui";
import { VideoBlock } from "../components/extras";

const TAGS = "UX Strategy / Visual Design / Social Media / Frontend Development";
const STATS = [
  { n: "06", t: "Design Awards Some" },
  { n: "19", t: "International Clients / Countries" },
  { n: "31", t: "Projects for startup and Fortune 500" },
];
const FAQ = [
  { q: "What is our design process?", a: "Design Thinking: Empathize, Define, Ideate, Prototype and Test." },
  { q: "Timeline Distribution Process", a: "We split every project into clear milestones with fixed delivery dates." },
  { q: "Minimum Project Budget", a: "Contact us with your scope and we'll send a tailored estimate." },
  { q: "Do You Code in React?", a: "Yes — React, TypeScript and Tailwind are our default frontend stack." },
];




function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-6 pb-24 pt-12 md:grid-cols-[1fr_auto]">
      <div>
        <p className="mb-4 text-sm">— Your Agency</p>
        <h1 className="text-5xl font-bold leading-tight md:text-7xl">
          We Create Remarkable
          <br />
          <span className="text-white [-webkit-text-stroke:1px_#000]">Digital Products.</span>
        </h1>
        <div className="mt-10"><PillButton>Get Quote</PillButton></div>
        <div className="mt-16 flex max-w-sm items-center gap-4 text-sm">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-black text-white">◆</span>
          {TAGS}
        </div>
      </div>
      <ul className="space-y-8 self-end">
        {STATS.map((s) => (
          <li key={s.n} className="flex items-center gap-4">
            <span className="text-5xl font-bold">{s.n}</span>
            <span className="w-28 text-xs leading-snug">{s.t}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Showreel() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16 text-center">
      <h2 className="text-3xl font-bold md:text-5xl">Around 30 Projects 10 Countries</h2>
      <p className="mt-3 text-sm">5.0 <span className="text-yellow-500">★★★★★</span> from 5k reviews on <b>Clutch</b></p>
      <VideoBlock className="mt-12" />
    </section>
  );
}

function CaseStudy() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-16 px-6 py-24 md:grid-cols-2">
      <div className="mx-auto h-[480px] w-64 rotate-[-4deg] rounded-[2.5rem] border-8 border-black bg-white p-6 shadow-2xl">
        <p className="text-sm font-bold">Apple's iOS features shocked its investors</p>
        <p className="mt-3 inline bg-lime-brand text-xs">Highlighted note</p>
      </div>
      <div>
        <h2 className="text-4xl font-bold md:text-5xl">Reading App<br />Interface</h2>
        <p className="mt-4 max-w-sm text-sm text-neutral-600">For everybody who wants the simplest way to save big files around the world.</p>
        <div className="mt-8"><PillButton>Get Quote</PillButton></div>
        <div className="mt-12 flex gap-16">
          <div><p className="text-4xl font-bold">5x</p><p className="text-xs">Fast Growth</p></div>
          <div><p className="text-4xl font-bold">3K</p><p className="text-xs">Users Per Day</p></div>
        </div>
      </div>
    </section>
  );
}

function Expertise() {
  return (
    <section id="services" className="mx-auto max-w-4xl px-6 py-16 text-center">
      <h2 className="mb-12 text-4xl font-bold">Our Expertise</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {[
          { t: "User Experience and Design Expertise", c: "bg-black text-white" },
          { t: "Frontend and Backend Development", c: "bg-lime-brand text-black" },
        ].map((x) => (
          <div key={x.t} className={`${x.c} px-10 py-14`}>
            <h3 className="text-xl font-bold">{x.t}</h3>
            <a href="#" className="mt-8 inline-flex items-center gap-2 text-sm">More Details <Arrow /></a>
          </div>
        ))}
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      {FAQ.map((f, i) => (
        <div key={f.q} className="border-b border-neutral-300 py-6">
          <button
            onClick={() => setOpen(open === i ? -1 : i)}
            aria-expanded={open === i}
            aria-controls={`faq-${i}`}
            className="flex w-full items-center justify-between text-left"
          >
            <span>
              <span className="block text-xs">0{i + 1}.</span>
              <span className="text-xl font-bold">{f.q}</span>
            </span>
            <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-black text-xl">
              {open === i ? "−" : "+"}
            </span>
          </button>
          <p id={`faq-${i}`} hidden={open !== i} className="mt-3 max-w-2xl text-sm text-neutral-700">{f.a}</p>
        </div>
      ))}
    </section>
  );
}



export default function Home() {
  return (
    <>
      <Hero />
      <Showreel />
      <CaseStudy />
      <Expertise />
      <Faq />
    </>
  );
}
