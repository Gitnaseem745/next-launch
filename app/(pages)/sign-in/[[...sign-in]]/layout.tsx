import { siteConfig } from "@/config/siteConfig";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Sign In",
    description: "Access your NextLaunch account to manage your templates and purchases.",
    keywords: ["NextLaunch sign in", "developer login", "NextLaunch account"],
    alternates: {
      canonical: "https://nextlaunch.solarisui.com/signin",
    },
    openGraph: {
      title: "Sign In - NextLaunch",
      description: "Sign in to your NextLaunch account to access templates and tools.",
      url: "https://nextlaunch.solarisui.com/signin",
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
      title: "Sign In - NextLaunch",
      description: "Sign in to your NextLaunch account to access templates and tools.",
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
