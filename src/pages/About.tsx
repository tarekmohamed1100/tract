import { PillButton, Stats } from "../components/ui";
import { VideoBlock } from "../components/extras";

const STATS = [
  { n: "06", t: "Design Awards So Far" },
  { n: "19", t: "International Clients / Countries" },
  { n: "31", t: "Projects for Startup & Fortune 500" },
];
const CLIENTS = ["Client One", "Client Two", "Client Three", "Client Four", "Client Five", "Client Six"];

const Photo = ({ className = "" }) => <div className={`bg-neutral-300 ${className}`} />; // بدّلها بـ <img>

export default function About() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2">
        <div>
          <p className="mb-4 text-sm">— Tract Agency</p>
          <h1 className="text-5xl font-bold leading-tight">We build disruptive Techno for Fortune500.</h1>
          <p className="mt-6 max-w-sm text-sm text-neutral-600">For everybody who wants the simplest way to send big files around the world, and for bigger impact.</p>
          <div className="mt-8 flex items-center gap-6"><PillButton>Get Quote</PillButton><button className="text-sm">▷ Watch Showreel</button></div>
        </div>
        <Photo className="aspect-[4/3] rounded-sm" />
      </section>
      <section className="mx-auto max-w-6xl px-6 py-12"><Stats items={STATS} /></section>

      <section className="mx-auto grid max-w-6xl items-center gap-16 px-6 py-24 md:grid-cols-2">
        <div className="relative"><Photo className="aspect-square w-3/4" /><div className="absolute -bottom-8 -left-8 -z-10 h-40 w-40 rounded-full bg-lime-brand" /></div>
        <div>
          <h2 className="text-4xl font-bold">About the<br />Tract Agency</h2>
          <p className="mt-6 max-w-sm text-sm text-neutral-600">Most books, newspapers and magazines use serif fonts for body text. It's the traditional choice and still the best choice on the web.</p>
          <div className="mt-8"><PillButton>Get Quote</PillButton></div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-2">
        {[{ k: "Our Mission", t: "Customer Success Is our Mission", c: "bg-black text-white" }, { k: "Our Vision", t: "We are Working on Future", c: "bg-lime-brand" }].map((b) => (
          <div key={b.k} className={`${b.c} p-10`}>
            <p className="text-xs">{b.k}</p>
            <h3 className="mt-6 text-2xl font-bold">{b.t}</h3>
            <p className="mt-4 text-sm opacity-80">Digital has been developing elite, award-winning designs and digital products since 2006.</p>
          </div>
        ))}
      </section>

      <section className="mx-auto flex max-w-6xl flex-wrap justify-between gap-6 px-6 py-20 text-lg font-bold text-neutral-500">
        {CLIENTS.map((c) => <span key={c}>{c}</span>)}
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="max-w-2xl text-4xl font-bold">We Are Here To Make Your Website Look More Elegant And Stylish!</h2>
        {[{ n: "$36", t: "Save your costs, save time, and elevate the User UI experience" }, { n: "80%", t: "Buy Businesses of other and make Mortal success in 2 days." }].map((r) => (
          <div key={r.n} className="mt-10 flex items-center gap-12 border-t border-black pt-10">
            <span className="w-48 text-7xl font-bold">{r.n}</span><p className="max-w-sm text-xl">{r.t}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24 text-center">
        <h2 className="text-4xl font-bold">Video Testimonial</h2>
        <p className="mt-3 text-sm">5.0 <span className="text-yellow-500">★★★★★</span> Ratings from all clients</p>
        <VideoBlock className="mt-10" />
      </section>
    </>
  );
}
