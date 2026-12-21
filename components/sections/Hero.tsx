import Image from "next/image";
import { ArrowRight, Ambulance, Award, CalendarClock, ShieldAlert } from "lucide-react";
import { Container, Eyebrow, Hl } from "@/components/ui";

export function EmergencyNotice() {
  return (
    <div className="bg-ink text-white/85">
      <Container className="flex flex-col gap-1 py-2.5 text-[13px] sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2">
          <ShieldAlert className="size-4 shrink-0 text-white/60" aria-hidden />
          If a patient is critically unstable, go to the nearest emergency department now.
        </p>
        <a href="#referring" className="font-semibold text-white underline-offset-4 hover:underline">
          Doctors: 24/7 ECMO retrieval →
        </a>
      </Container>
    </div>
  );
}

const stats = [
  { icon: CalendarClock, value: "24 yrs", label: "In critical care" },
  { icon: Ambulance, value: "24/7", label: "ECMO retrieval" },
  { icon: Award, value: "2025", label: "ET Health award" },
];

/** Portrait clipped into a circle, cut across by diagonal capsules. */
function PortraitComposition() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[540px]">
      {/* back capsules */}
      <div aria-hidden className="capsule absolute -right-[6%] top-[12%] h-[20%] w-[66%] -rotate-[40deg] opacity-95" />
      <div aria-hidden className="absolute left-[2%] top-[6%] h-[11%] w-[34%] -rotate-[40deg] rounded-full border-2 border-blue/25" />
      <span aria-hidden className="absolute left-[14%] top-[30%] size-3 rounded-full bg-blue/30" />
      <span aria-hidden className="absolute right-[10%] top-[4%] size-4 rounded-full bg-sky/50" />

      {/* disc */}
      <div
        aria-hidden
        className="absolute inset-x-[8%] bottom-0 aspect-square rounded-full bg-gradient-to-b from-blue-soft to-white ring-1 ring-blue/10"
      />

      {/* portrait: square top lets the head rise above the disc, round bottom follows it */}
      <div className="absolute inset-x-[8%] bottom-0 top-0 overflow-hidden rounded-b-full">
        <Image
          src="/images/dr-sandeep-dewan-cutout.png"
          alt="Dr. Sandeep Dewan in a white coat at Fortis Memorial Research Institute"
          fill
          priority
          sizes="(min-width: 1024px) 460px, 84vw"
          className="object-cover object-[50%_30%]"
        />
      </div>

      {/* front capsules cut across the coat */}
      <div aria-hidden className="capsule absolute -right-[2%] bottom-[10%] h-[15%] w-[44%] -rotate-[40deg] shadow-[0_18px_40px_-16px_rgba(23,103,214,0.6)]" />
      <div aria-hidden className="capsule-soft absolute -left-[3%] bottom-[16%] h-[10%] w-[30%] -rotate-[40deg] shadow-[0_12px_30px_-14px_rgba(13,31,60,0.35)]" />
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-gradient-to-b from-blue-wash to-page">
      <Container className="grid items-center gap-10 pb-16 pt-10 lg:grid-cols-12 lg:pb-20 lg:pt-14">
        <div className="enter lg:col-span-6">
          <Eyebrow>Dr. Sandeep Dewan · Critical Care &amp; ECMO</Eyebrow>

          <h1 className="mt-6 text-[2.5rem] font-bold leading-[1.08] tracking-[-0.025em] sm:text-display">
            Critical care that gives the heart and lungs <Hl>time to heal</Hl>
          </h1>

          <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-body">
            <strong>Senior Director &amp; Head of Critical Care</strong> at Fortis Memorial Research Institute,
            Gurugram, and <strong>Chairman of the ECMO Program</strong>, Fortis Healthcare (Delhi NCR).
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#referring"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-blue px-6 text-[15px] font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-blue-deep active:scale-[0.97]"
            >
              Refer a patient
              <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden />
            </a>
            <a
              href="#contact"
              className="inline-flex h-12 items-center justify-center rounded-full border border-line bg-surface px-6 text-[15px] font-semibold text-ink transition-[border-color,transform] duration-150 hover:border-blue/40 active:scale-[0.97]"
            >
              Book a consultation
            </a>
          </div>

          <dl className="mt-10 grid max-w-lg grid-cols-3 divide-x divide-line">
            {stats.map((s) => (
              <div key={s.label} className="flex items-start gap-2.5 px-3 first:pl-0 sm:px-5">
                <s.icon className="mt-1 size-5 shrink-0 text-blue" strokeWidth={1.75} aria-hidden />
                <div>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-xl font-bold leading-none text-ink">{s.value}</dd>
                  <dd className="mt-1.5 text-xs font-medium text-muted">{s.label}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>

        <div className="enter enter-2 lg:col-span-6">
          <PortraitComposition />
        </div>
      </Container>
    </section>
  );
}
