import { Icon, type IconName } from "@/components/Icon";
import { Leadership } from "@/components/Leadership";
import { Media } from "@/components/Media";
import { InquiryBand, Metrics, ProcessCards, SectionHeading } from "@/components/Sections";
import { pageMetadata } from "@/components/pageMetadata";
import companyData from "@/data/company.json";
import components from "@/data/components.json";
import { machineryRows } from "@/data/machinery";
import { applicationsPath, company, inquiryLink, machineryPath, units } from "@/data/site";

export const metadata = pageMetadata(
  "Die Casting Tooling",
  "Abhinitee India designs and manufactures HPDC, LPDC and GDC dies. Explore our tooling portfolio and two Chakan facilities.",
  "/",
);

export default function Home() {
  const resources = [
    { href: "/components/", icon: "cube", title: "Component gallery", detail: `${components.length} castings and CAD views` },
    { href: machineryPath, icon: "factory", title: "Tool room machinery", detail: `${machineryRows().length} machinery entries` },
    { href: "/company/#quality", icon: "award", title: "Certifications and awards", detail: "ISO 9001:2015 · ZED Gold and Silver" },
    { href: "/brochure/", icon: "book", title: "Company brochure", detail: "Read online or download" },
  ] as const satisfies readonly { href: string; icon: IconName; title: string; detail: string }[];

  return (
    <>
      <div className="home-opening">
        <section className="container home-hero">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">Since {company.since}</p>
            <h1 className="hero-slogan">Innovative design <span>built by precision</span></h1>
            <p className="hero-specialty">Die casting tooling from design to trial</p>
            <p className="hero-description">Two manufacturing units for high-pressure, low-pressure and gravity die casting dies.</p>
            <div className="actions">
              <a className="button button-primary" href={inquiryLink()}><Icon name="message" /> Discuss your project</a>
              <a className="button button-outline" href="/capabilities/">View capabilities <Icon name="arrow" /></a>
            </div>
          </div>
          <figure className="hero-visual">
            <div className="hero-stage">
              <Media id="205" alt="Precision die assembly viewed from above" priority sizes="(max-width: 760px) 92vw, 50vw" />
            </div>
            <figcaption><Icon name="cube" /> Precision die assembly</figcaption>
          </figure>
        </section>
      </div>

      <Metrics />

      <section className="section container" id="tooling">
        <SectionHeading title="Tooling by casting process" link={applicationsPath} label="See casting applications" />
        <ProcessCards />
      </section>

      <Leadership />

      <section className="section section-tinted">
        <div className="container">
          <SectionHeading title="Two manufacturing facilities" link="/capabilities/" label="Explore capabilities">
            <p>Design, machining and trial facilities for gravity, low-pressure and high-pressure dies.</p>
          </SectionHeading>
          <div className="two-grid">
            {units.map((unit) => (
              <a href={`/capabilities/#${unit.id}`} className="facility-card" key={unit.id}>
                <Media id={unit.photo} alt={`${unit.name} manufacturing floor`} />
                <div className="facility-card-copy">
                  <div>
                    <p className="eyebrow">{unit.name}</p>
                    <h3>{unit.processes} dies</h3>
                    <p>{unit.id === "unit-1" ? "CMM inspection, assembly and die trials" : "3D scanning, die spotting and trials"}</p>
                  </div>
                  <span className="card-arrow"><Icon name="arrow" /></span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section container">
        <SectionHeading title="Project highlights" link="/capabilities/#project-highlights" label="See both projects" />
        <div className="two-grid">
          <a className="project-card" href="/capabilities/#ather-450">
            <Media id="003" alt="Ather 450 chassis on display" />
            <div className="project-card-copy">
              <div><h3>Ather 450 chassis tooling</h3><p>Chassis part dies from design and simulation through T0–T1 trials.</p></div>
              <span className="card-arrow"><Icon name="arrow" /></span>
            </div>
          </a>
          <a className="project-card" href="/capabilities/#two-cavity-crankcase">
            <Media id="001" alt="Manufacturing team with both halves of the crankcase die" />
            <div className="project-card-copy">
              <div><h3>Two-cavity crankcase die</h3><p>Project tooling for a 1,600 T machine.</p></div>
              <span className="card-arrow"><Icon name="arrow" /></span>
            </div>
          </a>
        </div>
      </section>

      <section className="section section-tinted">
        <div className="container">
          <SectionHeading title="Selected clients" link="/clients/" label="View clients and end customers" />
          <ul className="logo-grid">
            {companyData.clients.slice(0, 6).map(({ asset, name }) => (
              <li key={asset}><Media id={asset} alt={name} /></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-tinted">
        <div className="container">
          <SectionHeading title="Technical resources" />
          <ul className="resource-grid">
            {resources.map(({ href, icon, title, detail }) => (
              <li key={href}>
                <a href={href}>
                  <span className="icon-tile"><Icon name={icon} /></span>
                  <div><strong>{title}</strong><span>{detail}</span></div>
                  <Icon name="arrow" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <InquiryBand />
    </>
  );
}
