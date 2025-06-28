import PricingCard from "@/components/sections/pricing-card";
import { PaymentMethods } from "@/components/sections/payment-methods";
import { siteConfig } from "@/config/siteConfig";

export function PricingSection() {
    const { pricing } = siteConfig.home.sections;

    return (
        <div id="pricing" className="w-full text-text-color px-4">
            <div className="max-w-7xl mx-auto text-center">
                <h1 className="text-5xl font-bold mb-4 max-sm:text-3xl text-heading-color">
                    {pricing.headline}
                </h1>
                <p className="text-subtext-color text-lg mb-12 max-w-2xl mx-auto">
                    {pricing.tagline}
                </p>

                {/* Pricing Grid */}
                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto max-sm:px-4">
                    {pricing.plans.map((plan, i) => (
                        <PricingCard key={i} {...plan} />
                    ))}
                </div>

                {/* Supported Payment Methods */}
                <PaymentMethods />
            </div>
        </div>
    );
}
