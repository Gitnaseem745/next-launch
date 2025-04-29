import type { Metadata } from 'next'
import { Navbar } from '@/components/pages/navbar'
import { ClerkProvider } from '@clerk/nextjs'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { StoreInitializer } from '@/components/pages/store-initializer'
import Footer from '@/components/pages/footer'
import Script from 'next/script'
import { siteConfig } from '@/config/siteConfig'
import AuthFooter from '@/components/pages/auth-footer'

/**
 * Metadata for the site
 * Uses values from siteConfig
 */
export const metadata: Metadata = {
    title: {
        default: `Home - ${siteConfig.title}`,
        template: `%s - ${siteConfig.title}`,
    },
    description: siteConfig.description,
    keywords: siteConfig.keywords,
    authors: [
        {
            name: siteConfig.author,
            url: siteConfig.siteUrl,
        },
    ],
    creator: siteConfig.author,
    openGraph: {
        type: "website",
        locale: "en_US",
        url: siteConfig.siteUrl,
        title: siteConfig.title,
        description: siteConfig.description,
        siteName: siteConfig.title,
        images: [
            {
                url: siteConfig.ogImage,
                width: 1200,
                height: 630,
                alt: siteConfig.title,
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: siteConfig.title,
        description: siteConfig.description,
        images: [siteConfig.ogImage],
        creator: siteConfig.twitterHandle,
    },
    icons: {
        icon: "/favicons/favicon.ico",
        shortcut: "/favicons/favicon-16x16.png",
        apple: "/favicons/apple-touch-icon.png",
    },
    alternates: {
        canonical: siteConfig.siteUrl,
    },
    manifest: `${siteConfig.siteUrl}/favicons/site.webmanifest`,
    verification: {
        google: "AjNNh2XIyX4CHP2CbV2pz0zjNgzmvvx0wBAMHyfTdKM",
        yandex: "00267dea79689e7b"
    }
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {

    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <Script type="text/javascript" src="https://checkout.razorpay.com/v1/checkout.js" />
            </head>
            <body>
                <ThemeProvider>
                    <ClerkProvider
                        publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}
                    >
                        <StoreInitializer />
                        <div className='lg:px-20'>
                            <Navbar />
                            {children}
                            <AuthFooter />
                            <Footer />
                        </div>
                    </ClerkProvider>
                </ThemeProvider>

                {/* JSON-LD Structured Data */}
                <Script
                    id="structured-data"
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "SoftwareApplication",
                            "name": siteConfig.title,
                            "operatingSystem": "Web",
                            "applicationCategory": "E-commerce",
                            "description": siteConfig.description,
                            "author": {
                                "@type": "Person",
                                "name": siteConfig.author,
                            },
                            "image": siteConfig.ogImage,
                            "url": siteConfig.siteUrl,
                        }),
                    }}
                />
            </body>
        </html>
    )
}
