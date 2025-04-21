'use client'
import { cn } from "@/lib/utils";
import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";

interface FeatureCardProps {
    heading: string;
    text: string;
    img: string;
    video?: string;
    className?: string;
    mockupSize: string;
    mockupPosition: string;
}

export default function FeatureCard({
    heading,
    text,
    img,
    video,
    className,
    mockupSize,
    mockupPosition,
}: FeatureCardProps) {
    const [hovered, setHovered] = useState(false);

    return (
        <div
            className={cn(
                "w-full min-h-[450px] max-sm:min-h-[390px] rounded-xl shadow-lg p-6 md:p-8 flex flex-col bg-card-bg hover:cursor-none backdrop-blur-xl border border-border-color gap-6 relative overflow-hidden pointer-events-none",
                className
            )}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onTouchStart={() => setHovered(true)}
            onTouchEnd={() => setHovered(false)}
        >
            <div className="w-10 h-10 bg-gradient-to-r from-purple-400 to-pink-400 absolute top-0 right-0 blur-3xl"></div>

            <motion.div
                className="space-y-4 z-10 relative pointer-events-none"
                initial={{ opacity: 1 }}
                animate={{ opacity: hovered ? 0 : 1 }}
                transition={{ duration: 0.3 }}
            >
                <h1 className="text-2xl font-semibold text-heading-color">{heading}</h1>
                <p className="text-sm md:text-base text-subtext-color leading-relaxed">{text}</p>
            </motion.div>

            <motion.div
                className={cn("absolute", mockupSize, mockupPosition)}
                initial={{ opacity: 1 }}
                animate={{ opacity: hovered ? 0 : 1 }}
                transition={{ duration: 0.3 }}
            >
                <Image
                    src={img}
                    alt={heading}
                    width={400}
                    height={400}
                    className="w-full h-full object-contain "
                />
            </motion.div>

            <motion.video
                className={cn("absolute w-full h-full object-cover left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2")}
                src={video}
                autoPlay
                loop
                muted
                playsInline
                initial={{ opacity: 0 }}
                animate={{ opacity: hovered ? 1 : 0 }}
                transition={{ duration: 0.3 }}
            />
        </div>
    );
}
