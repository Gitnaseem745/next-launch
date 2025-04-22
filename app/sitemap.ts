import type { MetadataRoute } from "next"
import { siteConfig } from "@/config/siteConfig"
import { TemplateMeta } from "@/types/interfaces";
import { createTemplateSlug, } from "@/lib/utils";
import { templatesMeta } from "@/db/templates";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.siteUrl;

  // Static routes
  const routes = [
    { url: baseUrl, lastModified: new Date(), priority: 1.0 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), priority: 0.7 },
    { url: `${baseUrl}/faqs`, lastModified: new Date(), priority: 0.6 },
    { url: `${baseUrl}/pricing`, lastModified: new Date(), priority: 0.8 },
    { url: `${baseUrl}/sign-in`, lastModified: new Date(), priority: 0.8 },
    { url: `${baseUrl}/sign-up`, lastModified: new Date(), priority: 0.8 },
    { url: `${baseUrl}/cancellations-and-refunds`, lastModified: new Date(), priority: 0.8 },
    { url: `${baseUrl}/privacy-policy`, lastModified: new Date(), priority: 0.8 },
    { url: `${baseUrl}/terms-and-conditions`, lastModified: new Date(), priority: 0.8 },
    { url: `${baseUrl}/templates`, lastModified: new Date(), priority: 0.9 },
  ];

  // Fetch templates dynamically
  try {
    templatesMeta.forEach((template: TemplateMeta) => {
      const templateUrl = `templates/${createTemplateSlug(template.title)}`;
      routes.push({
        url: `${baseUrl}/${templateUrl}`,
        lastModified: new Date(template.updatedAt as string),
        priority: 0.9,
      });
    });
  } catch (error) {
    console.error("Error generating sitemap:", error);
  }

  return routes;
}
