"use client"

import type React from "react"

import { JSX, useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"

interface FAQItemProps {
  question: string
  answer: string
  Icon: JSX.Element
}

export default function FAQItem({ question, answer, Icon }: FAQItemProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="border-b border-border-color">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between py-6 text-left transition-all hover:text-subtext-color"
      >
        <div className="flex items-center gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-badge-color">
            <Icon className="h-5 w-5" />
          </div>
          <span className="text-base font-medium">{question}</span>
        </div>
        {isOpen ? <ChevronUp className="h-5 w-5 text-subtext-color" /> : <ChevronDown className="h-5 w-5 text-gray-500" />}
      </button>
      {isOpen && (
        <div className="pb-6 pl-14">
          <p className="text-subtext-color">{answer}</p>
        </div>
      )}
    </div>
  )
}
