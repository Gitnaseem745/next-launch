import { getIcon } from "@/lib/getIcon";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { createTemplateSlug } from "@/lib/utils";


interface ShowcaseTemplateCardProps {
    category: string;
    title: string;
    description: string;
    videoSrc: string;
    techStack: string[];
    previewURL: string;
}

export function ShowcaseTemplateCard({
    category,
    title,
    description,
    videoSrc,
    techStack,
    previewURL
}: ShowcaseTemplateCardProps) {
    const isGif: boolean = videoSrc.includes('.gif');
    return (
        <div
            className="w-full flex max-md:flex-col-reverse justify-between items-center gap-8 p-8 max-sm:p-4 rounded-2xl"
        >
            <div className="flex flex-col gap-6 items-start flex-1">
                <div className="space-y-4">
                    <span className="text-sm font-medium uppercase tracking-wider bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">{category}</span>
                    <h2 className="text-3xl font-bold text-heading-color">{title}</h2>
                    <p className="text-subtext-color leading-relaxed line-clamp-2">{description}</p>
                </div>
                
                <div className="flex gap-4 w-full">
                    <Button 
                        variant="default" 
                        size="lg"
                        className="bg-badge-color text-text-color hover:bg-transparent border border-border-color hover:text-text-color"
                        onClick={() => window.open( previewURL, '_blank')}
                    >
                        Live Preview
                    </Button>
                    <Button 
                        variant="outline" 
                        size="lg"
                        className="hover:bg-badge-color hover:text-text-color"
                        onClick={() => window.open( `/templates/${createTemplateSlug(title)}`, '_blank')}
                    >
                        View Details
                    </Button>
                </div>

                <div className="flex gap-4 items-center text-text-color">
                    {techStack.map((tech, i) => (
                        getIcon(tech, i)
                    ))}
                </div>
            </div>
            
            <div className="w-full max-w-xl aspect-video overflow-hidden rounded-xl border border-border-color shadow-lg">
            {isGif ? (
                    <Image src={videoSrc} alt={title} width={300} height={700} className="rounded-lg w-full h-full object-cover shrink-0" priority />
                ) : (
                    <video src={videoSrc} width={300} height={700} autoPlay loop muted className="rounded-lg w-full h-full object-cover shrink-0" /> 
                )}
            </div>
        </div>
    );
}
