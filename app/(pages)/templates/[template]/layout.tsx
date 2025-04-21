import { Metadata } from "next";
import { siteConfig } from "@/config/siteConfig";
import { capitalize } from "@/lib/utils";
import { templatesMeta } from "@/db/templates";

export function getTemplateMetadata(templateId: string): Metadata {
    const t = templatesMeta.find((t) => t.title === templateId);

    if (!t) {
      return {
        title: "Template not found - NextLaunch",
        description: "The requested template was not found.",
      };
    }

    const title = `${capitalize(t.title)} Template - NextLaunch`;
    const description = t.description;

    return {
      title,
      description,
      openGraph: {
        title,
        description,
        url: `${siteConfig.siteUrl}/templates/${templateId}`,
        images: [
          {
            url: t.thumbnailImage || siteConfig.ogImage,
            width: 1200,
            height: 630,
            alt: title,
          },
        ],
        siteName: siteConfig.title,
        locale: "en_US",
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [t.thumbnailImage || siteConfig.ogImage],
        creator: siteConfig.twitterHandle,
      },
    };
}

export async function generateMetadata({ params }: { params: { template: string } }) {
    const { template } = await params;
  return getTemplateMetadata(capitalize(template.replaceAll("-", " ")|| ""));
}

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <div>
            {children}
        </div>
    )
}
