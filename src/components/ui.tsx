import { ReactNode, useCallback, useEffect, useState } from "react";
import { MenuPanel, useSeo } from "./extras";
import { SITE } from "../data/site";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";

export const Arrow = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
    <path d="M3 9L9 3M9 3H4M9 3V8" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

export function PillButton({
  children,
  to = "/contact",
  light = false,
}: {
  children: ReactNode;
  to?: string;
  light?: boolean;
}) {
  return (
    <Link
      to={to}
      className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition hover:opacity-80 active:scale-95 ${light ? "bg-white text-black" : "bg-black text-white"}`}
    >
      {children} <Arrow />
    </Link>
  );
}

const NAV = [
  { to: "/about", label: "About" },
  { to: "/#services", label: "Services" },
  { to: "/case-studies", label: "Case-studies" },
  { to: "/team", label: "Our Team" },
  { to: "/contact", label: "Contact" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  return (
    <header className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
      <Link
        to="/"
        aria-label="Home"
        className="h-9 w-5 rounded-r-full bg-black"
      />
      <nav aria-label="Main" className="hidden gap-8 text-sm md:flex">
        {NAV.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end
            className={({ isActive }) =>
              isActive
                ? "underline underline-offset-8"
                : "hover:underline underline-offset-8"
            }
          >
            {l.label}
          </NavLink>
        ))}
      </nav>
      <div className="flex items-center gap-4">
        <PillButton to="/case-studies">Work</PillButton>
        <button
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
          className="grid h-11 w-11 place-content-center gap-1.5 rounded-full hover:bg-black/5"
        >
          <span className="block h-0.5 w-6 bg-black" />
          <span className="block h-0.5 w-6 bg-black" />
        </button>
      </div>
      <MenuPanel open={open} onClose={close} />
    </header>
  );
}

export function CtaBand() {
  return (
    <section className="bg-black text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-12 px-6 py-24 md:flex-row">
        <div>
          <p className="mb-4 text-xs">Work with pro team</p>
          <h2 className="text-4xl font-bold leading-tight md:text-5xl">
            Would you like to have
            <br />
            professional project?
            <br />
            Let's talk about it!
          </h2>
          <div className="mt-10">
            <PillButton light>Get Quote</PillButton>
          </div>
        </div>
        <svg width="260" height="240" viewBox="0 0 260 240" aria-hidden>
          <path
            d="M130 0a120 120 0 1 1 0 240H10V120A120 120 0 0 1 130 0z"
            fill="#DBFF00"
          />
          {[60, 95, 130, 165].map((y) => (
            <path
              key={y}
              d={`M20 ${y} q30 -25 60 0 t60 0 t60 0 t60 0`}
              stroke="#000"
              strokeWidth="6"
              fill="none"
            />
          ))}
        </svg>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-gradient-to-br from-transparent via-transparent to-lime-brand">
      <div className="py-28 text-center">
        <h2 className="text-4xl font-bold md:text-5xl">
          Have a project in mind?
          <br />
          Let's get to <u>work</u>.
        </h2>
        <div className="mt-10">
          <PillButton>Contact</PillButton>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-6 py-10 text-sm">
        <span className="font-bold">◖ Tract</span>
        <nav className="flex gap-8">
          {SITE.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
            >
              {s.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}

type Ball = {
  size: number;
  x: number;
  y: number;
  color: string;
  blur: boolean;
  dur: number;
  delay: number;
  dx: number;
  dy: number;
};
const rand = (a: number, b: number) => a + Math.random() * (b - a);

function makeBalls(): Ball[] {
  const big = Array.from({ length: 4 }, () => ({
    size: rand(140, 260),
    color: "#DBFF00",
    blur: true,
  }));
  const small = Array.from({ length: 10 }, (_, i) => ({
    size: rand(8, 36),
    color: i % 3 ? "#DBFF00" : "#000000",
    blur: false,
  }));
  return [...big, ...small].map((b) => ({
    ...b,
    x:
      b.color === "#DBFF00"
        ? Math.random() < 0.5
          ? rand(-8, 6)
          : rand(94, 108)
        : rand(0, 100),
    y: rand(0, 100),
    dur: rand(14, 30),
    delay: -rand(0, 30),
    dx: b.color === "#DBFF00" ? rand(-20, 20) : rand(-120, 120),
    dy: rand(-120, 120),
  }));
}

function AnimatedBackground() {
  const [balls] = useState(makeBalls);
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <style>{`@keyframes drift{50%{transform:translate(var(--dx),var(--dy)) scale(1.15)}}
        @media (prefers-reduced-motion:reduce){.ball{animation:none!important}}`}</style>
      {balls.map((b, i) => (
        <span
          key={i}
          className="ball absolute rounded-full"
          style={{
            width: b.size,
            height: b.size,
            left: `${b.x}%`,
            top: `${b.y}%`,
            background: b.color,
            opacity: b.blur ? 0.85 : b.color === "#000000" ? 0.2 : 1,
            filter: b.blur ? "blur(28px)" : undefined,
            translate: "-50% -50%",
            animation: `drift ${b.dur}s ease-in-out ${b.delay}s infinite`,
            ["--dx" as string]: `${b.dx}px`,
            ["--dy" as string]: `${b.dy}px`,
          }}
        />
      ))}
    </div>
  );
}

function useScrollOnNavigate() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const el = hash && document.getElementById(hash.slice(1));
    if (el) el.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
}

export function Layout() {
  const { pathname } = useLocation();
  useScrollOnNavigate();
  useSeo();
  return (
    <div className="relative isolate min-h-screen bg-[#FCF9F2] font-sans text-black [&_:focus-visible]:outline [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-2 [&_:focus-visible]:outline-black">
      <AnimatedBackground />
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-30 focus:rounded-full focus:bg-black focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="content">
        <Outlet />
      </main>
      {pathname !== "/team" && <CtaBand />}
      <Footer />
    </div>
  );
}

export function Stats({ items }: { items: { n: string; t: string }[] }) {
  return (
    <ul className="flex flex-wrap gap-x-16 gap-y-8">
      {items.map((s) => (
        <li key={s.n} className="flex items-center gap-4">
          <span className="text-5xl font-bold">{s.n}</span>
          <span className="w-28 text-xs leading-snug">{s.t}</span>
        </li>
      ))}
    </ul>
  );
}
