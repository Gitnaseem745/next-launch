import { siteConfig } from "@/config/siteConfig";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Terms and Conditions",
    description: "Understand the terms and conditions for using NextLaunch's digital templates and services.",
    keywords: ["NextLaunch terms", "terms and conditions", "template usage policy"],
    alternates: {
      canonical: "https://nextlaunch.solarisui.com/terms-and-conditions",
    },
    openGraph: {
      title: "Terms and Conditions - NextLaunch",
      description: "Learn about the terms and conditions for using NextLaunch's digital templates and services.",
      url: "https://nextlaunch.solarisui.com/terms-and-conditions",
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
      title: "Terms and Conditions - NextLaunch",
      description: "Learn about the terms and conditions for using NextLaunch's digital templates and services.",
      images: [siteConfig.ogImage],
      creator: siteConfig.twitterHandle,
    },
  };

export default function TermsAndConditions() {
    const sections = [
      {
        title: "1. General Information",
        content: (
          <p className="text-subtext-color mt-2">
            NextLaunch is a platform that provides professionally designed digital templates for personal and commercial use. By accessing our website, you agree to comply with these terms.
          </p>
        ),
      },
      {
        title: "2. User Accounts",
        content: (
          <p className="text-subtext-color mt-2">
            To access certain features, you may need to create an account. You are responsible for maintaining the confidentiality of your account credentials and ensuring the accuracy of the information provided.
          </p>
        ),
      },
      {
        title: "3. Purchases",
        content: (
          <p className="text-subtext-color mt-2">
            All purchases are final. Templates are delivered digitally, and no refunds are provided once a purchase is completed. Please review the live demos before making a purchase.
          </p>
        ),
      },
      {
        title: "4. License",
        content: (
          <p className="text-subtext-color mt-2">
            Templates are licensed for personal and commercial use. Redistribution, resale, or sublicensing of templates is strictly prohibited. Each purchase grants a single-use license.
          </p>
        ),
      },
      {
        title: "5. Intellectual Property",
        content: (
          <p className="text-subtext-color mt-2">
            All templates and content on this site are the intellectual property of NextLaunch. Unauthorized use, reproduction, or distribution is prohibited.
          </p>
        ),
      },
      {
        title: "6. Limitation of Liability",
        content: (
          <p className="text-subtext-color mt-2">
            NextLaunch is not liable for any damages resulting from the use of our templates. Templates are provided &apos;as is&apos; without warranties of any kind.
          </p>
        ),
      },
      {
        title: "7. Termination",
        content: (
          <p className="text-subtext-color mt-2">
            We reserve the right to terminate accounts or restrict access to our services for violations of these terms.
          </p>
        ),
      },
      {
        title: "8. Contact Us",
        content: (
          <p className="text-subtext-color mt-2">
            If you have any questions about these terms, please{" "}
            <Link href="/contact" className="text-blue-500 underline">
              contact us
            </Link>.
          </p>
        ),
      },
    ];
  
    return (
      <div className="container mx-auto my-20 p10 max-sm:my-10 content-center px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-text-color">Terms and Conditions</h1>
          <p className="max-w-[700px] text-subtext-color md:text-lg/relaxed">
            Welcome to NextLaunch. By using our website and purchasing our templates, you agree to the following terms and conditions. Please read them carefully.
          </p>
        </div>
  
        <div className="space-y-10 mt-10 max-w-3xl mx-auto">
          {sections.map((section, index) => (
            <div key={index} className="flex flex-col">
              <h2 className="text-xl font-semibold text-text-color">{section.title}</h2>
              {section.content}
            </div>
          ))}
        </div>
      </div>
    );
  }
