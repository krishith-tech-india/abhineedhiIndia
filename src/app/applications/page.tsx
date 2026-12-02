import { Icon } from "@/components/Icon";
import { Media } from "@/components/Media";
import { Breadcrumb, InquiryBand, Intro } from "@/components/Sections";
import { pageMetadata } from "@/components/pageMetadata";
import { applicationsPath, mediaFor, processOrder, processes, productPath, type Process } from "@/data/site";

export const metadata = pageMetadata(
  "Casting Applications",
  "Explore two- and four-wheeler applications for high-pressure, low-pressure and gravity die casting.",
  applicationsPath,
);

const applications: {
  id: string;
  name: string;
  diagram: string;
  alt: string;
  groups: Record<Process, string[]>;
}[] = [
  {
    id: "four-wheelers",
    name: "Four-wheelers",
    diagram: "applications-four-wheelers",
    alt: "Cutaway car with arrows connecting each casting to its location on the vehicle",
    groups: {
      hpdc: ["EPS gear box", "Gear box housing", "Drive end", "Rocker cover", "Cam carrier", "Throttle body", "Battery housing", "Flywheel housing", "Oil sump"],
      lpdc: ["Transmission housing", "Knuckle", "Alloy wheel", "Cylinder head", "Cylinder block"],
      gdc: ["Compressor housing", "Intake manifold"],
    },
  },
  {
    id: "two-wheelers",
    name: "Two-wheelers",
    diagram: "applications-two-wheelers",
    alt: "Cutaway motorcycle with arrows connecting each casting to its location on the vehicle",
    groups: {
      hpdc: ["Pillion handle", "Throttle body", "Cylinder head cover", "Cylinder block", "Clutch cover", "Crankcase LH", "Crankcase RH", "Cover magneto"],
      lpdc: ["Alloy wheel", "Bridge fork top", "Cylinder head", "Pipe inlet"],
      gdc: ["Swing arm", "Case bottom LH and RH"],
    },
  },
];

export default function Applications() {
  return (
    <>
      <Breadcrumb current="Applications" />
      <Intro title="Casting applications">
        <p>Follow the color-coded arrows from each vehicle to the castings used in it.</p>
      </Intro>
      <div className="section section-compact application-section">
        <div className="container application-stack">
          {applications.map(({ id, name, diagram, alt, groups }) => (
            <section className="application-card" id={id} aria-labelledby={`${id}-heading`} key={id}>
              <header className="application-heading">
                <h2 id={`${id}-heading`}>{name}</h2>
                <a className="text-link application-enlarge" href={mediaFor(diagram).src} target="_blank" rel="noreferrer">
                  View full-size diagram <Icon name="external" />
                  <span className="visually-hidden"> for {name.toLowerCase()} (opens in a new tab)</span>
                </a>
              </header>
              <div className="application-layout">
                <Media id={diagram} alt={alt} className="application-diagram" priority={id === "four-wheelers"}
                  sizes="(max-width: 925px) 92vw, (max-width: 1368px) 69vw, 940px" />
                <div className="application-groups">
                  {processOrder.map((process) => (
                    <div className="application-group" key={process}>
                      <h3>
                        <a className={`application-process application-process-${process}`} href={productPath(process)}
                          aria-label={`${processes[process].acronym} products`}>
                          {processes[process].acronym}
                        </a>
                      </h3>
                      <p>{groups[process].join(" · ")}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>
      <InquiryBand />
    </>
  );
}
