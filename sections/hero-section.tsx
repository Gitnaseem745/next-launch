import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ShoppingBasket } from "lucide-react"
import { VideoContainer } from "@/components/sections/video-container"
import { siteConfig } from "@/config/siteConfig"

export function HeroSection() {
    const { hero } = siteConfig.home.sections
    
    return (
        <section id="#" className="container mx-auto px-4 pt-24 text-center max-sm:pt-16">
            <div className="space-y-12">
                <Link
                    href="/templates"
                    className="inline-flex items-center px-4 py-1.5 rounded-full bg-badge-color text-sm text-link-color hover:text-link-disabled transition-colors max-sm:text-sm truncate duration-300 easwe-in-out"
                >
                    {hero.alertMessage}
                </Link>

                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-heading-color max-w-4xl mx-auto leading-tight">
                    {hero.firstHeadline}
                    <br />
                    {hero.secondHeadline}
                </h1>

                <p className="text-subtext-color text-xl max-sm:text-lg max-w-2xl mx-auto leading-relaxed">
                    {hero.tagline}
                </p>

                
                <Button className="hover:bg-badge-color rounded-full text-white bg-gray-700 px-4 py-3 text-[16px] max-sm:text-sm h-auto">
                    <Link href="/templates" className="flex items-center gap-2">
                        <ShoppingBasket />
                        {hero.buttonText} 
                    </Link>
                </Button>

                <VideoContainer />
            </div>
        </section>
    )
}
