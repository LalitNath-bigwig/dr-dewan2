import Image from "next/image";
import {
  Activity,
  Ambulance,
  ArrowRight,
  ArrowUpRight,
  HeartPulse,
  Stethoscope,
  Users,
  Wind,
} from "lucide-react";
import { Container, Hl, Pending, PhotoPatch, SectionHeading, rich } from "@/components/ui";
import { career, credentials, recognition, site } from "@/lib/content";

export function Pathways() {
  const cards = [
    {
      icon: Users,
      who: "For families",
      title: "My family member may need ECMO",
      body: "What ECMO is, a day in the ICU, the **risks**, coming off support, and planning for **cost and insurance**.",
      cta: "Read the family guide",
      href: "#families",
      dark: false,
    },
    {
      icon: Stethoscope,
      who: "For doctors",
      title: "I want to refer a critically ill patient",
      body: "When to call, what to share, and how the **24/7 retrieval team** brings ECMO to your bedside.",
      cta: "See the referral pathway",
      href: "#referring",
      dark: true,
    },
  ];
  return (
    <section aria-label="Choose your pathway" className="relative z-10 -mt-6 pb-20">
      <Container className="grid gap-4 md:grid-cols-2">
        {cards.map((c) => (
          <a
            key={c.who}
            href={c.href}
            className={`group flex flex-col rounded-2xl p-7 transition-[box-shadow,background-color] duration-200 sm:p-8 ${
              c.dark
                ? "bg-blue text-white shadow-lift hover:bg-blue-deep"
                : "bg-surface shadow-lift ring-1 ring-line hover:ring-blue/30"
            }`}
          >
            <p className={`flex items-center gap-2 text-sm font-medium ${c.dark ? "text-white/75" : "text-muted"}`}>
              <c.icon className="size-4" strokeWidth={1.75} aria-hidden />
              {c.who}
            </p>
            <h2 className={`mt-3 text-title font-bold tracking-[-0.01em] ${c.dark ? "!text-white" : ""}`}>{c.title}</h2>
            <p className={`mt-2 max-w-md leading-relaxed ${c.dark ? "text-white/80 [&_strong]:!text-white" : "text-muted"}`}>
              {rich(c.body)}
            </p>
            <span
              className={`mt-6 inline-flex items-center gap-1.5 text-sm font-semibold ${c.dark ? "text-white" : "text-blue"}`}
            >
              {c.cta}
              <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" strokeWidth={2} aria-hidden />
            </span>
          </a>
        ))}
      </Container>
    </section>
  );
}

const services = [
  { icon: Wind, title: "Severe lung failure", body: "**VV-ECMO** for ARDS, severe pneumonia, flu or COVID, smoke injury and TB-related lung damage.", href: "#ecmo", layout: "a" as const, img: "/images/ecmo-circuit.webp", alt: "ECMO circuit with pressure monitors and blood-filled tubing during a training session", pos: "40% 50%" },
  { icon: HeartPulse, title: "Heart failure", body: "**VA-ECMO** for cardiogenic shock, massive heart attack, myocarditis and failure after surgery.", href: "#types", layout: "b" as const, img: "/images/heart-lung-machine.webp", alt: "Heart-lung machine beside an operating table", pos: "60% 60%" },
  { icon: Activity, title: "Multi-organ ICU care", body: "**Round-the-clock** care for organ failure, sepsis, ventilation, trauma and major surgery.", href: "#about", layout: "c" as const, img: "/images/icu-ventilator.webp", alt: "ICU ventilator screen showing breathing settings", pos: "50% 35%" },
  { icon: Ambulance, title: "ECMO retrieval", body: "A **24/7 team** that starts ECMO at your bedside and transfers by road or air.", href: "#referring", layout: "d" as const, img: "/images/ecmo-retrieval.webp", alt: "Transport team preparing a stretcher with portable life-support equipment", pos: "50% 40%" },
];

export function Services() {
  return (
    <section aria-labelledby="services-title" className="pb-24">
      <Container>
        <SectionHeading
          id="services-title"
          eyebrow="What he treats"
          title={
            <>
              Intensive care for the <Hl>sickest</Hl> patients in the hospital
            </>
          }
          aside="Critical Care Medicine runs the ICU. ECMO is its most advanced tool: it takes over the work of the lungs, and sometimes the heart, while they recover."
        />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <li key={s.title}>
              <a
                href={s.href}
                className="group flex h-full flex-col overflow-hidden rounded-2xl bg-surface shadow-card ring-1 ring-line transition-[box-shadow] duration-200 hover:shadow-lift"
              >
                <PhotoPatch
                  src={s.img}
                  alt={s.alt}
                  icon={s.icon}
                  layout={s.layout}
                  position={s.pos}
                  sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw"
                  className="h-44 rounded-none"
                />
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="flex items-start justify-between gap-3 text-lg font-bold tracking-[-0.01em]">
                    {s.title}
                    <ArrowUpRight
                      className="mt-1 size-[18px] shrink-0 text-muted transition-[color,transform] duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue"
                      strokeWidth={1.75}
                      aria-hidden
                    />
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{rich(s.body)}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex justify-center">
          <a
            href="#ecmo"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-surface px-5 text-sm font-semibold text-ink shadow-card ring-1 ring-line transition-colors duration-150 hover:ring-blue/30"
          >
            How ECMO works
            <ArrowRight className="size-4" aria-hidden />
          </a>
        </div>
      </Container>
    </section>
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-surface py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* award photo clipped into the patch shape */}
          <figure className="lg:col-span-5">
            <div className="relative">
              <div aria-hidden className="capsule absolute -left-6 -top-6 h-16 w-56 -rotate-[35deg]" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl rounded-tr-[7rem] bg-blue-wash">
                <Image
                  src="/images/et-health-award-2025.png"
                  alt="Dr. Sandeep Dewan receiving the Excellence in Critical Care & Advanced ECMO Support award at the ET Health Conclave 2025"
                  fill
                  sizes="(min-width: 1024px) 460px, 92vw"
                  className="scale-[1.45] object-cover object-[44%_62%]"
                />
              </div>
              <div aria-hidden className="capsule-soft absolute bottom-8 -right-6 h-14 w-48 -rotate-[35deg] shadow-[0_12px_30px_-14px_rgba(13,31,60,0.35)]" />
            </div>
            <figcaption className="mt-8 text-[13px] text-muted">
              ET Health Conclave 2025 — <strong className="font-semibold text-ink">Excellence in Critical Care &amp; Advanced ECMO Support</strong>
            </figcaption>
          </figure>

          <div className="lg:col-span-7">
            <SectionHeading
              id="about-title"
              eyebrow="About Dr. Dewan"
              title={
                <>
                  24 years in anaesthesia and <Hl>intensive care</Hl>
                </>
              }
            />
            <p className="mt-6 text-[17px] leading-relaxed text-body">
              {rich(
                "He leads the **Critical Care department** at Fortis Memorial Research Institute, Gurugram, and chairs the **ECMO Program** for Fortis Healthcare in Delhi NCR. Like many intensivists he trained first in anaesthesia: both fields deal with breathing, airways and keeping the body stable.",
              )}
            </p>
            <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl bg-line ring-1 ring-line sm:grid-cols-2">
              {credentials
                .filter((c) => ["Degrees", "Training", "Earlier hospitals", "Academic work"].includes(c.k))
                .map((c) => (
                  <div key={c.k} className="bg-surface p-5">
                    <dt className="text-sm font-medium text-muted">{c.k}</dt>
                    <dd className="mt-2 text-[15px] font-medium leading-relaxed text-ink">{c.v}</dd>
                  </div>
                ))}
              <div className="bg-surface p-5 sm:col-span-2">
                <dt className="text-sm font-semibold text-muted">Registration</dt>
                <dd className="mt-2 text-[15px] font-medium text-ink">
                  <Pending value={site.registrationNo} label="NMC / State Medical Council no." />
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* career path */}
        <ol className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {career.map((c, i) => {
            return (
              <li key={c.place} className="relative rounded-2xl bg-page p-6 ring-1 ring-line">
                <span className={`num text-3xl ${i === career.length - 1 ? "text-blue" : "text-ink/35"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-4 font-bold leading-snug text-ink">{c.place}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{c.role}</p>
              </li>
            );
          })}
        </ol>

        {/* recognition */}
        <div className="mt-24">
          <SectionHeading
            eyebrow="Recognition"
            title={
              <>
                Rare cases and <Hl>national</Hl> recognition
              </>
            }
          />
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {recognition.map((r, i) => (
              <li
                key={r.title}
                className={`flex gap-5 rounded-2xl p-6 ring-1 ring-line ${i === 0 ? "bg-blue-wash md:col-span-2" : "bg-surface"}`}
              >
                <span className="w-24 shrink-0 text-sm font-bold text-blue">{r.date}</span>
                <div>
                  <p className="font-bold text-ink">{r.title}</p>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{r.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
