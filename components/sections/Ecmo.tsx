import { AlertTriangle, Check, HeartPulse, Wind, Zap } from "lucide-react";
import { CircuitDiagram } from "@/components/CircuitDiagram";
import { Container, Hl, PhotoPatch, SectionHeading, Stack, rich } from "@/components/ui";
import { ecmoTypes, howItWorks, nameParts, outcomes, risks, situations } from "@/lib/content";

const typeVisuals = [
  { icon: Wind, img: "/images/ecmo-circuit.webp", alt: "ECMO pump monitors and circuit tubing", pos: "40% 50%" },
  { icon: HeartPulse, img: "/images/heart-lung-machine.webp", alt: "Heart-lung machine in an operating theatre", pos: "62% 60%" },
  { icon: Zap, img: "/images/cpr-manikin.webp", alt: "CPR training manikin", pos: "35% 50%" },
];

export function Ecmo() {
  return (
    <>
      <section id="ecmo" aria-labelledby="ecmo-title" className="py-24">
        <Container>
          <SectionHeading
            id="ecmo-title"
            eyebrow="ECMO explained"
            title={
              <>
                What ECMO is, and <Hl>how it works</Hl>
              </>
            }
            aside="A life-support machine that does the work of the lungs, and when needed the heart, from outside the body. It is used when even a ventilator and strong medicines are not enough."
          />

          <dl className="mt-12 grid gap-4 sm:grid-cols-3">
            {nameParts.map((p) => (
              <div key={p.term} className="rounded-2xl bg-surface p-6 ring-1 ring-line">
                <dt className="text-2xl font-bold text-ink">
                  <span className="num text-[1.5em]">{p.term[0]}</span>
                  {p.term.slice(1)}
                </dt>
                <dd className="mt-1 text-[15px] text-muted">{p.meaning}</dd>
              </div>
            ))}
          </dl>

          {/* diagram pinned, steps stack */}
          <div className="mt-16 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="lg:sticky lg:top-28">
                <CircuitDiagram />
              </div>
            </div>
            <div className="lg:col-span-6">
              <Stack top={112}>
                {howItWorks.map((s, i) => (
                  <article
                    key={s.title}
                    className="flex min-h-[168px] gap-5 rounded-2xl bg-surface p-6 shadow-stack ring-1 ring-line sm:p-7"
                  >
                    <span className="num w-12 shrink-0 text-4xl text-blue">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="text-title font-bold">{s.title}</h3>
                      <p className="mt-2 leading-relaxed text-muted">{s.body}</p>
                    </div>
                  </article>
                ))}
              </Stack>
            </div>
          </div>
        </Container>
      </section>

      {/* Types — stacked */}
      <section id="types" aria-labelledby="types-title" className="bg-surface py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionHeading
                id="types-title"
                eyebrow="Types of ECMO"
                title={
                  <>
                    Chosen by <Hl>what</Hl> needs support
                  </>
                }
              />
              <p className="mt-6 leading-relaxed text-muted">
                {rich("Doctors choose ECMO when **both** are true:")}
              </p>
              <ol className="mt-4 space-y-3">
                {[
                  "The heart or lungs are failing even with a ventilator and full treatment.",
                  "The illness can get better with time, or a transplant or other treatment is planned.",
                ].map((t, i) => (
                  <li key={t} className="flex gap-4 rounded-2xl bg-blue-wash p-4">
                    <span className="num text-2xl leading-none text-blue">{i + 1}</span>
                    <p className="text-[15px] leading-relaxed text-ink">{t}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="lg:col-span-7">
            <Stack top={120}>
              {ecmoTypes.map((t, i) => (
                <article
                  key={t.type}
                  className="grid gap-6 rounded-2xl bg-page p-6 shadow-stack ring-1 ring-line sm:grid-cols-[1fr_220px] sm:p-8"
                >
                  <div>
                    <p className="text-sm font-semibold text-blue">{t.full}</p>
                    <h3 className="mt-2 text-[1.75rem] font-bold leading-tight">
                      {t.type} <span className="text-muted">·</span> <Hl>{t.supports.toLowerCase()}</Hl>
                    </h3>
                    <dl className="mt-5 space-y-4 text-[15px] leading-relaxed">
                      <div>
                        <dt className="font-bold text-ink">How blood flows</dt>
                        <dd className="mt-0.5 text-muted">{t.route}</dd>
                      </div>
                      <div>
                        <dt className="font-bold text-ink">Used for</dt>
                        <dd className="mt-0.5 text-muted">{t.usedFor}</dd>
                      </div>
                    </dl>
                  </div>
                  <PhotoPatch
                    src={typeVisuals[i].img}
                    alt={typeVisuals[i].alt}
                    icon={typeVisuals[i].icon}
                    layout={(["a", "b", "c"] as const)[i]}
                    position={typeVisuals[i].pos}
                    sizes="(min-width: 640px) 220px, 100vw"
                    className="h-44 sm:h-full sm:min-h-56"
                  />
                </article>
              ))}
            </Stack>
          </div>
        </Container>
      </section>

      {/* Bridge band */}
      <section aria-label="Key point" className="py-20">
        <Container>
          <div className="relative overflow-hidden rounded-3xl bg-blue px-8 py-14 text-center sm:px-16">
            <div aria-hidden className="capsule-soft absolute -left-16 -top-6 h-20 w-72 -rotate-[35deg] opacity-20" />
            <div aria-hidden className="capsule-soft absolute -bottom-8 -right-10 h-24 w-80 -rotate-[35deg] opacity-15" />
            <p className="relative text-[2rem] font-bold leading-tight tracking-[-0.02em] text-white sm:text-heading">
              ECMO is not a cure. It is a <Hl>bridge</Hl>
            </p>
            <p className="relative mx-auto mt-4 max-w-xl leading-relaxed text-white/80">
              It supports the body while the heart and lungs heal, or until a transplant or other treatment is possible.
            </p>
          </div>
        </Container>
      </section>

      {/* When, outcomes, risks */}
      <section aria-labelledby="outcomes-title" className="pb-24">
        <Container>
          <SectionHeading
            id="outcomes-title"
            eyebrow="Outcomes and risks"
            title={
              <>
                Survival figures, <Hl>in context</Hl>
              </>
            }
            aside="ECMO is offered to patients who are already critically ill. Published survival figures are averages, not predictions for any one patient."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-12">
            <dl className="grid grid-cols-2 gap-4 lg:col-span-7">
              {outcomes.map((o, i) => (
                <div key={o.label} className={`rounded-2xl p-6 ${i === 3 ? "bg-blue text-white" : "bg-surface ring-1 ring-line"}`}>
                  <dt className={`text-sm font-medium ${i === 3 ? "text-white/80" : "text-muted"}`}>{o.label}</dt>
                  <dd className={`mt-3 text-4xl font-bold tabular-nums ${i === 3 ? "text-white" : "text-ink"}`}>{o.value}</dd>
                  <dd className={`mt-2 text-xs ${i === 3 ? "text-white/70" : "text-muted"}`}>{o.source}</dd>
                </div>
              ))}
            </dl>
            <div className="rounded-2xl bg-surface p-7 ring-1 ring-line lg:col-span-5">
              <h3 className="flex items-center gap-2.5 text-lg font-bold">
                <AlertTriangle className="size-5 text-blue" strokeWidth={1.75} aria-hidden />
                Possible risks
              </h3>
              <p className="mt-2 text-[15px] text-muted">{rich("Powerful but not risk-free, which is why an **experienced team** matters.")}</p>
              <ul className="mt-5 space-y-3">
                {risks.map((r) => (
                  <li key={r} className="flex gap-3 text-[15px] leading-snug text-body">
                    <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-blue" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-5 rounded-2xl bg-surface p-7 ring-1 ring-line">
            <h3 className="text-lg font-bold">Common situations where ECMO is considered</h3>
            <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
              {situations.map((s) => (
                <li key={s} className="flex gap-2.5 text-[15px] leading-snug text-body">
                  <Check className="mt-0.5 size-4 shrink-0 text-blue" strokeWidth={2} aria-hidden />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
    </>
  );
}
