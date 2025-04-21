import { siteConfig } from "@/config/siteConfig";
import { PricingSection } from "@/sections/pricing-section";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Pricing",
    description: "Check out flexible pricing plans for NextLaunch templates.",
    keywords: ["NextLaunch pricing", "template pricing", "NextLaunch plans", "developer pricing"],
    alternates: {
      canonical: "https://nextlaunch.solarisui.com/pricing",
    },
    openGraph: {
      title: "Pricing - NextLaunch",
      description: "Choose a plan that suits your development needs with our transparent pricing.",
      url: "https://nextlaunch.solarisui.com/pricing",
      siteName: siteConfig.title,
      images: [
        {
          url: "pricing-og-image.png",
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
      title: "Pricing - NextLaunch",
      description: "Choose a plan that suits your development needs with our transparent pricing.",
      images: ["pricing-og-image.png"],
      creator: siteConfig.twitterHandle,
    },
  };
  
export default function Pricing() {
    return (
        <div className="container mx-auto my-20 max-sm:my-10 content-center">
            <PricingSection />
        </div>
    )
}
