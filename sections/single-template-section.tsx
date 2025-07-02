"use client";
import { Button } from "@/components/ui/button";
import RazorpayCheckout from "@/components/pages/razorpay-checkout";
import { capitalize, handleWindowOpen } from "@/lib/utils";
import { useEffect, useState } from "react";
import PurchaseButton from "@/components/sections/purchase-button";
import { Template } from "@/types/interfaces";
import Image from "next/image";

export default function SingleTemplateSection({ template }: { template: Template }) {
    const [showCheckout, setShowCheckout] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setTimeout(() => setIsLoading(false), 5000);
    },[])

    const isGif: boolean = template.thumbnailGif.includes('.gif');
    return (
        <div className="w-full flex flex-col-reverse sm:flex-col xl:flex-row gap-2 gap-y-10 justify-between items-stretch 2xl:items-center p-2">
            <div className="w-full h-full xl:w-[40%] space-y-6 flex flex-col">

                <h3 className="text-lg lg:text-xl font-semibold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    {capitalize(template.category)} Template
                </h3>

                <h1 className="text-3xl font-semibold">
                    {capitalize(template.title)}
                </h1>

                <p className="text-subtext-color">
                    {template.description}
                </p>

                <p>
                    <strong>Price:</strong> {template.isFree ? "Free" : template.price} {template.isFree ? "" : template.currency}
                </p>

                <div className="flex items-center space-x-2">
                    <strong>Author:</strong>
                    <p>{template.author.name}</p>

                    <Image src={template.author.image} width={30} height={30} alt={template.author.name} className="rounded-full border-border-color border-2 shadow-sm" />
                </div>

                <div className="flex gap-4">
                    <Button onClick={() => handleWindowOpen(template.previewURL)} variant="outline">View Demo</Button>
                    <PurchaseButton template={template} setShowCheckout={setShowCheckout} />
                </div>
            </div>

            <div className="w-full xl:w-[60%] max-md:aspect-video xl:aspect-video overflow-hidden shadow-lg shrink-0">
                {isGif ? (
                    <Image unoptimized src={template.thumbnailGif} alt={template.title} width={300} height={700} className="rounded-lg w-full h-full object-cover shrink-0" priority />
                ) : (
                    isLoading ? <p className="text-center content-center h-full">Video is Loading...</p> : <video src={template.thumbnailGif} width={300} height={700} autoPlay loop muted className="rounded-lg w-full h-full object-cover shrink-0" /> 
                )}
            </div>
            {showCheckout && (
                <RazorpayCheckout
                    template={template}
                    onSuccess={() => setShowCheckout(false)}
                    onError={() => setShowCheckout(false)}
                />
            )}
        </div>
    )
}
