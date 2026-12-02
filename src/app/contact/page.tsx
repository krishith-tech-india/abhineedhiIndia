import { Icon } from "@/components/Icon";
import { InquiryForm } from "@/components/InquiryForm";
import { Breadcrumb, Intro, SectionHeading } from "@/components/Sections";
import { pageMetadata } from "@/components/pageMetadata";
import { company, mapUrls, unitAddress, units } from "@/data/site";

export const metadata = pageMetadata("Contact", "Discuss a tooling project with Abhinitee India and find directions to both Chakan manufacturing units.", "/contact/");

const configuredEndpoint = process.env.NEXT_PUBLIC_INQUIRY_FORM_ENDPOINT?.trim() ?? "";
const endpoint = /^https:\/\/formspree\.io\/f\/[a-z0-9]+$/i.test(configuredEndpoint) ? configuredEndpoint : "";

export default function Contact() {
  return (
    <>
      <Breadcrumb current="Contact" />
      <Intro title="Discuss your project">
        <p>Get in touch about gravity, low-pressure or high-pressure die casting tooling.</p>
      </Intro>

      <section className="section section-compact container contact-grid" id="inquiry">
        <aside className="contact-channels" aria-label="Phone and email">
          <h2>Contact Abhinitee India</h2>
          <h3><Icon name="phone" /> Phone</h3>
          {company.phone.map((phone) => <a key={phone.href} href={phone.href}>{phone.label}</a>)}
          <h3><Icon name="mail" /> Email</h3>
          <a href={`mailto:${company.marketingEmail}`}>{company.marketingEmail}</a>
          <a href={`mailto:${company.alternateEmail}`}>{company.alternateEmail}</a>
        </aside>
        <InquiryForm endpoint={endpoint} email={company.marketingEmail} />
      </section>

      <section className="section section-tinted" id="locations">
        <div className="container">
          <SectionHeading title="Chakan facilities" />
          <div className="two-grid">
            {units.map((unit) => {
              const map = mapUrls(unit);
              return (
                <article className="map-card" key={unit.id} id={unit.id}>
                  <div>
                    <h3>{unit.name} · {unit.processes} die tooling</h3>
                    <address>{unitAddress(unit.plot)}</address>
                    {!unit.mapPin && <p className="map-note">Call us for directions to this unit.</p>}
                    <a className="text-link" href={map.linksTo} target="_blank" rel="noreferrer">{map.label} <Icon name="external" /></a>
                  </div>
                  <iframe
                    src={map.embed}
                    title={`${unit.mapPin ? "Plot" : "Area"} map for Abhinitee India ${unit.name}, ${unit.plot}`}
                    loading="lazy"
                    width={640}
                    height={300}
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
