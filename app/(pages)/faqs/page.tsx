import { siteConfig } from "@/config/siteConfig";
import FAQSection from "@/sections/faq-section";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "FAQs",
    description: "Find answers to the most frequently asked questions about NextLaunch templates, pricing, and features.",
    keywords: ["NextLaunch FAQs", "NextLaunch help", "frequently asked questions", "NextLaunch support"],
    alternates: {
      canonical: "https://nextlaunch.solarisui.com/faqs",
    },
    openGraph: {
      title: "FAQs - NextLaunch",
      description: "Explore answers to common questions about our templates, pricing, and platform.",
      url: "https://nextlaunch.solarisui.com/faqs",
      siteName: siteConfig.title,
      images: [
        {
          url: "/faq-og-image.png",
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
      title: "FAQs - NextLaunch",
      description: "Explore answers to common questions about our templates, pricing, and platform.",
      images: ["/faq-og-image.png",],
      creator: siteConfig.twitterHandle,
    },
  };

export default function FAQs() {
    return (
        <div className="container mx-auto my-20 max-sm:my-10 content-center">
            <FAQSection />
        </div>
    )
}
