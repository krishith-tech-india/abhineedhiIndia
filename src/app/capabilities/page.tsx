import { Icon } from "@/components/Icon";
import { Media } from "@/components/Media";
import { Breadcrumb, Intro, InquiryBand, SectionHeading } from "@/components/Sections";
import { pageMetadata } from "@/components/pageMetadata";
import { inquiryLink, units } from "@/data/site";

export const metadata = pageMetadata("Manufacturing Capabilities", "Explore tooling, inspection and die trial capabilities at both Chakan units, along with engineering software and tooling project highlights.", "/capabilities/", "202");

const facilityStages = [
  [["191", "Design"], ["194", "Simulation"], ["195", "VMC"], ["196", "Wire cutting"], ["193", "EDM"], ["190", "CMM"], ["192", "Die trial facilities"], ["189", "Assembly"]],
  [["198", "Design"], ["201", "Simulation"], ["203", "VMC"], ["204", "Wire cutting"], ["200", "EDM"], ["197", "3D scanning"], ["202", "Spotting"], ["199", "Die trial facilities"]],
];

const software = [
  ["210", "Unigraphics NX (UG)"], ["211", "Creo"], ["212", "ArcoCAD"], ["213", "WORKNC by Hexagon"],
  ["214", "PolyWorks"], ["215", "Autodesk"], ["216", "Delcam"], ["217", "Tally ERP.9"],
];

const atherParts = [
  "Rear frame rear", "Rear frame bottom", "Rear frame left and right", "Rear frame front",
  "Mid-shock swing arm", "Swing arm left and right", "Side channel left and right",
];

export default function Capabilities() {
  return (
    <>
      <Breadcrumb current="Capabilities" />
      <Intro title="Manufacturing capabilities" action={<a className="text-link" href="#project-highlights">View project highlights <Icon name="arrow" /></a>}>
        <p>Unit 1 builds gravity and low-pressure casting dies. Unit 2 builds high-pressure casting dies. Both Chakan facilities support design, machining and die trials.</p>
      </Intro>

      {units.map((unit, index) => (
        <section className={`section ${index === 1 ? "section-tinted" : ""}`} key={unit.id} id={unit.id}>
          <div className="container">
            <SectionHeading title={`${unit.name} · ${unit.processes} Dies`} link={`/contact/#${unit.id}`} label="Location and directions" />
            <div className="stage-grid">
              {facilityStages[index].map(([id, label]) => (
                <figure className="stage-card" key={id}>
                  <Media id={id} alt={`${unit.name} ${label.toLowerCase()}`} />
                  <figcaption>{label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="section section-tinted" id="software">
        <div className="container">
          <SectionHeading title="Software" />
          <ul className="logo-grid software-grid">
            {software.map(([id, name]) => <li key={id}><Media id={id} alt="" /><span>{name}</span></li>)}
          </ul>
        </div>
      </section>

      <section className="section container project-highlights" id="project-highlights">
        <SectionHeading title="Tooling project highlights">
          <p>Chassis tooling for the Ather 450 and a two-cavity crankcase die for a 1,600 T machine.</p>
        </SectionHeading>

        <article className="story-grid" id="ather-450" aria-labelledby="ather-450-title">
          <div className="story-photos">
            <Media id="003" alt="Side view of an Ather 450 chassis on display" />
            <Media id="002" alt="Close view of the Ather 450 rear frame and chassis" />
          </div>
          <div className="story-notes">
            <h3 id="ather-450-title">Ather 450 chassis tooling</h3>
            <p>Full chassis part dies. The project covered design, simulation, manufacturing and T0–T1 trials.</p>
            <h4>Chassis parts</h4>
            <ul>{atherParts.map((part) => <li key={part}>{part}</li>)}</ul>
            <a className="text-link" href={inquiryLink(undefined, "Ather 450 chassis tooling")}>Discuss a similar project <Icon name="arrow" /></a>
          </div>
        </article>

        <article className="feature-split" id="two-cavity-crankcase" aria-labelledby="two-cavity-crankcase-title">
          <Media id="001" alt="Abhinitee India team with both halves of the two-cavity crankcase die" />
          <div>
            <h3 id="two-cavity-crankcase-title">Two-cavity crankcase die</h3>
            <p>The tooling project used a two-cavity die layout for a 1,600 T machine.</p>
            <a className="button button-primary" href={inquiryLink("hpdc", "Two-cavity crankcase die")}><Icon name="message" /> Discuss crankcase tooling</a>
          </div>
        </article>
      </section>
      <InquiryBand />
    </>
  );
}
