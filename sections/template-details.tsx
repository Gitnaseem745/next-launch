import { Template } from "@/types/interfaces";
import { capitalize, formatDate } from "@/lib/utils";

export function TemplateDetails({ template }: { template: Template}) {
    const templateFields = [
        {
            title: "Files Included",
            value: template.filesIncluded || [
                "Source Files",
                "Documentation",
                "Assets",
                "Setup Guide",
                "Support Files"
            ]
        },
        {
            title: "Tech Stack",
            value: template.techStack.map((t) => capitalize(t)) || [
                "Nextjs",
                "Tailwind",
                "TypeScript",
                "Framer-Motion"
            ]
        },
        {
            title: "Tags",
            value: template.tags.map((t) => capitalize(t)) || [
                "Nextjs",
                "Modern",
                "Responsive",
                "Landing",
            ]
        },
        {
            title: "License",
            value: capitalize(template.license) || "Standard License"
        },
        {
            title: "Category",
            value: capitalize(template.category)
        },
        {
            title: "Author",
            value: capitalize(template.author?.name) || "NextLaunch"
        },
        {
            title: "Created",
            value: formatDate(new Date(template.createdAt))
        },
        {
            title: "Last Updated",
            value: formatDate(new Date(template.updatedAt))
        }
    ].filter(field => field.value); // Only show fields that have values

    const details = [
        {
            title: "What is this?",
            description: template.description
        },
        {
            title: "Who is this for?",
            description: "Developers and businesses looking for high-quality, ready-to-use templates."
        },
        {
            title: "Why should I use this?",
            description: [
                "Professional design and code quality",
                "Regular updates and improvements",
                "Responsive and accessible",
                "Easy to customize",
                "Comprehensive documentation",
                "Premium support"
            ]
        },
        {
            title: "Features",
            description: template.features || [
                "Responsive Design",
                "Dark Mode Support",
                "SEO Optimized",
                "Performance Optimized",
                "Clean Code",
                "Documentation"
            ]
        },
        {
            title: "Template Sections",
            description: template.sections?.map((s) => s + " Section") || [
                    "Header Section",
                    "Hero Section",
                    "Features Section",
                    "Pricing Section",
                    "FAQ Section",
                    "Contact Section",
                    "Footer Section"
                ]
        }
    ];

    return (
        <>
            {/* Template Details Section */}
            <section className="w-full">
                <h2 className="text-2xl md:text-3xl font-semibold text-text-color mb-8">Additional Details</h2>
                <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 md:gap-12">
                    {templateFields.map((field) => (
                        <div key={field.title} className="space-y-4">
                            <h3 className="text-lg font-medium text-text-color">
                                {field.title}
                            </h3>
                            {Array.isArray(field.value) ? (
                                <ul className="space-y-2 text-subtext-color text-base">
                                    {field.value.map((item, index) => (
                                        <li key={index} className="flex items-start gap-2">
                                            <span className="text-badge-color mt-1">•</span>
                                            <span className="leading-relaxed">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-subtext-color text-base leading-relaxed">
                                    {field.value}
                                </p>
                            )}
                        </div>
                    ))}
                </div>
            </section>

            {/* Main Details Section */}
            <section className="w-full">
                <div className="container mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16">
                        {details.map((detail) => (
                            <div 
                                key={detail.title} 
                                className="group space-y-6"
                            >
                                <h2 className="text-2xl md:text-3xl font-semibold text-text-color">
                                    {detail.title}
                                </h2>
                                {Array.isArray(detail.description) ? (
                                    <ul className="space-y-3 text-subtext-color text-base md:text-lg">
                                        {detail.description.map((item, index) => (
                                            <li key={index} className="flex items-start gap-2">
                                                <span className="text-badge-color mt-1.5">•</span>
                                                <span className="leading-relaxed">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="text-subtext-color text-base md:text-lg leading-relaxed">
                                        {detail.description}
                                    </p>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
} 
