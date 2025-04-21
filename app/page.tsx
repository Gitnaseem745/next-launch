import { HeroSection } from "@/sections/hero-section"
import { PricingSection } from "@/sections/pricing-section"
import FeaturesSection from "@/sections/features-section"
import { TestimonialsSection } from "@/sections/testimonials-section"
import OnboardingSection from "@/sections/onboarding-section"
import FAQSection from "@/sections/faq-section"
import ComparisonSection from "@/sections/comparison-section"
import TemplatesShowcase from "@/sections/templates-showcase-section"
import TopButton from "@/components/pages/top-button"
// import AddTemplate from "@/sections/add-template-section"

export default function Page() {
    return (
        <div className="min-h-screen md:space-y-36 space-y-16 relative">
            {/* <AddTemplate /> */}
            <HeroSection />
            <FeaturesSection />
            <TemplatesShowcase />
            <OnboardingSection />
            <TestimonialsSection />
            <PricingSection />
            <ComparisonSection />
            <FAQSection />
            <TopButton />
        </div>
    )
}
