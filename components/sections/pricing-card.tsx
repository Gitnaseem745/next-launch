'use client';

import { motion } from "framer-motion";
import { cn } from '@/lib/utils';
import { Check, X } from 'lucide-react';
import { pricingVariant } from "@/animations";
import Link from "next/link";

interface FeatureProps {
    text: string;
    type: 'positive' | 'negative' | 'limited';
}

interface PricingCardProps {
    type: "active" | "disabled";
    title: string;
    description: string;
    price: string;
    duration?: string;
    buttonText?: string;
    features: FeatureProps[];
    className?: string;
}

export default function PricingCard({ title, description, price, duration, buttonText, features, type, className }: PricingCardProps) {
    return (
        <motion.div variants={pricingVariant} initial='hidden' whileInView='inView' viewport={{ once: true, amount: 0.2 }} custom={type} className={cn(
            "relative backdrop-blur-xl bg-card-bg border rounded-2xl p-8 text-left max-w-[350px] mx-auto",
            type === 'active' ?
                " border-purple-500/30 transform z-10 shadow-md" :
                "border-border-disabled opacity-75",
            className
        )}>
            <div className="relative">

                {/* Title */}
                <h3 className={cn(
                    "text-2xl font-semibold mb-2",
                    type === 'active' ? "bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent" : "text-text-disabled")}>
                    {title}
                </h3>

                {/* Description */}
                <p className={cn(
                    "text-sm mb-6",
                    type === 'active' ? "text-subtext-color" : "text-gray-500",
                )}>
                    {description}
                </p>

                {/* Price */}
                <div className={cn(
                    "text-4xl font-bold mb-6",
                    type === 'active' ? "" : "text-gray-400"
                )}>
                    <span className="text-2xl">$</span>{price}
                    <span className={cn(
                        "text-lg font-normal",
                        type === 'active' ? "text-purple-400 ml-2" : "text-gray-600"
                    )}>{duration}</span>
                </div>

                {/* Button */}
                <button className={cn(
                    "w-full rounded-xl py-3 mb-8 font-medium",
                    type === 'active' ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 transition-all transform" : "bg-gray-700 text-gray-400 cursor-not-allowed opacity-50")} disabled={type === 'disabled'}>
                    <Link href={"/templates/"} >
                        {buttonText}
                    </Link>
                </button>

                {/* Features */}
                <ul className="space-y-4">
                    {features.map((feature, index) => (
                        <Feature key={index} text={feature.text} type={feature.type} />
                    ))}
                </ul>
            </div>
        </motion.div>
    )
}

function Feature({ text, type }: FeatureProps) {
    const iconColor = {
        positive: 'text-purple-600',
        negative: 'text-red-400',
        limited: 'text-gray-500',
    }[type];

    return (
        <li className="flex items-start gap-3">
            <div className="mt-1">
                {type === 'negative' ? <X className={`w-4 h-4 ${iconColor}`} /> : <Check className={`w-4 h-4 ${iconColor}`} />}
            </div>
            <span className={`text-sm ${type === 'positive' ? 'text-subtext-color' : 'text-gray-500'}`}>{text}</span>
        </li>
    );
}
