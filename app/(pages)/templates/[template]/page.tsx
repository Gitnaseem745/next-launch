"use client"

import SingleTemplateSection from "@/sections/single-template-section";
import { useTemplateStore } from "@/store/templateStore";
import { TemplateDetails } from "@/sections/template-details";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { getCurrentTemplate } from "@/lib/utils";

export default function TemplatePage({ params }: { params: Promise<{ template: string }> }) {
    const resolvedParams = React.use(params);
    const templateName = decodeURIComponent(resolvedParams.template);
    const { templates } = useTemplateStore();
    const template = getCurrentTemplate(templates, templateName);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setTimeout(() => setIsLoading(false), 2000);
    }, [])

    // Show loading state while user data is loading
    if (isLoading && !template) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-text-color"></div>
            </div>
        );
    }

    if (!template) {
        return (
            <div className="container mx-auto min-h-screen px-4 md:px-6 lg:px-8 mt-8 flex flex-col items-center justify-center gap-4">
                <h1 className="text-2xl font-semibold">Template not found</h1>
                <p className="text-subtext-color">The template you&apos;re looking for doesn&apos;t exist.</p>
                <Link href="/templates">
                    <Button variant="secondary">Browse Templates</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto min-h-screen px-4 md:px-6 lg:px-8 mt-8 space-y-16">
            <SingleTemplateSection template={template} />
            <TemplateDetails template={template} />
        </div>
    );
}
