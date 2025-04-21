"use client"
import TemplateCard from "@/components/sections/template-card";
import FilterButton from "@/components/pages/filter-button";
import { useTemplateStore } from "@/store/templateStore";
import { siteConfig } from "@/config/siteConfig";
import { useEffect, useState } from "react";
import { motion } from 'framer-motion';
import { templatesContainer, templateVariant } from "@/animations";


export default function TemplatesPage() {
    const { title } = siteConfig.templates.sections.header;
    const { templates } = useTemplateStore();
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => { setTimeout(() => setIsLoading(false), 200)}, []);

    if(isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-text-color"></div>
            </div>
        );
    }
    
    return (
        <div className="container mx-auto min-h-screen px-4 md:px-6 lg:px-8 my-20 max-sm:my-10 space-y-10">
            <div className="w-full flex justify-between items-center p-2">
                <h1 className="text-xl md:text-3xl font-semibold">{title}</h1>
                <FilterButton />
            </div>
            <motion.div variants={templatesContainer} initial='hidden' animate='visible' exit='exit' className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-8 justify-items-center p-4">
                {templates.map((template, index) => (
                         <motion.div variants={templateVariant} className="w-full" key={`template-${index+1}`} >
                            <TemplateCard template={template} />
                         </motion.div>
                ))}
            </motion.div>
        </div>
    )
}
