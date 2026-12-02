import { Icon } from "@/components/Icon";
import { Leadership } from "@/components/Leadership";
import { Media } from "@/components/Media";
import { Breadcrumb, InquiryBand, Intro, Metrics, SectionHeading } from "@/components/Sections";
import { pageMetadata } from "@/components/pageMetadata";
import { company, mediaFor } from "@/data/site";

export const metadata = pageMetadata("Company", "Meet the Abhinitee India leadership team and explore its mission, values, certifications, awards and CSR activities.", "/company/", "218");

const certificates = [
  ["004", "ISO 9001:2015"], ["005", "MSME Sustainable ZED Gold"], ["006", "MSME Sustainable ZED Silver"],
];
const awards = [
  ["206", "Godrej Best Supplier Award"], ["207", "Godrej silver plaque"],
  ["208", "Godrej framed recognition"], ["209", "Godrej Partners’ Meet 2017 participation"],
];
const activities = [
  ["101", "Tree planting"], ["103", "Classroom session"], ["102", "Food distribution"], ["104", "Health camp"],
];

export default function Company() {
  return (
    <>
      <Breadcrumb current="Company" />
      <Intro title="About Abhinitee India" action={<a className="text-link" href="#leadership">Meet our leadership team <Icon name="arrow" /></a>}>
        <p>We design and manufacture gravity, low-pressure and high-pressure die casting dies in Chakan, Pune.</p>
      </Intro>
      <Metrics />

      <section className="section section-compact container">
        <div className="feature-split company-story">
          <Media id="218" alt="Abhinitee India team outside the manufacturing facility" />
          <div>
            <h2>{company.experience}</h2>
            <p>We work with clients to deliver tooling that meets their needs, with a focus on quality, consistency and customer satisfaction.</p>
          </div>
        </div>
        <div className="three-grid values-grid">
          <article><h3>Mission</h3><p>Help and inspire clients through a commitment to quality and consistency.</p></article>
          <article><h3>Vision</h3><p>Become an indigenous company with a global presence in dies and moulds.</p></article>
          <article><h3>Values</h3><p>Creativity, growth and service.</p></article>
        </div>
      </section>

      <Leadership />

      <section className="section section-tinted" id="quality">
        <div className="container">
          <SectionHeading title="Certifications and recognition">
            <p>Certificates and awards shown in the Abhinitee India brochure.</p>
          </SectionHeading>
          <div className="three-grid">
            {certificates.map(([id, name]) => (
              <figure className="certificate-card" key={id}>
                <a href={mediaFor(id).src} aria-label={`Open ${name} certificate image`}><Media id={id} alt={`${name} certificate`} /></a>
                <figcaption>{name}</figcaption>
              </figure>
            ))}
          </div>
          <div className="stage-grid awards-grid">
            {awards.map(([id, name]) => (
              <figure className="stage-card" key={id}>
                <Media id={id} alt={name} />
                <figcaption>{name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section container" id="tooling-growth">
        <div className="feature-split">
          <div>
            <h2>Tooling growth</h2>
            <p>The brochure charts the growth of GDC, LPDC and HPDC die quantities from 2016 to 2026.</p>
          </div>
          <Media id="219" alt="Brochure chart showing an upward trend in die quantities by process from 2016 to 2026" />
        </div>
      </section>

      <section className="section section-tinted" id="csr">
        <div className="container">
          <SectionHeading title="Community activities" />
          <div className="stage-grid">
            {activities.map(([id, name]) => (
              <figure className="stage-card" key={id}>
                <Media id={id} alt={name} />
                <figcaption>{name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <InquiryBand />
    </>
  );
}
