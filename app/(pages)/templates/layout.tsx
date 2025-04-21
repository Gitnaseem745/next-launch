import { siteConfig } from "@/config/siteConfig";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Templates",
    description: "Browse high-quality, responsive, and production-ready website templates by NextLaunch.",
    keywords: ["Next.js templates", "developer UI templates", "NextLaunch components", "free templates"],
    alternates: {
      canonical: "https://nextlaunch.solarisui.com/templates",
    },
    openGraph: {
      title: "Templates - NextLaunch",
      description: "Explore premium website templates built for performance and speed.",
      url: "https://nextlaunch.solarisui.com/templates",
      siteName: siteConfig.title,
      images: [
        {
          url: "/templates-og-image.png",
          width: 1200,
          height: 630,
          alt: siteConfig.title,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Templates - NextLaunch",
      description: "Explore premium website templates built for performance and speed.",
      images: ["/templates-og-image.png",],
      creator: siteConfig.twitterHandle,
    },
  };
  

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <div>
            {children}
        </div>
    )

}
