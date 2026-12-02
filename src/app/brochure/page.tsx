import { BrochureViewer } from "@/components/BrochureViewer";
import { Icon } from "@/components/Icon";
import { Breadcrumb, Intro } from "@/components/Sections";
import { pageMetadata } from "@/components/pageMetadata";
import { brochures } from "@/data/site";

export const metadata = pageMetadata("Company Brochure", "View the 16-page web brochure or download the full-quality Abhinitee India company brochure.", "/brochure/");

export default function Brochure() {
  return (
    <>
      <Breadcrumb current="Brochure" />
      <Intro title="Abhinitee India brochure">
        <p>Explore the tooling portfolio, manufacturing facilities and capabilities in the 16-page brochure.</p>
        <div className="actions">
          <a className="button button-primary" href={brochures.download} download={brochures.downloadName}>
            <Icon name="download" /> Download brochure · {brochures.downloadSize}
          </a>
          <a className="button button-outline" href={brochures.web} target="_blank" rel="noreferrer"><Icon name="external" /> Open web PDF</a>
        </div>
      </Intro>
      <div className="section container brochure-section" id="reader">
        <BrochureViewer url={brochures.web} />
      </div>
    </>
  );
}
