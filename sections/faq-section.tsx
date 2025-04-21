"use client"

import { useState } from "react"
import FAQItem from "@/components/sections/faq-item"
import { siteConfig } from "@/config/siteConfig"
import { motion } from "framer-motion"
import { faqContainer, faqVariant } from "@/animations"

export default function FAQSection() {
    const { faq } = siteConfig.home.sections;
    const [activeCategory, setActiveCategory] = useState("general");
    const [key, setKey] = useState("general"); // State to manage the active category and key
    
    // Set the initial key to the first category's id
    const handleKey = (id: string) => {
        setActiveCategory(id);
        setKey(id);
    }

    return (
        <section id="faqs" className="container mx-auto">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-text-color">
                        {faq.headline}
                    </h2>
                    <p className="max-w-[700px] text-subtext-color md:text-lg/relaxed">
                        {faq.tagline}{" "}
                    </p>
                </div>

                <div className="mt-8 flex flex-wrap justify-center gap-2">
                    {faq.categories.map((category) => (
                        <button
                            key={category.id}
                            onClick={() => handleKey(category.id)}
                            className={`rounded-full px-6 py-2 text-sm transition-colors ${activeCategory === category.id
                                    ? "bg-text-color text-background"
                                    : "bg-badge-color text-subtext-color hover:bg-text-color hover:text-background"
                                }`}
                        >
                            {category.label}
                        </button>
                    ))}
                </div>

                <motion.div key={key} variants={faqContainer} initial='hidden' whileInView='visible' viewport={{ once: true, amount: 0.3}} exit='exit' className="mt-12 max-w-3xl mx-auto">
                    {faq.faqs[activeCategory]?.map((faq, index) => (
                        <motion.div variants={faqVariant} className="w-full" key={index}>
                        <FAQItem question={faq.question} answer={faq.answer} Icon={faq.icon} />
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
