import { Icon } from "@/components/Icon";
import { Intro } from "@/components/Sections";

export default function NotFound() {
  return (
    <>
      <Intro title="Page not found"><p>Find Abhinitee India tooling, facilities and contact details from the links below.</p></Intro>
      <div className="section container actions">
        <a className="button button-primary" href="/"><Icon name="back" /> Home</a>
        <a className="button button-outline" href="/tooling/"><Icon name="cube" /> Browse tooling</a>
        <a className="button button-outline" href="/contact/"><Icon name="message" /> Contact</a>
      </div>
    </>
  );
}
