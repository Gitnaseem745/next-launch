import { siteConfig } from "@/config/siteConfig";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Privacy Policy",
    description: "Learn how NextLaunch collects, uses, and protects your personal information.",
    keywords: ["NextLaunch privacy policy", "data protection", "user privacy"],
    alternates: {
      canonical: "https://nextlaunch.solarisui.com/privacy-policy",
    },
    openGraph: {
      title: "Privacy Policy - NextLaunch",
      description: "Understand how NextLaunch collects, uses, and safeguards your personal information.",
      url: "https://nextlaunch.solarisui.com/privacy-policy",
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
      title: "Privacy Policy - NextLaunch",
      description: "Understand how NextLaunch collects, uses, and safeguards your personal information.",
      images: [siteConfig.ogImage],
      creator: siteConfig.twitterHandle,
    },
  };

export default function PrivacyPolicy() {
    const sections = [
        {
            title: "1. Information We Collect",
            content: (
                <>
                    <p className="text-subtext-color mt-2">
                        We collect the following types of information:
                    </p>
                    <ul className="list-disc list-inside text-subtext-color mt-2">
                        <li>Personal Information: Name, email address, and password when you create an account.</li>
                        <li>Payment Information: Processed securely via third-party payment processors (e.g., Razorpay).</li>
                        <li>Purchase History: Templates purchased and timestamps.</li>
                        <li>Usage Data: IP address, browser type, and cookies for analytics and performance tracking.</li>
                    </ul>
                </>
            ),
        },
        {
            title: "2. How We Use Your Information",
            content: (
                <>
                    <p className="text-subtext-color mt-2">
                        Your information is used for the following purposes:
                    </p>
                    <ul className="list-disc list-inside text-subtext-color mt-2">
                        <li>To process purchases and deliver templates.</li>
                        <li>To send transactional emails (e.g., purchase confirmations, account updates).</li>
                        <li>To improve our services through analytics and user feedback.</li>
                        <li>To send marketing emails (only if you opt-in).</li>
                    </ul>
                </>
            ),
        },
        {
            title: "3. Data Sharing",
            content: (
                <>
                    <p className="text-subtext-color mt-2">
                        We do not sell your data. However, we may share your information with:
                    </p>
                    <ul className="list-disc list-inside text-subtext-color mt-2">
                        <li>Third-party payment processors (e.g., Razorpay, PayPal) for secure transactions.</li>
                        <li>Hosting providers (e.g., Vercel, Firebase) to deliver our services.</li>
                        <li>Legal authorities if required by law.</li>
                    </ul>
                </>
            ),
        },
        {
            title: "4. Data Security",
            content: (
                <p className="text-subtext-color mt-2">
                    We use encryption (e.g., HTTPS) and secure storage to protect your data. Access to sensitive information is restricted to authorized personnel only.
                </p>
            ),
        },
        {
            title: "5. Cookies",
            content: (
                <p className="text-subtext-color mt-2">
                    We use cookies to enhance your experience and track site usage. You can disable cookies in your browser settings, but some features may not work properly.
                </p>
            ),
        },
        {
            title: "6. Your Rights",
            content: (
                <>
                    <p className="text-subtext-color mt-2">
                        You have the right to:
                    </p>
                    <ul className="list-disc list-inside text-subtext-color mt-2">
                        <li>Access, update, or delete your personal information.</li>
                        <li>Opt-out of marketing emails.</li>
                    </ul>
                </>
            ),
        },
        {
            title: "7. Contact Us",
            content: (
                <p className="text-subtext-color mt-2">
                    If you have any questions about this Privacy Policy, please{" "}
                    <Link href="/contact" className="text-blue-500 underline">contact us</Link>.
                </p>
            ),
        },
    ];

    return (
        <div className="container mx-auto my-20 p10 max-sm:my-10 content-center px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-text-color">
                    Privacy Policy
                </h2>
                <p className="max-w-[700px] text-subtext-color md:text-lg/relaxed">
                    At NextLaunch, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information.
                </p>
            </div>
            <div className="space-y-10 mt-10">
                {sections.map((section, index) => (
                    <div key={index} className="flex flex-col max-w-3xl mx-auto">
                        <h2 className="text-xl font-semibold text-text-color">{section.title}</h2>
                        {section.content}
                    </div>
                ))}
            </div>
        </div>
    );
}
