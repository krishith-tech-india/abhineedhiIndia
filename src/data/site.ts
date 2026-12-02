import media from "./media.json";
import tooling from "./tooling.json";

export const company = {
  name: "Abhinitee India",
  since: 2016,
  experience: "27+ years of experience",
  marketingEmail: "marketing@abhiniteeindia.com",
  alternateEmail: "abhinitee.india@gmail.com",
  phone: [
    { label: "+91 95031 86868", href: "tel:+919503186868" },
    { label: "+91 95031 87878", href: "tel:+919503187878" },
  ],
} as const;

export const units = [
  { id: "unit-1", name: "Unit 1", plot: "PAP A-15", processes: "GDC and LPDC", photo: "195", mapPin: null },
  { id: "unit-2", name: "Unit 2", plot: "PAP A-16", processes: "HPDC", photo: "202", mapPin: "18.7264427,73.810755" },
] as const;

export const addressTail = "MIDC Chakan, Phase IV, Nighoje, Pune 410510, Maharashtra";

export function unitAddress(plot: string) {
  return `Plot No. ${plot}, ${addressTail}`;
}

export function mapUrls(unit: (typeof units)[number]) {
  if (unit.mapPin) {
    const coordinates = encodeURIComponent(unit.mapPin);
    return {
      embed: `https://maps.google.com/maps?q=${coordinates}&z=18&output=embed`,
      linksTo: `https://www.google.com/maps/dir/?api=1&destination=${coordinates}`,
      label: `Get directions to ${unit.name}`,
    };
  }
  const area = encodeURIComponent(units[1].mapPin);
  return {
    embed: `https://maps.google.com/maps?ll=${area}&z=16&output=embed`,
    linksTo: `https://www.google.com/maps/@?api=1&map_action=map&center=${area}&zoom=16`,
    label: "Open map of the area",
  };
}

export const brochures = {
  web: "/documents/Abhinitee_India_Brochure_2026_Web.pdf",
  download: process.env.NEXT_PUBLIC_BROCHURE_DOWNLOAD_URL?.trim() || "/documents/Abhinitee%20India.pdf",
  downloadName: "Abhinitee India.pdf",
  downloadSize: "107 MiB",
} as const;

export const origin = process.env.SITE_ORIGIN?.trim() || "https://www.abhiniteeindia.com";

export const metrics = [
  { icon: "clock", value: "27+", label: "Years of experience" },
  { icon: "cube", value: "2,100+", label: "Dies manufactured" },
  { icon: "users", value: "180+", label: "Specialised professionals" },
  { icon: "trend", value: "5%", label: "Annual revenue allocated to technology and innovation" },
] as const;

export const processes = {
  hpdc: {
    acronym: "HPDC", name: "High-Pressure Die Casting", unit: "Unit 2", unitId: "unit-2",
    description: "Tooling examples include brackets, crankcases, motor stators and housings.",
    photo: "163", alt: "Open XS Bracket tooling on the factory floor", component: "164", componentName: "XS Bracket casting",
  },
  lpdc: {
    acronym: "LPDC", name: "Low-Pressure Die Casting", unit: "Unit 1", unitId: "unit-1",
    description: "Tooling for alloy wheels, bearing carriers, cross members and cylinder heads.",
    photo: "168", alt: "Bearing carrier tooling with the manufacturing team", component: "089", componentName: "Alloy wheel casting",
  },
  gdc: {
    acronym: "GDC", name: "Gravity Die Casting", unit: "Unit 1", unitId: "unit-1",
    description: "Tooling for battery boxes, cylinder heads, compressor housings and swing arms.",
    photo: "113", alt: "Battery box dies on the shop floor", component: "071", componentName: "Battery box casting",
  },
} as const;

export type Process = keyof typeof processes;
export const processOrder: Process[] = ["hpdc", "lpdc", "gdc"];

export function isProcess(value: string): value is Process {
  return processOrder.some((process) => process === value);
}

export function projectsFor(process: Process) {
  return tooling[process];
}

export function mediaFor(id: string) {
  const asset = (media as Record<string, { src: string; width: number; height: number; small?: string }>)[id];
  if (!asset) throw new Error(`Unknown brochure asset ${id}`);
  return asset;
}

export function inquiryLink(process?: string, project?: string) {
  const params = new URLSearchParams();
  if (process) params.set("process", process);
  if (project) params.set("project", project);
  const query = params.toString();
  return query ? `/contact/?${query}#inquiry` : "/contact/#inquiry";
}

export const machineryPath = "/tooling/#machinery";
export const applicationsPath = "/applications/";
export const productsPath = "/products/";

export function productPath(process: Process) {
  return `${productsPath}${process}/`;
}

export const routes = [
  "/", productsPath, ...processOrder.map(productPath), "/tooling/", applicationsPath, "/components/",
  "/capabilities/", "/company/", "/clients/", "/brochure/", "/contact/",
];
