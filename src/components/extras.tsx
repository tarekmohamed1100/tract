import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { CASES, PAGES, SITE } from "../data/site";

export function useSeo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const c =
      pathname.match(/^\/case-studies\/(.+)/) &&
      CASES.find((x) => x.id === pathname.split("/")[2]);
    const p = c
      ? { title: `${c.client} case study — Tract`, description: c.summary }
      : (PAGES[pathname] ?? {
          title: "Page not found — Tract",
          description: "",
        });
    document.title = p.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", p.description);
  }, [pathname]);
}

function useEscape(on: boolean, close: () => void) {
  useEffect(() => {
    if (!on) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", k);
      document.body.style.overflow = "";
    };
  }, [on, close]);
}

const MENU = [
  { to: "/about", label: "About" },
  { to: "/case-studies", label: "Work" },
  { to: "/team", label: "Team" },
  { to: "/contact", label: "Contact" },
];

export function MenuPanel({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEscape(open, onClose);
  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);
  return (
    <div
      className={`fixed inset-0 z-40 transition-opacity duration-300 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      aria-hidden={!open}
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-white/40 backdrop-blur-md"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`absolute inset-y-0 right-0 flex w-full flex-col bg-black p-10 text-white transition-transform duration-300 md:w-1/2 md:p-16 ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Close menu"
          className="ml-auto grid h-11 w-11 place-items-center rounded-full text-2xl hover:bg-white/10"
        >
          ✕
        </button>
        <div className="mt-8 flex flex-col-reverse gap-12 md:flex-row md:gap-24">
          <div>
            <p className="text-xs text-neutral-400">Social</p>
            <ul className="mt-6 space-y-4 text-sm">
              {SITE.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-lime-brand"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label="Menu">
            <p className="text-xs text-neutral-400">Menu</p>
            <ul className="mt-6 space-y-3 text-4xl font-medium">
              {MENU.map((m) => (
                <li key={m.to}>
                  <Link
                    to={m.to}
                    onClick={onClose}
                    className="hover:text-lime-brand"
                  >
                    {m.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-auto">
          <p className="text-xs text-neutral-400">Get in touch</p>
          <a
            href={`mailto:${SITE.email}`}
            className="mt-3 block hover:text-lime-brand"
          >
            {SITE.email}
          </a>
        </div>
      </div>
    </div>
  );
}

export function VideoBlock({ className = "" }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  useEscape(open, close);
  return (
    <div className={`relative aspect-video bg-neutral-300 ${className}`}>
      <button
        onClick={() => SITE.videoUrl && setOpen(true)}
        disabled={!SITE.videoUrl}
        aria-label={SITE.videoUrl ? "Play video" : "Video coming soon"}
        className="absolute inset-0 m-auto grid h-20 w-20 place-items-center rounded-full bg-white text-xl transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60"
      >
        ▶
      </button>
      {!SITE.videoUrl && (
        <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white/80 px-3 py-1 text-xs">
          Video coming soon
        </span>
      )}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Video"
          onClick={close}
          className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-4"
        >
          <button
            onClick={close}
            aria-label="Close video"
            className="absolute right-6 top-6 text-3xl text-white"
          >
            ✕
          </button>
          <iframe
            src={`${SITE.videoUrl}?autoplay=1`}
            title="Video"
            allow="autoplay; fullscreen"
            className="aspect-video w-full max-w-4xl"
          />
        </div>
      )}
    </div>
  );
}
