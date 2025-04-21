'use client';

import { showcaseChild, showcaseContainer } from "@/animations";
import { ShowcaseTemplateCard } from "@/components/sections/showcase-template-card";
import { siteConfig } from "@/config/siteConfig";
import { useTemplateStore } from "@/store/templateStore";
import { motion } from "framer-motion";


export default function TemplatesShowcase() {
    const { showcase } = siteConfig.home.sections;
    const { templates } = useTemplateStore();

    return (
        <section id="showcase" className="container mx-auto px-4">
            <div className="space-y-16">
                <div className="text-center space-y-4 max-w-2xl mx-auto">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                        {showcase.headline}
                    </h2>
                    <p className="text-subtext-color">
                        {showcase.tagline}
                    </p>
                </div>
                
                <motion.div variants={showcaseContainer} initial='hidden' whileInView='visible' viewport={{ once: true, amount: 0.4}} exit='exit' className="space-y-12 max-w-screen-xl mx-auto">
                    {templates.slice(0, 4).map((template, index) => (
                        <motion.div variants={showcaseChild} className="w-full" key={index} >
                        <ShowcaseTemplateCard {...{...template, videoSrc: template.thumbnailGif}} />
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
