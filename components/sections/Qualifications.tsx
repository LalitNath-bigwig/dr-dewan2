import Image from "next/image";
import { Container, Hl, SectionHeading } from "@/components/ui";
import { leadershipRole, memberships, qualifications } from "@/lib/content";

const capCorner = ["-right-8 -top-4", "-left-8 -top-4", "-right-8 -bottom-4", "-left-8 -bottom-4", "-right-8 -top-4"];

export function Qualifications() {
  return (
    <section id="qualifications" aria-labelledby="qualifications-title" className="bg-blue-wash py-24">
      <Container>
        <SectionHeading
          id="qualifications-title"
          eyebrow="Qualifications"
          title={
            <>
              Trained in anaesthesia, <Hl>certified</Hl> in critical care
            </>
          }
          aside="Degrees and diplomas in the order they were earned, then the roles and societies he holds today."
        />

        {/* certificates: each sits on a tinted patch with a capsule cutting one corner */}
        <ol className="-mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-5">
          {qualifications.map((q, i) => (
            <li key={q.short} className="w-[78%] shrink-0 snap-start sm:w-auto">
              <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-surface shadow-card ring-1 ring-line">
                <div className="relative overflow-hidden bg-blue-soft/60 px-5 pb-4 pt-5">
                  <div aria-hidden className={`capsule absolute ${capCorner[i]} h-10 w-32 -rotate-[35deg] opacity-90`} />
                  <div className="relative aspect-[4/3] overflow-hidden rounded-md shadow-[0_10px_24px_-14px_rgb(13_31_60/0.45)]">
                    <Image src={q.img} alt={`${q.short} certificate`} fill unoptimized className="object-cover" />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="num text-2xl leading-none text-blue">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 text-lg font-bold tracking-[-0.01em]">{q.short}</h3>
                  <p className="mt-1.5 text-[15px] leading-snug text-muted">{q.name}</p>
                  <p className="mt-auto pt-4 text-sm font-semibold text-blue-deep">{q.where}</p>
                </div>
              </article>
            </li>
          ))}
        </ol>

        {/* roles and memberships */}
        <div className="mt-16 grid gap-6 lg:grid-cols-12">
          <article className="relative overflow-hidden rounded-3xl bg-blue p-6 text-white shadow-lift sm:p-8 lg:col-span-5">
            <div aria-hidden className="capsule-soft absolute -right-10 -top-6 h-14 w-52 -rotate-[35deg] opacity-25" />
            <p className="relative text-sm font-semibold text-white/75">Institutional role</p>
            <p className="relative mt-2 text-[1.75rem] font-bold leading-tight tracking-[-0.02em]">
              Director, <Hl>ECMO Programme</Hl>
            </p>
            <p className="relative mt-2 text-[15px] text-white/85">{leadershipRole.where}</p>
            <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-2xl rounded-tr-[4rem]">
              <Image
                src={leadershipRole.img}
                alt="ECMO pump monitors and circuit tubing"
                fill
                sizes="(min-width: 1024px) 440px, 100vw"
                className="object-cover object-[40%_50%]"
              />
            </div>
          </article>

          <div className="lg:col-span-7">
            <h3 className="text-sm font-semibold text-ink">Memberships</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {memberships.map((m, i) => (
                <li
                  key={m.short}
                  className={`flex items-center gap-4 rounded-2xl bg-surface p-4 shadow-card ring-1 ring-line ${
                    i === 0 ? "sm:col-span-2" : ""
                  }`}
                >
                  <span className="relative size-12 shrink-0">
                    <Image src={m.logo} alt={`${m.short} logo`} fill unoptimized className="object-contain" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-blue">{m.role}</span>
                    <span className="mt-0.5 block text-[15px] font-semibold leading-snug text-ink">{m.name}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
