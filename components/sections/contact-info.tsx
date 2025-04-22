'use client';

import { formFieldsVariants } from "@/animations"
import { siteConfig } from "@/config/siteConfig"
import Link from "next/link"
import { motion } from "framer-motion"

interface ContactInfoProps {
  className?: string
}

export function ContactInfo({ className = "" }: ContactInfoProps) {
  const sections = siteConfig.contact.info.sections

  return (
    <div className={`space-y-8 ${className} mx-auto`}>
      {/* Chat Section */}
      {sections.chat && <motion.div variants={formFieldsVariants} initial="hidden" whileInView="inView" exit="exit" viewport={{ once: true, amount: 0.2 }} custom={8}>
        <h3 className="text-lg font-semibold mb-2">{sections.chat.headline}</h3>
        <p className="text-subtext-color mb-4">{sections.chat.tagline}</p>
        {sections.chat.options.map((option, idx) => (
          <Link href={option.href} target="_blank" key={idx} className="flex items-center text-link-color hover:text-link-disabled mb-3 pointer-events-none">
            <option.Icon className="w-5 h-5 mr-2" />
            <span>{option.text}</span>
          </Link>
        ))}
      </motion.div>}

      {/* Call Section */}
      {sections.call && <motion.div variants={formFieldsVariants} initial="hidden" whileInView="inView" exit="exit" viewport={{ once: true, amount: 0.2 }} custom={9}>
        <h3 className="text-lg font-semibold mb-2">{sections.call.headline}</h3>
        <p className="text-subtext-color mb-4">{sections.call.tagline}</p>
        {sections.call.numbers.map((item, idx) => (
          <Link
            key={idx}
            href={`tel:${item.number}`}
            
            className="flex items-center text-text-color hover:text-gray-600 mb-3 pointer-events-none"
          >
            <item.Icon className="w-5 h-5 mr-2" />
            <span>{item.number}</span>
          </Link>
        ))}
      </motion.div>}

      {/* Visit Section */}
      {sections.visit && <motion.div variants={formFieldsVariants} initial="hidden" whileInView="inView" exit="exit" viewport={{ once: true, amount: 0.2 }} custom={10}>
        <h3 className="text-lg font-semibold mb-2">{sections.visit.headline}</h3>
        <p className="text-subtext-color mb-4">{sections.visit.tagline}</p>
        {sections.visit.addresses.map((item, idx) => (
          <div key={idx} className="flex items-center text-text-color mb-3">
            <item.Icon className="w-5 h-5 mr-2" />
            <span>{item.address}</span>
          </div>
        ))}
      </motion.div>}
    </div>
  )
}
