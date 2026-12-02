import type { Metadata } from "next";
import { mediaFor } from "@/data/site";

export function pageMetadata(title: string, description: string, pathname: string, image = "205"): Metadata {
  const media = mediaFor(image);
  return {
    title,
    description,
    alternates: { canonical: pathname },
    openGraph: {
      type: "website",
      title: `${title} | Abhinitee India`,
      description,
      url: pathname,
      images: [{ url: media.src, width: media.width, height: media.height }],
    },
  };
}
