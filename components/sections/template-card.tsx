"use client"

import { useState } from "react";
import { capitalize, cn, createTemplateSlug } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { getIcon } from "@/lib/getIcon";
import RazorpayCheckout from "../pages/razorpay-checkout";
import { TemplateCardProps } from "@/types/interfaces";
import PurchaseButton from "@/components/sections/purchase-button";
import Image from "next/image";

export default function TemplateCard({ template, className }: TemplateCardProps) {
    const [showCheckout, setShowCheckout] = useState(false);
    const viewLink = `/templates/${createTemplateSlug(template.title)}`;
    
    const handleSuccess = () => {
        setShowCheckout(false);
        document.body.style.overflow = "auto";
    };

    return (
        <div className={cn(`bg-card-bg min-h-[400px] w-full min-w-full rounded-xl overflow-hidden shadow-lg flex flex-col justify-evenly items-stretch`, className)}>

            {/* thumbnail */}
            <div className="h-48 relative overflow-hidden">
                <Image src={template.thumbnailImage} alt={template.title} width={500} height={700} className="z-0 w-full h-full object-cover" />
            </div>

            {/* title & description */}
            <div className="p-4 space-y-2">
                <div className="flex justify-between items-center gap-4">
                    <h1 className="text-xl md:text-2xl font-bold truncate overflow-hidden whitespace-nowrap w-[60%]">{capitalize(template.title.replace(/-/g, " "))}</h1>
                    <p className="text-sm text-subtext-color truncate overflow-hidden whitespace-nowrap">{capitalize(template.category)}</p>
                </div>
                <p className="text-sm text-subtext-color line-clamp-3">{template.description}</p>
            </div>

            {/* techStack & currency */}
            <div className="flex justify-between items-center px-4 py-2">
                <div className="flex gap-2 items-center text-text-color">
                    {template.techStack?.map((tech, i) => (
                        getIcon(tech, i)
                    ))}
                </div>
                <p className="text-base text-text-color font-semibold">{template.isFree ? "Free" : template.price} {template.isFree ? "" : template.currency}</p>
            </div>

            {/* tags */}
            <div className="flex gap-2 items-center text-text-color px-4 py-2 flex-wrap">
                <p className="text-sm text-text-color/80 font-semibold">Tags:</p>
                {template.tags?.map((tag, i) => (
                    <p key={i} className="text-sm text-subtext-color -mr-1">{capitalize(tag)}{i < template.tags.length - 1 && ","}</p>
                ))}
            </div>

            {/* buttons */}
            <div className="flex justify-between gap-2 p-4 max-sm:flex-col">
                <Link className="max-sm:w-full" href={viewLink}>
                    <Button variant="outline" className="w-full"> View Template </Button>
                </Link>
                <PurchaseButton template={template} setShowCheckout={setShowCheckout} />
            </div>

            {/* checkout */}
            {showCheckout && (
                <RazorpayCheckout
                    template={template}
                    onSuccess={handleSuccess}
                    onError={handleSuccess}
                />
            )}
        </div>
    )
}
