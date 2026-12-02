"use client";

import { useEffect, useRef, useState } from "react";
import type { PDFDocumentProxy, RenderTask } from "pdfjs-dist";
import { Icon } from "./Icon";

const zoomSteps = [0.75, 1, 1.25, 1.5, 2];
const pageTitles = [
  "Cover, key figures and vision", "Leaders, mission and tooling growth", "Four-wheeler and two-wheeler castings",
  "Unit 1 manufacturing facilities", "LPDC dies", "GDC dies", "GDC and LPDC component gallery",
  "Unit 2 manufacturing facilities", "HPDC dies, first part", "HPDC dies, second part",
  "HPDC component gallery", "Clients and end customers", "Project highlights", "Tool room machinery",
  "Software, certificates and recognition", "Community activities and contact",
];

export function BrochureViewer({ url }: { url: string }) {
  const viewport = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [document, setDocument] = useState<PDFDocumentProxy>();
  const [page, setPage] = useState(1);
  const [activePage, setActivePage] = useState(0);
  const [zoomIndex, setZoomIndex] = useState(1);
  const [width, setWidth] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    let close: (() => Promise<void>) | undefined;
    async function load() {
      try {
        const pdfjs = await import("pdfjs-dist");
        if (cancelled) return;
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf-viewer/pdf.worker.min.mjs";
        const task = pdfjs.getDocument({
          url,
          wasmUrl: "/pdf-viewer/wasm/",
          iccUrl: "/pdf-viewer/iccs/",
          standardFontDataUrl: "/pdf-viewer/standard_fonts/",
          cMapUrl: "/pdf-viewer/cmaps/",
        });
        close = () => task.destroy();
        const pdf = await task.promise;
        if (!cancelled) setDocument(pdf);
      } catch {
        if (!cancelled) setError("The embedded brochure could not load.");
      }
    }
    void load();
    return () => { cancelled = true; void close?.().catch(() => {}); };
  }, [url]);

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const update = () => setWidth(element.clientWidth);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!document || !width) return;
    let cancelled = false;
    let renderTask: RenderTask | undefined;
    const pdf = document;
    async function render() {
      try {
        const pdfPage = await pdf.getPage(page);
        const destination = canvas.current;
        if (cancelled || !destination) return;
        const base = pdfPage.getViewport({ scale: 1 });
        const fitWidth = Math.max(180, Math.min(width - 24, 860));
        const scale = fitWidth / base.width * zoomSteps[zoomIndex];
        const css = pdfPage.getViewport({ scale });
        const resolution = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(6_000_000 / (css.width * css.height)));
        const renderViewport = pdfPage.getViewport({ scale: scale * resolution });
        const draft = window.document.createElement("canvas");
        draft.width = Math.ceil(renderViewport.width);
        draft.height = Math.ceil(renderViewport.height);
        renderTask = pdfPage.render({ canvas: draft, viewport: renderViewport });
        await renderTask.promise;
        if (cancelled) return;
        destination.width = draft.width;
        destination.height = draft.height;
        destination.style.width = `${Math.round(css.width)}px`;
        destination.style.height = `${Math.round(css.height)}px`;
        destination.getContext("2d")?.drawImage(draft, 0, 0);
        setActivePage(page);
      } catch {
        if (!cancelled) setError("This brochure page could not be displayed.");
      }
    }
    void render();
    return () => { cancelled = true; renderTask?.cancel(); };
  }, [document, page, width, zoomIndex]);

  function jump(target: number) {
    setPage(target);
    viewport.current?.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }

  return (
    <section className="brochure-viewer" aria-label="Online brochure reader">
      <div className="pdf-toolbar">
        <div className="pdf-control-group" aria-label="Page controls" role="group">
          <button type="button" disabled={!document || page <= 1 || !!error} onClick={() => jump(page - 1)}><Icon name="back" /> Previous</button>
          <label className="visually-hidden" htmlFor="pdf-page">Brochure page</label>
          <select id="pdf-page" value={page} disabled={!document || !!error} onChange={(event) => jump(Number(event.target.value))}>
            {Array.from({ length: document?.numPages ?? 16 }, (_, index) => <option key={index} value={index + 1}>Page {index + 1}</option>)}
          </select>
          <button type="button" disabled={!document || page >= document.numPages || !!error} onClick={() => jump(page + 1)}>Next <Icon name="arrow" /></button>
        </div>
        <div className="pdf-control-group" aria-label="Zoom controls" role="group">
          <button type="button" disabled={!document || zoomIndex <= 0 || !!error} onClick={() => setZoomIndex(zoomIndex - 1)} aria-label="Zoom out"><Icon name="minus" /></button>
          <button type="button" disabled={!document || !!error} onClick={() => setZoomIndex(1)}><Icon name="fit" /> Fit width</button>
          <button type="button" disabled={!document || zoomIndex >= zoomSteps.length - 1 || !!error} onClick={() => setZoomIndex(zoomIndex + 1)} aria-label="Zoom in"><Icon name="plus" /></button>
        </div>
      </div>
      <p className="visually-hidden" aria-live="polite">
        {activePage ? `Page ${activePage} of ${document?.numPages}. ${pageTitles[activePage - 1] ?? ""}` : ""}
      </p>
      <div className="pdf-viewport" ref={viewport} tabIndex={0} role="region" aria-label="Brochure page">
        {error ? (
          <p className="pdf-message" role="alert">{error} <a href={url} target="_blank" rel="noreferrer">Open the web PDF</a>.</p>
        ) : (
          <>
            {!activePage && <p className="pdf-message" role="status">Loading the brochure…</p>}
            <canvas ref={canvas} hidden={!activePage} role="img" aria-label={pageTitles[activePage - 1] ?? "Brochure page"} />
          </>
        )}
        <noscript><p className="pdf-message"><a href={url}>Open the web PDF</a> to read the brochure with JavaScript disabled.</p></noscript>
      </div>
    </section>
  );
}
