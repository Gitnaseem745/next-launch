"use client"
import { TestimonialSlider } from "@/components/sections/testimonial-slider"
import { siteConfig } from "@/config/siteConfig"

export function TestimonialsSection() {
    const { testimonials } = siteConfig.home.sections;
    
    return (
        <section id="testimonials" className="w-full px-4 md:px-6 lg:px-8 text-text-color">
            <div className="max-w-7xl mx-auto flex flex-col space-y-16 md:space-y-20">
                <div className="text-center max-w-3xl mx-auto">
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">{testimonials.headline}</h1>
                    <p className="text-base md:text-lg text-subtext-color">{testimonials.tagline}</p>
                </div>
                <div className="w-full flex-col testimonials-slider-mask">
                    <TestimonialSlider items={testimonials.testimonials} direction="left" speed="slow" />
                    <TestimonialSlider items={testimonials.testimonials} direction="right" speed="slow" />
                </div>
            </div>
        </section>
    )
}
