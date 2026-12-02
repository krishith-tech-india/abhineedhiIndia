import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { Media } from "@/components/Media";
import { Breadcrumb, InquiryBand, Intro, SectionHeading } from "@/components/Sections";
import { pageMetadata } from "@/components/pageMetadata";
import { inquiryLink, isProcess, processOrder, processes, productPath, productsPath, projectsFor, type Process } from "@/data/site";

type Route = { params: Promise<{ process: string }> };
type Project = ReturnType<typeof projectsFor>[number];

function projectReference(project: Project) {
  return project.dimensions ? `${project.name} (${project.dimensions})` : project.name;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return processOrder.map((process) => ({ process }));
}

export async function generateMetadata({ params }: Route) {
  const { process } = await params;
  if (!isProcess(process)) notFound();
  const info = processes[process];
  return pageMetadata(`${info.name} Dies`, info.description, productPath(process), info.photo);
}

function ProjectPhoto({ project, photo }: { project: Project; photo: Project["photos"][number] }) {
  return (
    <figure className={`product-view ${photo.label === "Die" ? "product-view-die" : ""}`}>
      <Media id={photo.asset} alt={`${project.name} · ${photo.label}`} sizes="(max-width: 640px) 90vw, 42vw" />
      <figcaption>{photo.label}</figcaption>
    </figure>
  );
}

function ProductCard({ project, process, heading: Heading }: { project: Project; process: Process; heading: "h2" | "h3" }) {
  return (
    <article className="product-card" id={project.slug}>
      <div className="product-card-copy">
        <Heading>{project.name}</Heading>
        <dl className="spec-line">
          <div><dt>Dimensions</dt><dd>{project.dimensions ?? "Not listed"}</dd></div>
          <div><dt>Mass</dt><dd>{project.mass ?? "Not listed"}</dd></div>
        </dl>
      </div>
      {project.photos.length > 0 && (
        <div className={`product-visuals${project.photos.length === 2 ? " product-visuals-paired" : ""}`}>
          {project.photos.map((photo) => <ProjectPhoto key={photo.asset} project={project} photo={photo} />)}
        </div>
      )}
      <div className="product-card-action">
        <a className="text-link" href={inquiryLink(process, projectReference(project))} aria-label={`Inquire about ${projectReference(project)}`}>
          Inquire about this tooling <Icon name="arrow" />
        </a>
      </div>
    </article>
  );
}

export default async function ProcessPage({ params }: Route) {
  const { process } = await params;
  if (!isProcess(process)) notFound();
  const info = processes[process];
  const projects = projectsFor(process);
  const photoProjects = projects.filter(({ photos }) => photos.length > 0);
  const specificationProjects = projects.filter(({ photos }) => photos.length === 0);
  return (
    <>
      <Breadcrumb current={info.acronym} parent={{ label: "Products", href: productsPath }} />
      <Intro
        eyebrow={`${info.acronym} · ${info.unit}`}
        title={`${info.name} Dies`}
        visual={{ id: info.photo, alt: info.alt }}
        action={<a className="button button-primary" href={inquiryLink(process)}><Icon name="message" /> Discuss {info.acronym} tooling</a>}
      >
        <p>{info.description}</p>
      </Intro>

      <section className="section section-compact container" id="project-list" aria-label={`${info.acronym} products`}>
        <div className="product-gallery-grid" id="featured-tooling">
          {photoProjects.map((project) => <ProductCard key={project.slug} project={project} process={process} heading="h2" />)}
        </div>
      </section>
      {specificationProjects.length > 0 && (
        <section className="section section-tinted" id="additional-specifications">
          <div className="container">
            <SectionHeading title={`Additional ${info.acronym} specifications`} />
            <div className="product-gallery-grid product-specification-grid">
              {specificationProjects.map((project) => <ProductCard key={project.slug} project={project} process={process} heading="h3" />)}
            </div>
          </div>
        </section>
      )}
      <InquiryBand process={process} />
    </>
  );
}
