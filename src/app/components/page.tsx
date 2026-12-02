import { ComponentGallery } from "@/components/ComponentGallery";
import { Breadcrumb, InquiryBand, Intro } from "@/components/Sections";
import { pageMetadata } from "@/components/pageMetadata";
import gallery from "@/data/components.json";
import { isProcess, mediaFor, productPath, projectsFor } from "@/data/site";

export const metadata = pageMetadata("Component Gallery", "View 24 examples of cast components across HPDC, LPDC and GDC.", "/components/", "164");

export default function ComponentsPage() {
  const entries = gallery.map(({ tooling, ...item }) => {
    if (!isProcess(item.process)) throw new Error(`Invalid gallery process ${item.process}`);
    const linkedProject = tooling ? projectsFor(item.process).find((project) => project.slug === tooling) : undefined;
    const dimensionSuffix = linkedProject?.dimensions ? ` (${linkedProject.dimensions})` : "";
    return {
      ...item, process: item.process, photo: mediaFor(item.asset),
      toolingHref: tooling ? `${productPath(item.process)}#${tooling}` : null,
      title: dimensionSuffix && item.name.endsWith(dimensionSuffix) ? item.name.slice(0, -dimensionSuffix.length) : item.name,
      dimensions: linkedProject?.dimensions, mass: linkedProject?.mass,
    };
  });
  return (
    <>
      <Breadcrumb current="Component Gallery" />
      <Intro title="Component gallery"><p>{entries.length} castings and CAD views from HPDC, LPDC and GDC tooling projects.</p></Intro>
      <section className="section section-compact container" aria-label="Cast components"><ComponentGallery entries={entries} /></section>
      <InquiryBand />
    </>
  );
}
