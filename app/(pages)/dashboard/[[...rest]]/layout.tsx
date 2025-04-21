import { siteConfig } from "@/config/siteConfig";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Dashboard",
    description: "Manage your templates, profile, and account settings from your NextLaunch dashboard.",
    keywords: ["NextLaunch dashboard", "user dashboard", "template management", "account settings"],
    alternates: {
      canonical: "https://nextlaunch.solarisui.com/dashboard",
    },
    openGraph: {
      title: "Dashboard - NextLaunch",
      description: "Your personal space to manage everything related to your NextLaunch account.",
      url: "https://nextlaunch.solarisui.com/dashboard",
      siteName: siteConfig.title,
      images: [
        {
          url: siteConfig.ogImage,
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
      title: "Dashboard - NextLaunch",
      description: "Manage your templates, account, and settings on your personal dashboard.",
      images: [siteConfig.ogImage],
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
