import { PillButton } from "../components/ui";

// بدّل photo بمسار صورة كل عضو
const TEAM = [
  "Darrell Steward", "Devon Lane", "Nicholas Ergemla", "Arlene McCoy", "Savannah Nguyen", "Marvin McKinney",
].map((name) => ({ name, role: "CEO & Founder", photo: "" }));

export default function Team() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <p className="text-sm">— Tract Agency</p>
      <h1 className="mt-4 text-4xl font-bold md:text-5xl">Be part of our Creative Team</h1>
      <p className="mt-4 max-w-lg text-sm text-neutral-600">We love what we do and we do it with passion. We value the experimentation of the message and smart incentives.</p>
      <div className="mt-8"><PillButton>Get Quote</PillButton></div>
      <ul className="mt-16 grid gap-x-2 gap-y-10 sm:grid-cols-2 md:grid-cols-3">
        {TEAM.map((m) => (
          <li key={m.name} className="text-center">
            {m.photo ? <img src={m.photo} alt={m.name} className="aspect-[9/10] w-full object-cover grayscale" /> : <div className="aspect-[9/10] bg-neutral-300" />}
            <p className="mt-4 font-bold">{m.name}</p>
            <p className="text-xs text-neutral-700">{m.role}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
