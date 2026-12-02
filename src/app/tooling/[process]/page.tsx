import { notFound } from "next/navigation";
import { isProcess, processOrder, processes, productPath } from "@/data/site";

type Route = { params: Promise<{ process: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return processOrder.map((process) => ({ process }));
}

export async function generateMetadata({ params }: Route) {
  const { process } = await params;
  if (!isProcess(process)) notFound();
  return { alternates: { canonical: productPath(process) } };
}

export default async function LegacyProductPage({ params }: Route) {
  const { process } = await params;
  if (!isProcess(process)) notFound();
  const href = productPath(process);
  const label = `${processes[process].acronym} products`;

  // The static host serves this page, and the browser carries over the original query and fragment.
  const redirect = `window.location.replace(${JSON.stringify(href)} + window.location.search + window.location.hash);`;

  return (
    <section className="section section-compact container">
      <script dangerouslySetInnerHTML={{ __html: redirect }} />
      <h1>{label} have moved</h1>
      <a className="text-link" href={href}>View {label}</a>
    </section>
  );
}
