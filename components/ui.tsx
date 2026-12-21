import Image from "next/image";
import type { ComponentType, ReactNode } from "react";
import type { LucideProps } from "lucide-react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-8 ${className}`}>{children}</div>;
}

/** Highlighted word: serif italic, same colour as the line it sits in. */
export function Hl({ children }: { children: ReactNode }) {
  return <em className="hl">{children}</em>;
}

/**
 * Tiny formatter for content strings:
 *   *word*   → serif-italic highlight
 *   **word** → weight emphasis
 */
export function rich(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).filter(Boolean);
  return parts.map((p, i) => {
    if (p.startsWith("**")) return <strong key={i}>{p.slice(2, -2)}</strong>;
    if (p.startsWith("*")) return <Hl key={i}>{p.slice(1, -1)}</Hl>;
    return <span key={i}>{p}</span>;
  });
}

export function Eyebrow({ children, tone = "dark" }: { children: ReactNode; tone?: "dark" | "light" }) {
  return (
    <p
      className={`flex items-center gap-3 text-sm font-semibold tracking-[0.01em] ${
        tone === "light" ? "text-white/70" : "text-blue"
      }`}
    >
      <span aria-hidden className={`h-0.5 w-6 rounded-full ${tone === "light" ? "bg-white/50" : "bg-blue"}`} />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  aside,
  id,
  tone = "dark",
}: {
  eyebrow: string;
  title: ReactNode;
  aside?: ReactNode;
  id?: string;
  tone?: "dark" | "light";
}) {
  return (
    <header className="grid gap-6 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-7">
        <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        <h2
          id={id}
          className={`mt-3 text-[2rem] font-bold leading-[1.12] tracking-[-0.02em] sm:text-heading ${
            tone === "light" ? "!text-white" : ""
          }`}
        >
          {title}
        </h2>
      </div>
      {aside ? (
        <p className={`text-base leading-relaxed lg:col-span-5 ${tone === "light" ? "text-white/75" : "text-muted"}`}>
          {aside}
        </p>
      ) : null}
    </header>
  );
}

export function Pending({ value, label }: { value: string | null; label: string }) {
  if (value) return <>{value}</>;
  return (
    <span
      className="inline-flex items-center rounded-md border border-dashed border-current/40 px-1.5 py-0.5 text-[0.8em] font-medium opacity-80"
      title="To be supplied before launch"
    >
      {label} — to be confirmed
    </span>
  );
}

export function IconBadge({ icon: Icon, tone = "soft" }: { icon: ComponentType<LucideProps>; tone?: "soft" | "solid" }) {
  return (
    <span
      aria-hidden
      className={`grid size-11 shrink-0 place-items-center rounded-full ${
        tone === "solid" ? "bg-blue text-white" : "bg-blue-wash text-blue"
      }`}
    >
      <Icon className="size-5" strokeWidth={1.75} />
    </span>
  );
}

type PatchLayout = "a" | "b" | "c" | "d";

/**
 * Photo patch: the same clipped-patch motif, with a real photo as the panel.
 * One capsule cuts across a corner and a small icon chip names the topic.
 */
export function PhotoPatch({
  src,
  alt,
  icon: Icon,
  layout = "a",
  position = "center",
  sizes,
  className = "h-40",
}: {
  src: string;
  alt: string;
  icon: ComponentType<LucideProps>;
  layout?: PatchLayout;
  position?: string;
  sizes: string;
  className?: string;
}) {
  const cap: Record<PatchLayout, string> = {
    a: "-right-10 -top-5 h-12 w-44",
    b: "-left-10 -top-5 h-12 w-44",
    c: "-right-12 -bottom-4 h-12 w-48",
    d: "-left-12 -bottom-4 h-12 w-48",
  };
  const chip = layout === "d" ? "right-3 bottom-3" : "left-3 bottom-3";
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-blue-wash ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" style={{ objectPosition: position }} />
      {/* soft blue grade so photos from different sources sit together */}
      <div aria-hidden className="absolute inset-0 bg-blue/10 mix-blend-multiply" />
      <div aria-hidden className={`capsule absolute ${cap[layout]} -rotate-[35deg] opacity-90`} />
      <span
        aria-hidden
        className={`absolute ${chip} grid size-10 place-items-center rounded-full bg-surface/95 text-blue shadow-card backdrop-blur`}
      >
        <Icon className="size-[18px]" strokeWidth={1.75} />
      </span>
    </div>
  );
}

/**
 * Stack-on-scroll: each card pins a little lower than the one before,
 * so the cards pile up as the reader scrolls through a long section.
 */
export function Stack({ children, top = 112 }: { children: ReactNode[]; top?: number }) {
  return (
    <ol className="relative">
      {children.map((child, i) => (
        <li
          key={i}
          className="sticky pb-6 last:pb-0"
          style={{ top: `${top + i * 20}px`, zIndex: i + 1 }}
        >
          {child}
        </li>
      ))}
    </ol>
  );
}
