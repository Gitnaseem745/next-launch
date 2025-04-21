"use client"

import { useState, type FormEvent } from "react"
import { ServiceCheckbox } from "../ui/service-checkbox"
import { siteConfig } from "@/config/siteConfig"
import { useUser } from "@clerk/nextjs"
import { motion } from "framer-motion"
import { formFieldsVariants } from "@/animations"



interface ContactFormProps {
  className?: string
}

export function ContactForm({ className = "" }: ContactFormProps) {
  const { user } = useUser();
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [message, setMessage] = useState("")
  const [selectedTopics, setSelectedTopics] = useState<string[]>([])
  const [loading, setLoading] = useState(false)

  const { services } = siteConfig.contact.form

  const toggleService = (serviceId: string) => {
    setSelectedTopics((prev) =>
      prev.includes(serviceId) ? prev.filter((id) => id !== serviceId) : [...prev, serviceId],
    )
  }
  
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    
    if (!user) {
      alert("Please log in to send a message.")
      setLoading(false)
      console.error("User not found")
      return
    }

    try {
      const payload = {
        name: `${firstName} ${lastName}`,
        email,
        number: phone,
        message,
        topics: selectedTopics,
      }
      
      const res = await fetch("/api/send-mail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      const data = await res.json()

      if (!res.ok) throw new Error(data.message || "Something went wrong")

    //   console.log(payload)

      // Reset form
      setFirstName("")
      setLastName("")
      setEmail("")
      setPhone("")
      setMessage("")
      setSelectedTopics([])
    } catch (error) {
      console.log(error || "Failed to send message")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className={`max-w-lg ${className} mx-auto`}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <motion.div variants={formFieldsVariants} initial="hidden" whileInView="inView" exit="exit" viewport={{ once: true, amount: 0.2 }} custom={1} className="flex flex-col gap-2">
          <label htmlFor="first-name" className="text-sm font-medium text-text-color">
            First name
          </label>
          <input
            id="first-name"
            type="text"
            placeholder="First name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="w-full px-3 py-2 border border-border-color rounded-md focus:outline-none focus:ring-2 focus:ring-badge-color"
            required
          />
        </motion.div>

        <motion.div variants={formFieldsVariants} initial="hidden" whileInView="inView" exit="exit" viewport={{ once: true, amount: 0.2 }} custom={2} className="flex flex-col gap-2">
          <label htmlFor="last-name" className="text-sm font-medium text-text-color">
            Last name
          </label>
          <input
            id="last-name"
            type="text"
            placeholder="Last name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className="w-full px-3 py-2 border border-border-color rounded-md focus:outline-none focus:ring-2 focus:ring-badge-color"
            required
          />
        </motion.div>
      </div>

      <motion.div variants={formFieldsVariants} initial="hidden" whileInView="inView" exit="exit" viewport={{ once: true, amount: 0.2 }} custom={3} className="flex flex-col gap-2 mb-4">
        <label htmlFor="email" className="text-sm font-medium text-text-color">
          Email
        </label>
        <input
          id="email"
          type="email"
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-3 py-2 border border-border-color rounded-md focus:outline-none focus:ring-2 focus:ring-badge-color"
          required
        />
      </motion.div>

      <motion.div variants={formFieldsVariants} initial="hidden" whileInView="inView" exit="exit" viewport={{ once: true, amount: 0.2 }} custom={4} className="flex flex-col gap-2 mb-4">
        <label htmlFor="phone" className="text-sm font-medium text-text-color">
          Phone number
        </label>
          <input
            id="phone"
            type="tel"
            placeholder="+1 (555) 000-0000"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="flex-1 px-3 py-2 border border-border-color rounded-r-md focus:outline-none focus:ring-2 focus:ring-border-color"
          />
      </motion.div>

      <motion.div variants={formFieldsVariants} initial="hidden" whileInView="inView" exit="exit" viewport={{ once: true, amount: 0.2 }} custom={5} className="flex flex-col gap-2 mb-4">
        <label htmlFor="message" className="text-sm font-medium text-text-color">
          Message
        </label>
        <textarea
          id="message"
          placeholder="Leave us a message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full px-3 py-2 border border-border-color rounded-md focus:outline-none focus:ring-2 focus:ring-badge-color min-h-[120px]"
          required
        />
      </motion.div>

      <motion.div variants={formFieldsVariants} initial="hidden" whileInView="inView" exit="exit" viewport={{ once: true, amount: 0.2 }} custom={6} className="mb-6">
        <p className="text-sm font-medium text-text-color mb-2">Topics</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {services.map((service) => (
            <ServiceCheckbox
              key={service.id}
              id={service.id}
              label={service.label}
              checked={selectedTopics.includes(service.id)}
              onChange={() => toggleService(service.id)}
            />
          ))}
        </div>
      </motion.div>

      <motion.button variants={formFieldsVariants} initial="hidden" whileInView="inView" exit="exit" viewport={{ once: true, amount: 0.2 }} custom={7}
        type="submit"
        disabled={loading}
        className="w-full bg-black text-white py-3 rounded-md hover:bg-gray-800 transition-colors disabled:opacity-50"
      >
        {loading ? "Sending..." : "Send message"}
      </motion.button>
    </form>
  )
}
