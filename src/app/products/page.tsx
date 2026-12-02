import { Breadcrumb, InquiryBand, Intro, ProcessCards } from "@/components/Sections";
import { pageMetadata } from "@/components/pageMetadata";
import { productsPath } from "@/data/site";

const description = "Explore die casting products and specifications for high-pressure, low-pressure and gravity casting.";

export const metadata = pageMetadata("Products", description, productsPath);

export default function Products() {
  return (
    <>
      <Breadcrumb current="Products" />
      <Intro title="Die casting products"><p>{description}</p></Intro>
      <section className="section section-compact container" aria-label="Products by casting process">
        <ProcessCards />
      </section>
      <InquiryBand />
    </>
  );
}
