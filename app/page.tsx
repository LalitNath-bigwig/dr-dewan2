import { Header } from "@/components/Header";
import { Contact, Families, Footer, Referring, Research } from "@/components/sections/Closing";
import { Ecmo } from "@/components/sections/Ecmo";
import { EmergencyNotice, Hero } from "@/components/sections/Hero";
import { About, Pathways, Services } from "@/components/sections/Services";
import { Qualifications } from "@/components/sections/Qualifications";
import { site } from "@/lib/content";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Physician",
  name: site.name,
  medicalSpecialty: ["CriticalCare", "Anesthesia"],
  jobTitle: `${site.title}; ${site.programmeRole}`,
  hospitalAffiliation: {
    "@type": "Hospital",
    name: "Fortis Memorial Research Institute",
    address: { "@type": "PostalAddress", addressLocality: "Gurugram", addressRegion: "Haryana", addressCountry: "IN" },
  },
  award: "Excellence in Critical Care & Advanced ECMO Support, ET Health Conclave 2025",
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <EmergencyNotice />
      <Header />
      <main id="main" className="overflow-x-clip">
        <Hero />
        <Pathways />
        <Services />
        <About />
        <Qualifications />
        <Ecmo />
        <Referring />
        <Research />
        <Families />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
