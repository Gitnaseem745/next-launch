import { siteConfig } from "@/config/siteConfig";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Sign Up",
    description: "Create your free NextLaunch account and start using developer-friendly website templates today.",
    keywords: ["NextLaunch sign up", "create account", "developer templates", "join NextLaunch"],
    alternates: {
      canonical: "https://nextlaunch.solarisui.com/signup",
    },
    openGraph: {
      title: "Sign Up - NextLaunch",
      description: "Join NextLaunch and start building faster with our ready-to-use templates.",
      url: "https://nextlaunch.solarisui.com/signup",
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
      title: "Sign Up - NextLaunch",
      description: "Join NextLaunch and start building faster with our ready-to-use templates.",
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
