import { PillButton } from "../components/ui";
export default function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-32 text-center">
      <p className="text-8xl font-bold">404</p>
      <h1 className="mt-4 text-3xl font-bold">This page doesn't exist</h1>
      <p className="mt-3 text-neutral-700">The link may be old or mistyped. Go back home or browse our work.</p>
      <div className="mt-8 flex justify-center gap-4"><PillButton to="/">Go home</PillButton><PillButton to="/case-studies" light>See our work</PillButton></div>
    </section>
  );
}
