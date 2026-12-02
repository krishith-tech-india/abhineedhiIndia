import type { ReactNode } from "react";
import { Icon } from "./Icon";
import { Media } from "./Media";
import { inquiryLink, metrics, processOrder, processes, productPath, projectsFor, type Process } from "@/data/site";

export function Intro({
  eyebrow, title, children, action, visual,
}: { eyebrow?: string; title: string; children?: ReactNode; action?: ReactNode; visual?: { id: string; alt: string } }) {
  return (
    <section className="page-intro">
      <div className={`container intro-grid${visual ? " intro-grid-with-visual" : ""}`}>
        <div className="intro-content">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1>{title}</h1>
          {children && <div className="intro-copy">{children}</div>}
          {action && <div className="intro-action">{action}</div>}
        </div>
        {visual && <div className="intro-visual"><Media {...visual} priority sizes="(max-width: 640px) 90vw, 400px" /></div>}
      </div>
    </section>
  );
}

export function SectionHeading({
  title, children, link, label,
}: { title: string; children?: ReactNode; link?: string; label?: string }) {
  return (
    <div className="section-heading">
      <div>
        <h2>{title}</h2>
        {children && <div className="section-copy">{children}</div>}
      </div>
      {link && label && <a className="text-link" href={link}>{label} <Icon name="arrow" /></a>}
    </div>
  );
}

export function ProcessCards() {
  return (
    <div className="process-grid">
      {processOrder.map((key) => {
        const process = processes[key];
        return (
          <a className="process-card" key={key} href={productPath(key)}>
            <div className="process-photo"><Media id={process.component} alt={process.componentName} /></div>
            <div className="process-content">
              <p className="eyebrow">{process.unit}</p>
              <h3>{process.acronym} Dies</h3>
              <p>{process.name}</p>
              <div className="process-card-footer">
                <span>{projectsFor(key).length} project examples</span>
                <span className="card-arrow"><Icon name="arrow" /></span>
              </div>
            </div>
          </a>
        );
      })}
    </div>
  );
}

export function Metrics() {
  return (
    <section className="metrics" aria-label="Abhinitee India in numbers">
      <div className="container metrics-grid">
        {metrics.map(({ icon, value, label }) => (
          <div className="metric" key={label}>
            <span className="icon-tile"><Icon name={icon} /></span>
            <div><strong>{value}</strong><span>{label}</span></div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function InquiryBand({
  title = "Discuss your tooling project",
  children = "Tell us about your part, casting process or project requirements.",
  process,
}: { title?: string; children?: ReactNode; process?: Process }) {
  return (
    <section className="inquiry-band">
      <div className="container inquiry-inner">
        <div><h2>{title}</h2><p>{children}</p></div>
        <a className="button button-white" href={inquiryLink(process)}><Icon name="message" /> Discuss your project <Icon name="arrow" /></a>
      </div>
    </section>
  );
}

export function Breadcrumb({ current, parent }: { current: string; parent?: { label: string; href: string } }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <div className="container">
        <a href="/">Home</a>
        {parent && <><span aria-hidden="true">/</span><a href={parent.href}>{parent.label}</a></>}
        <span aria-hidden="true">/</span>
        <span aria-current="page">{current}</span>
      </div>
    </nav>
  );
}
