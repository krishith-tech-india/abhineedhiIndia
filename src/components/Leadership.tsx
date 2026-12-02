import { Media } from "@/components/Media";
import companyData from "@/data/company.json";

export function Leadership() {
  return (
    <section className="section leadership" id="leadership" aria-labelledby="leadership-heading">
      <div className="container">
        <div className="section-heading leadership-heading">
          <h2 id="leadership-heading">Meet our leadership team</h2>
        </div>
        <div className="leader-grid">
          {companyData.leadership.map(({ asset, name, role }) => (
            <article className="leader-card" key={asset}>
              <div className="leader-portrait"><Media id={asset} alt="" /></div>
              <div className="leader-details">
                <h3>{name}</h3>
                <p>{role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
