import type { Metadata } from "next";
import { SITE_URL } from "./site";
import { img, photos } from "./img";

export function pageMeta({ title, description, path, image, noindex }: { title: string; description: string; path: string; image?: string; noindex?: boolean }): Metadata {
  const ogImage = img(image ?? photos.heroAreal);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `${SITE_URL}${path}` },
    openGraph: { title, description, url: `${SITE_URL}${path}`, siteName: "Hykro", locale: "cs_CZ", type: "website", images: [{ url: ogImage }] },
    twitter: { card: "summary_large_image", title, description, images: [ogImage] },
    robots: noindex ? { index: false, follow: true } : undefined,
  };
}
