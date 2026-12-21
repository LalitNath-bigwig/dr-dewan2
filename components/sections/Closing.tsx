import {
  Activity,
  BookOpen,
  Calendar,
  ClipboardList,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Phone,
  PhoneCall,
  Plus,
  ShieldCheck,
  Siren,
  Users,
  Wallet,
} from "lucide-react";
import { Container, Hl, IconBadge, Pending, SectionHeading, Stack, rich } from "@/components/ui";
import {
  centreNeeds,
  faqs,
  familyExpect,
  publications,
  referralChecklist,
  retrievalSteps,
  site,
  weaning,
} from "@/lib/content";

export function Referring() {
  return (
    <section id="referring" aria-labelledby="ref-title" className="bg-ink py-24 text-white">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              tone="light"
              id="ref-title"
              eyebrow="For referring doctors"
              title={
                <>
                  Call <Hl>before</Hl> the patient is too unstable to move
                </>
              }
            />
            <p className="mt-6 leading-relaxed text-white/75">
              The 24/7 retrieval team run by Dr. Dewan&rsquo;s department brings ECMO to patients who are too sick to
              be transferred without it.
            </p>

            <div className="mt-8 rounded-2xl bg-surface p-6 text-ink">
              <p className="flex items-center gap-2 text-sm font-bold text-urgent">
                <Siren className="size-4" aria-hidden />
                ECMO referral line · 24 hours
              </p>
              {site.referralPhone ? (
                <a
                  href={`tel:${site.referralPhone.replace(/\s/g, "")}`}
                  className="mt-3 flex h-12 items-center justify-center gap-2 rounded-full bg-urgent px-5 text-lg font-bold text-white hover:bg-urgent-deep"
                >
                  <PhoneCall className="size-5" aria-hidden />
                  {site.referralPhone}
                </a>
              ) : (
                <p className="mt-3 flex h-12 items-center justify-center gap-2 rounded-full bg-urgent px-5 font-bold text-white">
                  <PhoneCall className="size-5" aria-hidden />
                  <Pending value={null} label="Referral number" />
                </p>
              )}
              <dl className="mt-4 grid gap-2 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="flex items-center gap-1.5 text-muted">
                    <MessageCircle className="size-4" aria-hidden /> WhatsApp (records)
                  </dt>
                  <dd className="text-right">
                    <Pending value={site.whatsapp} label="If offered" />
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">FMRI emergency desk</dt>
                  <dd className="text-right">
                    <Pending value={site.emergencyDesk} label="Number" />
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-5 rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
              <p className="flex items-center gap-2 font-bold">
                <ClipboardList className="size-[18px] text-white/70" aria-hidden />
                Have these ready when you call
              </p>
              <ol className="mt-3">
                {referralChecklist.map((c, i) => (
                  <li key={c} className="flex gap-3 border-t border-white/10 py-2.5 text-[15px] text-white/85 first:border-t-0">
                    <span className="num w-5 text-lg leading-none text-white/50">{i + 1}</span>
                    {c}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <h3 className="mb-6 text-title font-bold !text-white">
            The retrieval pathway, <Hl>step by step</Hl>
          </h3>
          <Stack top={112}>
            {retrievalSteps.map((s, i) => (
              <article
                key={s.title}
                className="relative flex min-h-[200px] flex-col justify-between overflow-hidden rounded-2xl bg-blue p-7 shadow-[0_-16px_40px_-20px_rgba(0,0,0,0.6)] sm:p-8"
              >
                <div aria-hidden className="capsule-soft absolute -right-10 -top-6 h-16 w-56 -rotate-[35deg] opacity-20" />
                <span className="num relative text-5xl text-white/60">{String(i + 1).padStart(2, "0")}</span>
                <div className="relative mt-6">
                  <p className="text-2xl font-bold text-white">{s.title}</p>
                  <p className="mt-2 max-w-md leading-relaxed text-white/80">{s.body}</p>
                </div>
              </article>
            ))}
          </Stack>
          <p className="mt-6 text-sm leading-relaxed text-white/60">
            Dr. Dewan wrote the chapter on transporting critically ill patients in Springer&rsquo;s{" "}
            <em>ICU Protocols</em> (Vol. 2, 2020).
          </p>

          <ul className="mt-14 grid gap-4 sm:grid-cols-3">
            {centreNeeds.map((c) => (
              <li key={c.title} className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
                <p className="font-bold text-white">{c.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{c.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

export function Research() {
  return (
    <section id="research" aria-labelledby="research-title" className="py-24">
      <Container>
        <SectionHeading
          id="research-title"
          eyebrow="Research & teaching"
          title={
            <>
              Publications, textbooks and <Hl>teaching</Hl>
            </>
          }
          aside="National and international publications, textbook contributions, and FECCS, the Fortis Escort Critical Care Series conference he organises."
        />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {publications.map((p) => (
            <li key={p.title} className="flex flex-col rounded-2xl bg-surface p-6 shadow-card ring-1 ring-line">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-muted">
                  <BookOpen className="size-4" strokeWidth={1.75} aria-hidden />
                  {p.kind}
                </span>
                <span className="text-sm font-bold tabular-nums text-muted">{p.year ?? ""}</span>
              </div>
              <p className="mt-4 font-bold leading-snug text-ink">{p.title}</p>
              <p className="mt-auto pt-3 text-sm text-muted">{p.where}</p>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm text-muted">Full list with PubMed / DOI links to be added from Dr. Dewan&rsquo;s publication record.</p>
      </Container>
    </section>
  );
}

const expectIcons = [Activity, Users, ShieldCheck, HeartHandshake];

export function Families() {
  return (
    <section id="families" aria-labelledby="fam-title" className="bg-surface py-24">
      <Container>
        <SectionHeading
          id="fam-title"
          eyebrow="Patient & family guide"
          title={
            <>
              What families can <Hl>expect</Hl>
            </>
          }
          aside="Most patients stay on ECMO for a few days to a few weeks, depending on how fast their organs heal."
        />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {familyExpect.map((f, i) => (
            <li key={f.title} className="rounded-2xl bg-page p-6 ring-1 ring-line">
              {(() => {
                const Icon = expectIcons[i];
                return <Icon className="size-5 text-blue" strokeWidth={1.75} aria-hidden />;
              })()}
              <p className="mt-4 text-lg font-bold text-ink">{f.title}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{f.body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="text-title font-bold">
              Coming off ECMO, and <Hl>recovery</Hl>
            </h3>
            <ol className="mt-6 space-y-3">
              {weaning.map((w, i) => (
                <li key={w} className="flex gap-4 rounded-2xl bg-page p-4">
                  <span className="num w-6 text-2xl leading-none text-blue">{i + 1}</span>
                  <p className="text-[15px] leading-relaxed text-body">{w}</p>
                </li>
              ))}
            </ol>
            <div className="mt-5 flex gap-4 rounded-2xl bg-blue p-6 text-white">
              <Wallet className="mt-0.5 size-5 shrink-0 text-white/80" aria-hidden />
              <div>
                <p className="font-bold">Cost and insurance</p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-white/85">
                  ECMO consumables are usually billed separately from standard packages. Ask the hospital&rsquo;s
                  insurance desk about <strong className="!text-white">cashless approval early</strong>.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h3 className="text-title font-bold">
              Common <Hl>questions</Hl>
            </h3>
            <div className="mt-6 space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="group rounded-2xl bg-page px-5 open:bg-blue-wash">
                  <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-6 py-4 font-bold text-ink">
                    {f.q}
                    <span className="faq-icon grid size-8 shrink-0 place-items-center rounded-full bg-surface text-blue transition-transform duration-200">
                      <Plus className="size-4" aria-hidden />
                    </span>
                  </summary>
                  <p className="pb-5 pr-10 text-[15px] leading-relaxed text-body">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function Contact() {
  const mapUrl = "https://www.google.com/maps/search/?api=1&query=Fortis+Memorial+Research+Institute+Gurugram";
  return (
    <section id="contact" aria-labelledby="contact-title" className="py-24">
      <Container>
        <div className="relative grid gap-8 overflow-hidden rounded-3xl bg-surface p-8 ring-1 ring-line sm:p-12 lg:grid-cols-12">
          <div aria-hidden className="capsule absolute -right-20 -top-12 h-24 w-96 -rotate-[35deg] opacity-90" />
          <div className="relative lg:col-span-7">
            <SectionHeading
              id="contact-title"
              eyebrow="Contact"
              title={
                <>
                  OPD consultation and <Hl>second opinions</Hl>
                </>
              }
            />
            <dl className="mt-10 grid gap-6 sm:grid-cols-2">
              {[
                { icon: Phone, k: "Appointments", v: <Pending value={site.opdPhone} label="OPD number" /> },
                { icon: Calendar, k: "OPD timings", v: <Pending value={site.opdTimings} label="Timings" /> },
              ].map((row) => (
                <div key={row.k} className="flex gap-4">
                  <IconBadge icon={row.icon} />
                  <div>
                    <dt className="text-sm text-muted">{row.k}</dt>
                    <dd className="mt-1 font-bold text-ink">{row.v}</dd>
                  </div>
                </div>
              ))}
              <div className="flex gap-4 sm:col-span-2">
                <IconBadge icon={MapPin} />
                <div>
                  <dt className="text-sm text-muted">Location</dt>
                  <dd className="mt-1 font-bold text-ink">
                    {site.address}{" "}
                    <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue underline underline-offset-4">
                      Open map
                    </a>
                  </dd>
                  <dd className="mt-2 text-sm text-muted">
                    Consultation fee: <Pending value={site.consultationFee} label="Fee (as of date)" />
                  </dd>
                </div>
              </div>
            </dl>
          </div>
          <div className="relative flex flex-col justify-end gap-5 rounded-2xl bg-urgent-wash p-7 lg:col-span-5">
            <p className="text-title font-bold text-ink">
              Is the patient unstable <Hl>right now</Hl>?
            </p>
            <p className="leading-relaxed text-body">
              {rich("Do not wait for an appointment. Go to the **nearest emergency department**. If the patient is in another hospital, ask the treating doctor to call the ECMO referral line.")}
            </p>
            <a
              href="#referring"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-urgent px-5 font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-urgent-deep active:scale-[0.97]"
            >
              <PhoneCall className="size-4" aria-hidden />
              Urgent ECMO referral
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-white/70">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xl font-bold text-white">{site.name}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed">
              {site.title}, {site.hospital}. {site.programmeRole}.
            </p>
            <p className="mt-5 text-sm">
              Registration: <Pending value={site.registrationNo} label="NMC / SMC no." />
            </p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 text-sm lg:col-span-7 lg:grid-cols-3">
            {[
              { h: "Sections", l: [["About", "#about"], ["ECMO", "#ecmo"], ["For Doctors", "#referring"], ["Research", "#research"], ["Families", "#families"], ["Contact", "#contact"]] },
              { h: "ECMO", l: [["How it works", "#ecmo"], ["Types of ECMO", "#types"], ["Retrieval pathway", "#referring"], ["FAQs", "#families"]] },
              { h: "Information", l: [["Medical disclaimer", "#disclaimer"]] },
            ].map((col) => (
              <div key={col.h}>
                <p className="font-bold text-white">{col.h}</p>
                <ul className="mt-4 space-y-2.5">
                  {col.l.map(([label, href]) => (
                    <li key={label}>
                      <a href={href} className="hover:text-white">
                        {label}
                      </a>
                    </li>
                  ))}
                  {col.h === "Information" ? <li className="opacity-70">Privacy policy (to be added)</li> : null}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div id="disclaimer" className="mt-14 border-t border-white/10 pt-8 text-[13px] leading-relaxed">
          <p className="max-w-4xl">
            <strong className="font-bold text-white">Medical disclaimer.</strong> This website gives general information
            about critical care and ECMO. It is not medical advice and does not replace assessment by the treating team.
            Outcomes differ from patient to patient. In an emergency, go to the nearest emergency department.
          </p>
          <p className="mt-4 max-w-4xl text-white/50">
            Illustrative photos via Wikimedia Commons, cropped: ECMO training, US Air Force / Robert Barnett (public
            domain); heart-lung machine, Eli-Rainey (public domain); ventilator, Blogotron (CC0); air transport,
            Walter Siegmund (<a className="underline underline-offset-2 hover:text-white" href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>);
            CPR manikin, ~aorta~ (<a className="underline underline-offset-2 hover:text-white" href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>).
            They do not show patients or staff of this service.
          </p>
          <div className="mt-6 flex flex-col justify-between gap-2 sm:flex-row">
            <p>
              Last medically reviewed: <Pending value={site.lastReviewed} label="Date" />
            </p>
            <p>© 2026 {site.name}</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
