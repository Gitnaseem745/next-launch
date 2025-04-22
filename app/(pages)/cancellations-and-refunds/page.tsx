import { siteConfig } from "@/config/siteConfig";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Cancellations and Refunds",
    description: "Learn about NextLaunch's cancellation and refund policies for digital template purchases.",
    keywords: ["NextLaunch refunds", "NextLaunch cancellations", "refund policy", "cancellation policy"],
    alternates: {
      canonical: "https://nextlaunch.solarisui.com/cancellations-and-refunds",
    },
    openGraph: {
      title: "Cancellations and Refunds - NextLaunch",
      description: "Understand NextLaunch's policies on cancellations and refunds for digital products.",
      url: "https://nextlaunch.solarisui.com/cancellations-and-refunds",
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
      title: "Cancellations and Refunds - NextLaunch",
      description: "Understand NextLaunch's policies on cancellations and refunds for digital products.",
      images: [siteConfig.ogImage],
      creator: siteConfig.twitterHandle,
    },
  };

export default function CancellationsAndRefunds() {
    const { refunds } = siteConfig;
    return (
        <div className="container mx-auto my-20 p10 max-sm:my-10 content-center px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-text-color">
                    {refunds.headline}
                </h2>
                <p className="max-w-[700px] text-subtext-color md:text-lg/relaxed">
                    {refunds.tagline}{" "}
                    <Link href="/contact" className="text-blue-500 underline">contact us</Link>.
                </p>
            </div>

            <div className="space-y-10 max-w-3xl mx-auto mt-10">
                {refunds.faqs.map((faq, index) => (
                    <div key={index} className="flex items-start">
                        <faq.icon className="w-6 h-6 flex-shrink-0 text-text-color mr-4 mt-1" />
                        <div>
                            <h2 className="text-lg font-semibold text-text-color">{faq.question}</h2>
                            <p className="text-subtext-color mt-2">{faq.answer}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
