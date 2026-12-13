export const SITE_URL = "https://utmplay.site";
export const SITE_NAME = "UTM Play";
export const SITE_TAGLINE = "IPTV 4K com ativação rápida por código e 35.000+ canais";

export function absoluteUrl(path: string): string {
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function canonicalUrl(path: string): string {
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export interface PageSeo {
  title: string;
  description: string;
  path: string;
  image?: string;
  ogType?: "website" | "article";
}

export function pageMeta({ title, description, path, image, ogType = "website" }: PageSeo) {
  const url = absoluteUrl(path);
  const ogImg = image ? absoluteUrl(image) : absoluteUrl("/og-image.webp");
  const meta: Array<Record<string, string>> = [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:type", content: ogType },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:locale", content: "pt_BR" },
    { property: "og:image", content: ogImg },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: ogImg },
  ];

  return {
    meta,
    links: [{ rel: "canonical", href: canonicalUrl(path) }],
  };
}
