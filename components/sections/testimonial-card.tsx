import Image from "next/image"

interface TestimonialCardProps {
    logo?: string
    title: string
    highlightedText: string
    remainingText: string
    quote: string
    author: {
      name: string
      role: string
      avatar: string
    }
  }

  export default function TestimonialCard({
    logo = "TERAKEET",
    title = "One small change allowed",
    highlightedText = "Terakeet to fix 70% of their",
    remainingText = "technical debt",
    quote = "Linking maintenance issues to code was exactly what we were looking for. We've now fixed 70% of our technical issues.",
    author = {
      name: "Breno da Mata",
      role: "Senior Software Developer at Terakeet",
      avatar: "/logos/fallback-testimonial.avif",
    },
  }: TestimonialCardProps) {
    return (
        <div className="w-[250px] h-[335px] mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-card-bg hover:bg-neutral-600/5 transition-colors duration-300 backdrop-blur-xl backdrop-filter p-4 shadow-sm border border-gray-800/25">
          <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 absolute top-0 right-0 blur-3xl"></div>

          {/* Logo */}
          <div className="text-subtext-color font-semibold tracking-wider text-xs mb-4">{logo}</div>

          {/* Title */}
          <h2 className="text-xl font-light text-subtext-color mb-3 leading-snug">
            {title} <span className="font-normal text-text-color">{highlightedText}</span> {remainingText}
          </h2>

          {/* Call to Action */}
          <a href="#" className="inline-flex items-center text-subtext-color hover:text-white transition-colors text-xs">
            Read Case Study
            <svg className="ml-1 w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>

          {/* Line */}
          <hr className="w-full my-3 text-neutral-600 opacity-10" />

          {/* Quote */}
          <blockquote className="text-subtext-color text-sm mb-3 truncate">{`"${quote}"`}</blockquote>

          {/* Author */}
          <div className="flex items-center">
            <Image src={author.avatar || "/placeholder.svg"} alt={author.name} width={100} height={100} className="w-8 h-8 rounded-md mr-3" />
            <div>
              <div className="text-subtext-color font-medium text-sm">{author.name}</div>
              <div className="text-subtext-color text-xs">{author.role}</div>
            </div>
          </div>
        </div>
      </div>

    )
  }
