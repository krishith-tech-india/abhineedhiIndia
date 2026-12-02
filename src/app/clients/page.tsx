import { Media } from "@/components/Media";
import { Breadcrumb, InquiryBand, Intro, SectionHeading } from "@/components/Sections";
import { pageMetadata } from "@/components/pageMetadata";
import company from "@/data/company.json";

export const metadata = pageMetadata("Clients and End Customers", "The clients and end customers listed in the Abhinitee India brochure.", "/clients/");

function Logos({ entries }: { entries: typeof company.clients }) {
  return (
    <ul className="logo-grid named-logos">
      {entries.map(({ name, asset }) => (
        <li key={asset}><Media id={asset} alt="" /><span>{name}</span></li>
      ))}
    </ul>
  );
}

export default function Clients() {
  return (
    <>
      <Breadcrumb current="Clients and End Customers" />
      <Intro title="Clients and end customers">
        <p>Companies listed in the Abhinitee India brochure.</p>
      </Intro>
      <section className="section section-compact container" id="clients">
        <SectionHeading title="Direct customers" />
        <Logos entries={company.clients} />
      </section>
      <section className="section section-tinted" id="end-customers">
        <div className="container">
          <SectionHeading title="End customers" />
          <Logos entries={company.customers} />
        </div>
      </section>
      <InquiryBand />
    </>
  );
}
