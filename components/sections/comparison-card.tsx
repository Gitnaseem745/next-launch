'use client';

import { Check, X } from "lucide-react"
import { motion } from 'framer-motion';
import { comparisonVariant } from "@/animations";

interface Feature {
  name: string
  description: string
}

interface ComparisonCardProps {
  title: string
  subtitle: string
  features: Feature[]
  isPositive: boolean
}



export function ComparisonCard({ title, subtitle, features, isPositive }: ComparisonCardProps) {
  const Icon = isPositive ? Check : X
  const iconColorClass = isPositive ? "text-green-500" : "text-red-500"
  const bgColorClass = isPositive ? "bg-green-100" : "bg-red-100"

  return (
    <motion.div variants={comparisonVariant} initial='hidden' whileInView='inView' viewport={{once: true, amount: 0.1}} custom={isPositive} className="relative space-y-6 rounded-xl bg-card-bg p-8 shadow-lg border-border-color border">
      <div className="space-y-2">
        <h3 className="text-2xl font-bold text-heading-color">{title}</h3>
        <p className="text-subtext-color">{subtitle}</p>
      </div>
      <ul className="space-y-4">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-4">
            <div className={`flex min-h-6 min-w-6 items-center justify-center rounded-full ${bgColorClass}`}>
              <Icon className={`h-4 w-4 ${iconColorClass}`} />
            </div>
            <div className="space-y-1">
              <p className="font-medium leading-none text-heading-color">{feature.name}</p>
              <p className="text-sm text-subtext-color">{feature.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}
