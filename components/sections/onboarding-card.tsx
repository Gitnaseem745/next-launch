'use client';

import { cn } from "@/lib/utils";
import Image from "next/image";
import type React from "react";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { onboardingVariant } from "@/animations";

interface OnboardingCardProps {
    step?: number;
    title: string;
    description: string;
    img?: string;
    mockup?: ReactNode;
    className?: string;
    i: number;
}

export function OnboardingCard({ title, description, img, mockup, className, i }: OnboardingCardProps) {
    return (
        <motion.div
            variants={onboardingVariant}
            initial="hidden"
            whileInView="inView"
            exit="exit"
            custom={i}
            viewport={{ once: true, amount: 0.1 }}
            className={cn(
                "relative w-full max-w-[350px] flex flex-col items-stretch overflow-hidden rounded-xl p-8 space-y-4",
                "bg-card-bg shadow-lg border border-white/10",
                "border border-border-color backdrop-blur-xl",
                className,
            )}
        >
            <div className="flex items-center justify-start gap-2">
                <h2 className="text-xl font-semibold text-heading-color">{title}</h2>
            </div>

            <div className="flex-1 aspect-video w-full min-h-[200px] overflow-hidden flex items-center justify-center steps-card-para-mask pointer-events-none">
                {mockup ? (
                    <div className="w-full h-full flex items-center justify-center opacity-70">
                        <div className="transform scale-[0.90] origin-center w-[285%] h-[285%] flex items-center justify-center">
                            {mockup}
                        </div>
                    </div>
                ) : img ? (
                    <Image
                        src={img || "/placeholder.svg"}
                        alt={title}
                        width={1050}
                        height={200}
                        className="w-full h-full object-contain"
                    />
                ) : null}
            </div>

            <p className="text-lg text-subtext-color">{description}</p>
        </motion.div>
    );
}

export const videoCard = ({ img }: { img: string }) => {
    return (
        <div className="aspect-video w-full max-h-[200px] overflow-hidden bg-gradient-to-b from-purple-900/30 to-purple-900/10 shadow-lg border border-border-color pointer-events-none">
            <Image
                src={img || "/placeholder.svg"}
                alt="preview"
                width={350}
                height={200}
                className="w-full h-full object-cover"
            />
        </div>
    );
};
