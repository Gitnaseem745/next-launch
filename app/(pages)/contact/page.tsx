import { siteConfig } from "@/config/siteConfig";
import { ContactPage } from "@/sections/contact-page";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact",
    description: "Get in touch with the NextLaunch team for support, inquiries, or collaboration opportunities.",
    keywords: ["contact NextLaunch", "NextLaunch support", "NextLaunch inquiries"],
    alternates: {
      canonical: "https://nextlaunch.solarisui.com/contact",
    },
    openGraph: {
      title: "Contact - NextLaunch",
      description: "Reach out to the NextLaunch team via our contact page.",
      url: "https://nextlaunch.solarisui.com/contact",
      siteName: siteConfig.title,
      images: [
        {
          url:  "/contact-og-image.png",
          width: 1200,
          height: 630,
          alt:  siteConfig.title,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Contact - NextLaunch",
      description: "Reach out to the NextLaunch team via our contact page.",
      images: ["/contact-og-image.png"],
      creator: siteConfig.twitterHandle,
    },
  };
  

export default function Contact() {
    return (
        <div className="container mx-auto my-20 max-sm:my-10 content-center">
            <ContactPage />
        </div>
    )
}
