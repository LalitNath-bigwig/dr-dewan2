"use client";

import { useEffect, useState } from "react";
import { Menu, PhoneCall, X } from "lucide-react";

const links = [
  { label: "About", href: "#about" },
  { label: "ECMO", href: "#ecmo" },
  { label: "For doctors", href: "#referring" },
  { label: "Research", href: "#research" },
  { label: "Families", href: "#families" },
  { label: "Contact", href: "#contact" },
];

/** The site's mark: one diagonal capsule, the same shape used in every creative. */
function Mark() {
  return (
    <span aria-hidden className="relative grid size-8 place-items-center">
      <span className="capsule absolute h-3.5 w-8 -rotate-[40deg]" />
      <span className="absolute h-1.5 w-1.5 rounded-full bg-white" />
    </span>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Wayfinding: mark the section currently in view
  useEffect(() => {
    const sections = links
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((s): s is HTMLElement => !!s);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(`#${visible[0].target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-200 supports-[backdrop-filter]:backdrop-blur-xl supports-[backdrop-filter]:backdrop-saturate-150 ${
        scrolled || open
          ? "border-ink/[0.08] bg-white/80"
          : "border-transparent bg-white/60"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-6 px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5" aria-label="Dr. Sandeep Dewan, back to top">
          <Mark />
          <span className="leading-tight">
            <span className="block text-base font-bold tracking-[-0.01em] text-ink">Dr. Sandeep Dewan</span>
            <span className="block text-xs text-muted">Critical Care &amp; ECMO · FMRI</span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((l) => {
              const isActive = active === l.href;
              return (
                <li key={l.href}>
                  <a
                    href={l.href}
                    aria-current={isActive ? "true" : undefined}
                    className={`inline-flex h-9 items-center rounded-full px-3.5 text-sm font-medium transition-colors duration-150 ${
                      isActive ? "bg-blue-wash text-blue-deep" : "text-body hover:bg-ink/[0.04] hover:text-ink"
                    }`}
                  >
                    {l.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#referring"
            className="hidden h-10 items-center gap-2 rounded-full bg-blue px-4 text-sm font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-blue-deep active:scale-[0.97] sm:inline-flex"
          >
            <PhoneCall className="size-4" strokeWidth={1.75} aria-hidden />
            Refer a patient
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-10 place-items-center rounded-full text-ink transition-colors duration-150 hover:bg-ink/[0.05] lg:hidden"
          >
            {open ? <X className="size-5" strokeWidth={1.75} /> : <Menu className="size-5" strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      <div id="mobile-nav" hidden={!open} className="menu-in lg:hidden">
        <div>
          <nav aria-label="Mobile" className="mx-auto max-w-[1200px] px-5 pb-5 pt-2 sm:px-8">
            <ul className="grid gap-0.5">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                   
                    onClick={() => setOpen(false)}
                    className="flex h-11 items-center rounded-xl px-3 font-medium text-ink hover:bg-ink/[0.04]"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#referring"
             
              onClick={() => setOpen(false)}
              className="mt-3 flex h-12 items-center justify-center gap-2 rounded-full bg-blue font-semibold text-white"
            >
              <PhoneCall className="size-4" strokeWidth={1.75} aria-hidden />
              Refer a patient
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
