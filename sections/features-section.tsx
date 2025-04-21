'use client';

import { featuresContainer, featureVariant, } from "@/animations";
import FeatureCard from "@/components/sections/feature-card";
import { siteConfig } from "@/config/siteConfig";
import { motion } from "framer-motion";

export default function FeaturesSection() {
    const { features } = siteConfig.home.sections;

    return (
        <section id="features" className="w-full px-4 md:px-6 lg:px-8 text-text-color">
            <div className="max-w-7xl mx-auto flex flex-col space-y-16 md:space-y-20">
                <div className="text-center max-w-3xl mx-auto">
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                        {features.headline}
                    </h1>
                    <p className="text-base md:text-lg text-subtext-color">
                        {features.tagline}
                    </p>
                </div>

                <motion.div variants={featuresContainer} initial='hidden' whileInView='visible' viewport={{ once: true, amount: 0.3}} exit='exit' className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
                    {features.features.map((feature, i) => (
                        <motion.div
                        variants={featureVariant}
                        className={i === 0 ? "sm:col-span-2 max-sm:col-span-1" : ""}
                        key={i}
                        >
                            <FeatureCard
                            heading={feature.heading}
                            text={feature.text}
                            img={feature.mockup}
                            mockupSize={feature.mockupSize}
                            mockupPosition={feature.mockupPosition}
                            video={feature.video}
                        />
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
