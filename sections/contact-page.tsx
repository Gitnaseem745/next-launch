import { siteConfig } from "@/config/siteConfig"
import { ContactForm } from "@/components/sections/contact-form"
import { ContactInfo } from "@/components/sections/contact-info"

// Define the props interface for the ContactPage component
interface ContactPageProps {
  className?: string
  onSubmit?: (formData: FormData) => void
}

export function ContactPage({ className = "", onSubmit }: ContactPageProps) {
    const { contact } = siteConfig;
  return (
    <div className={`w-full max-w-7xl mx-auto px-4 ${className}`}>
      {/* Main heading and description - centered on mobile, left-aligned on desktop */}
      <div className="text-center mb-12 space-y-4">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-text-color">
            {contact.headline}
        </h1>
        <p className="text-subtext-color max-w-2xl mx-auto">
            {contact.tagline}
        </p>
      </div>

      {/* Two-column layout on desktop, single column on mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Contact form - takes up 2/3 of the space on desktop */}
        <div className="lg:col-span-2">
          <ContactForm onSubmit={onSubmit} />
        </div>

        {/* Contact information - takes up 1/3 of the space on desktop */}
        <div className="lg:col-span-1">
          <ContactInfo />
        </div>
      </div>
    </div>
  )
}
