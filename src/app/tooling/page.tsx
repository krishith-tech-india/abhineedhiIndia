import { MachineryCatalogue } from "@/components/MachineryCatalogue";
import { Breadcrumb, InquiryBand, Intro } from "@/components/Sections";
import { pageMetadata } from "@/components/pageMetadata";
import { machineryRows } from "@/data/machinery";

export const metadata = pageMetadata("Die Casting Tooling", "Explore Abhinitee India's tool room machinery by equipment type.", "/tooling/", "163");

export default function Tooling() {
  const machinery = machineryRows();
  return (
    <>
      <Breadcrumb current="Tooling" />
      <Intro title="Die casting tool room machinery" visual={{ id: "195", alt: "Vertical machining centre at Unit 1" }}>
        <p>Browse {machinery.length} brochure entries by machine type to compare make, measurements, capacity and quantity.</p>
      </Intro>
      <MachineryCatalogue machinery={machinery} />
      <InquiryBand />
    </>
  );
}
