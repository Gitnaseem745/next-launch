"use client"

import { useState } from "react"

// Define the props interface for the CountrySelect component
interface CountrySelectProps {
  value: string
  onChange: (value: string) => void
  className?: string
}

// Country codes data - can be expanded with more countries
const countryCodes = [
  { code: "US", label: "US", flag: "🇺🇸" },
  { code: "GB", label: "GB", flag: "🇬🇧" },
  { code: "CA", label: "CA", flag: "🇨🇦" },
  { code: "AU", label: "AU", flag: "🇦🇺" },
]

export function CountrySelect({ value, onChange, className = "" }: CountrySelectProps) {
  // State for dropdown visibility
  const [isOpen, setIsOpen] = useState(false)

  // Find the selected country data
  const selectedCountry = countryCodes.find((country) => country.code === value) || countryCodes[0]

  return (
    <div className={`relative ${className}`}>
      {/* Country selector button */}
      <button
        type="button"
        className="flex items-center justify-center w-full h-full px-2 bg-transparent border-r-0"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{selectedCountry.code}</span>
        <svg
          className="w-4 h-4 ml-1"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Dropdown menu */}
      {isOpen && (
        <div className="absolute z-10 w-full mt-1 bg-background border border-gray-300 rounded-md shadow-lg">
          <ul className="py-1 max-h-60 overflow-auto">
            {countryCodes.map((country) => (
              <li key={country.code}>
                <button
                  type="button"
                  className="flex items-center w-full px-3 py-2 text-left hover:bg-text-color hover:text-background"
                  onClick={() => {
                    onChange(country.code)
                    setIsOpen(false)
                  }}
                >
                  <span className="mr-2">{country.flag}</span>
                  <span>{country.code}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
