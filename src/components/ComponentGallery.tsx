"use client";

import { useState } from "react";
import type { Process } from "@/data/site";
import { Icon } from "./Icon";

type Entry = {
  process: Process;
  name: string;
  title: string;
  toolingHref: string | null;
  dimensions?: string | null;
  mass?: string | null;
  photo: { src: string; width: number; height: number };
};

const filters = ["all", "hpdc", "lpdc", "gdc"] as const;

export function ComponentGallery({ entries }: { entries: Entry[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("all");
  const visible = filter === "all" ? entries : entries.filter((entry) => entry.process === filter);
  return (
    <>
      <div className="filter-group" role="group" aria-label="Filter component gallery by process">
        {filters.map((item) => (
          <button type="button" key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>
            {item === "all" ? "All components" : item.toUpperCase()}
            <span>{item === "all" ? entries.length : entries.filter((entry) => entry.process === item).length}</span>
          </button>
        ))}
      </div>
      <p className="visually-hidden" role="status">{visible.length} components shown</p>
      <div className="component-grid">
        {visible.map((entry) => (
          <article className="component-card" key={entry.photo.src}>
            <div className="component-image">
              <img src={entry.photo.src} width={entry.photo.width} height={entry.photo.height} loading="lazy" decoding="async" alt={entry.name} />
            </div>
            <div className="component-copy">
              <p className="eyebrow">{entry.process.toUpperCase()}</p>
              <h2>{entry.title}</h2>
              {(entry.dimensions || entry.mass) && (
                <dl className="spec-line">
                  {entry.dimensions && <div><dt>Dimensions</dt><dd>{entry.dimensions}</dd></div>}
                  {entry.mass && <div><dt>Mass</dt><dd>{entry.mass}</dd></div>}
                </dl>
              )}
              {entry.toolingHref && <a className="text-link" href={entry.toolingHref} aria-label={`Tooling specifications for ${entry.name}`}>
                Tooling specifications <Icon name="arrow" />
              </a>}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
