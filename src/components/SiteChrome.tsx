import { applicationsPath, brochures, company, inquiryLink, machineryPath, processOrder, processes, productPath, productsPath, unitAddress, units } from "@/data/site";
import { Icon } from "./Icon";
import { MobileMenu, ProductMenu } from "./ProductMenu";

const productLinks = [
  { label: "All products", href: productsPath },
  ...processOrder.map((process) => ({ label: processes[process].acronym, href: productPath(process) })),
];

function Brand() {
  return (
    <a className="brand" href="/" aria-label={`${company.name} home, since ${company.since}`}>
      <img src="/media/brand-emblem.webp" alt={`Since ${company.since}`} width={54} height={56} />
      <span className="brand-name">{company.name}</span>
    </a>
  );
}

function Navigation() {
  return (
    <>
      <ProductMenu links={productLinks} />
      <a href="/tooling/">Tooling</a>
      <a href={applicationsPath}>Applications</a>
      <a href="/components/">Components</a>
      <a href="/capabilities/">Capabilities</a>
      <a href="/company/">Company</a>
      <a href="/clients/">Clients</a>
      <a href="/brochure/">Brochure</a>
    </>
  );
}

export function Header() {
  return (
    <>
      <div className="utility-bar">
        <div className="container utility-inner">
          <span><Icon name="pin" /> Chakan, Pune</span>
          <div>
            <a href={company.phone[0].href}><Icon name="phone" /> {company.phone[0].label}</a>
            <a className="utility-email" href={`mailto:${company.marketingEmail}`}><Icon name="mail" /> {company.marketingEmail}</a>
          </div>
        </div>
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation"><Navigation /></nav>
          <a className="button button-primary header-cta" href={inquiryLink()}><Icon name="message" /> Discuss your project</a>
          <MobileMenu>
            <a href="/">Home</a>
            <Navigation />
            <a className="button button-primary mobile-cta" href={inquiryLink()}><Icon name="message" /> Discuss your project</a>
          </MobileMenu>
        </div>
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Brand />
            <p>Design and manufacture of GDC, LPDC and HPDC dies in Chakan, Pune.</p>
            <a className="footer-email" href={`mailto:${company.marketingEmail}`}><Icon name="mail" /> {company.marketingEmail}</a>
            <a href={company.phone[0].href}><Icon name="phone" /> {company.phone[0].label}</a>
          </div>
          <div>
            <h2>Tooling</h2>
            {processOrder.map((key) => <a key={key} href={productPath(key)}>{processes[key].acronym} dies</a>)}
            <a href={applicationsPath}>Casting applications</a>
            <a href="/components/">Component gallery</a>
            <a href={machineryPath}>Tool room machinery</a>
          </div>
          <div>
            <h2>Company</h2>
            <a href="/company/">About</a>
            <a href="/company/#leadership">Leadership</a>
            <a href="/capabilities/">Capabilities</a>
            <a href="/clients/">Clients and end customers</a>
            <a href="/brochure/">View brochure</a>
            <a href={brochures.download} download={brochures.downloadName}><Icon name="download" /> Download brochure</a>
            <a href="/contact/">Contact</a>
          </div>
          <div>
            <h2>Chakan facilities</h2>
            {units.map((unit) => (
              <div className="footer-unit" key={unit.id}>
                <a href={`/contact/#${unit.id}`}><Icon name="pin" /> {unit.name} · {unit.processes}</a>
                <address>{unitAddress(unit.plot)}</address>
              </div>
            ))}
          </div>
        </div>
        <div className="footer-bottom">© {new Date().getFullYear()} {company.name}</div>
      </div>
    </footer>
  );
}
