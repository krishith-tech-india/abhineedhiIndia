import { machineryGroups, type MachineryRecord } from "@/data/machinery";

function MachineCard({ machine }: { machine: MachineryRecord }) {
  return (
    <article className="machine-card">
      <header className="machine-card-heading">
        <h3>{machine.name}</h3>
        <span>No. {machine.number}</span>
      </header>
      <dl className="machine-specs">
        <div className="machine-spec-wide"><dt>Make</dt><dd>{machine.make || "—"}</dd></div>
        {machine.measurements.map(({ label, value, wide }) => (
          <div key={label} className={wide ? "machine-spec-wide" : undefined}>
            <dt>{label}</dt><dd>{value}</dd>
          </div>
        ))}
      </dl>
      <dl className="machine-summary">
        <div><dt>Capacity</dt><dd>{machine.capacity || "—"}</dd></div>
        <div><dt>Quantity</dt><dd>{machine.quantity}</dd></div>
      </dl>
    </article>
  );
}

export function MachineryCatalogue({ machinery }: { machinery: MachineryRecord[] }) {
  const groups = machineryGroups(machinery);

  return (
    <section className="section section-compact machinery-section" id="machinery" aria-label="Tool room machinery">
      <div className="container">
        <nav className="machinery-index" aria-label="Jump to machine type">
          <ul>
            {groups.map(({ id, label, machines }) => (
              <li key={id}>
                <a href={`#machinery-${id}`}>{label} <span>{machines.length}</span></a>
              </li>
            ))}
          </ul>
        </nav>
        {groups.map(({ id, title, machines }) => (
          <section className="machine-group" key={id} id={`machinery-${id}`} aria-labelledby={`machine-type-${id}`}>
            <h2 id={`machine-type-${id}`}>{title}</h2>
            <div className="machine-card-grid">
              {machines.map((machine) => <MachineCard machine={machine} key={machine.number} />)}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
