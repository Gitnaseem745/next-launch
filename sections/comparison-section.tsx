import { ComparisonCard } from "@/components/sections/comparison-card"
import { siteConfig } from "@/config/siteConfig"

export default function ComparisonSection() {
    const { comparison } = siteConfig.home.sections;

    return (
        <section id="comparison" className="container mx-auto px-4 md:px-6 lg:px-8 text-text-color">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-heading-color">
                        {comparison.headline}
                    </h2>
                    <p className="mx-auto max-w-[700px] text-subtext-color md:text-lg/relaxed">
                        {comparison.tagline}
                    </p>
                </div>
                <div className="mx-auto grid max-w-5xl gap-6 pt-12 lg:grid-cols-2 overflow-hidden">
                    <ComparisonCard
                        title="Building with Our Templates"
                        subtitle="Smart choice for launching quickly & efficiently"
                        features={comparison.features.ours}
                        isPositive={true}
                    />
                    <ComparisonCard
                        title="Building From Scratch"
                        subtitle="The traditional custom development approach"
                        features={comparison.features.others}
                        isPositive={false}
                    />
                </div>
                <div className="mx-auto mt-12 max-w-[700px] space-y-4 text-center">
                    <h3 className="text-2xl font-bold text-heading-color">
                        {comparison.cta.headline}
                    </h3>
                    <p className="text-subtext-color">
                        {comparison.cta.tagline}
                    </p>
                </div>
            </div>
        </section>
    )
}
