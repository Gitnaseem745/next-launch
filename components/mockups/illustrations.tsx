"use client"

import { motion } from "framer-motion"
import { FaCreditCard, FaDownload } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { Check } from 'lucide-react';
import { useState } from 'react';

export default function TemplatesMock() {
    const [selectedTemplate, setSelectedTemplate] = useState<number | null>(null);

    // Mockup data for templates
    const templates = [
        { id: 1, name: "Portfolio", color: "bg-gradient-to-br from-purple-50 to-indigo-100" },
        { id: 2, name: "Agency", color: "bg-gradient-to-br from-blue-50 to-cyan-100" },
        { id: 3, name: "Blog", color: "bg-gradient-to-br from-pink-50 to-rose-100" },
        { id: 4, name: "Ecommerce", color: "bg-gradient-to-br from-amber-50 to-orange-100" },
      ]

    return (
        <div className="grid grid-cols-2 gap-3 w-full">
        {templates.map((template) => (
          <motion.div
            key={template.id}
            className={`${template.color} rounded-lg p-3 cursor-pointer relative overflow-hidden transition-all duration-200 ${selectedTemplate === template.id ? "ring-2 ring-blue-500 ring-offset-2" : "hover:scale-105"}`}
            onClick={() => setSelectedTemplate(template.id)}
            whileHover={{ y: -5 }}
          >
            <div className="h-10 flex flex-col justify-between">
              <div className="w-full flex justify-end">
                {selectedTemplate === template.id && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="bg-blue-500 rounded-full p-0.5"
                  >
                    <Check className="h-3 w-3 text-white" />
                  </motion.div>
                )}
              </div>
              <div className="text-sm font-medium text-gray-800">{template.name}</div>
            </div>

            <div className="mt-2 space-y-1">
              <div className="h-1 bg-gray-300 bg-opacity-40 rounded-full w-3/4" />
              <div className="h-1 bg-gray-300 bg-opacity-40 rounded-full w-1/2" />
            </div>
          </motion.div>
        ))}
      </div>
    )
}

export const HostVercel = () => (
    <div className="relative w-full h-full flex items-center justify-center">
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="sm:w-[70%] w-full h-[70%] bg-gray-900 rounded-xl border border-gray-800 overflow-hidden shadow-lg"
        >
            <div className="p-4 space-y-4">
                <div className="flex justify-center">
                    <motion.svg
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="white"
                    >
                        <path d="M12 2L2 19.7778H22L12 2Z" />
                    </motion.svg>
                </div>

                <div className="flex justify-center">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="h-4 w-24 bg-gray-800 rounded-full"
                    />
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="flex justify-center items-center space-x-2"
                >
                    <motion.div
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{
                            scale: 1,
                            opacity: 1,
                            boxShadow: [
                                "0px 0px 0px rgba(255, 255, 255, 0)",
                                "0px 0px 10px rgba(255, 255, 255, 0.3)",
                                "0px 0px 0px rgba(255, 255, 255, 0)",
                            ],
                        }}
                        transition={{
                            delay: 0.7,
                            boxShadow: {
                                repeat: Number.POSITIVE_INFINITY,
                                duration: 2,
                                repeatDelay: 1,
                            },
                        }}
                        className="h-3 w-3 rounded-full bg-green-500"
                    />
                    <div className="text-xs text-white">Deployed</div>
                </motion.div>

                <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ delay: 0.8, duration: 1.5 }}
                    className="h-1 bg-gradient-to-r from-gray-800 via-white to-gray-800"
                />

                <div
                    className="flex justify-center"
                >
                    <div className="px-3 py-1 rounded-full border border-white/20 text-xs text-white flex items-center">
                        <span className="mr-1">Production</span>
                        <span className="h-1.5 w-1.5 rounded-full bg-green-500"></span>
                    </div>
                </div>
            </div>
        </motion.div>
    </div>
)


export const HostGithub = () => (
  <div className="relative w-full h-full flex items-center justify-center">
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.2 }}
      className="w-full h-[70%] bg-gray-900 rounded-xl border border-gray-800 overflow-hidden shadow-lg"
    >
      <div className="p-4 space-y-4">

        {/* GitHub Icon */}
        <div className="flex justify-center">
          <motion.div
            initial={{ opacity: 0, rotate: -10 }}
            animate={{ opacity: 1, rotate: 0 }}
            transition={{ delay: 0.5 }}
            className="text-white text-2xl"
          >
            <FaGithub />
          </motion.div>
        </div>

        {/* Simulated Git Command */}
        <div className="flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="h-5 w-48 bg-gray-800 rounded-full flex items-center justify-center text-xs text-white"
          >
            {/* git push origin main */}
          </motion.div>
        </div>

        {/* Status */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex justify-center items-center space-x-2"
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{
              scale: 1,
              opacity: 1,
              boxShadow: [
                "0px 0px 0px rgba(34,197,94, 0)",
                "0px 0px 10px rgba(34,197,94, 0.4)",
                "0px 0px 0px rgba(34,197,94, 0)",
              ],
            }}
            transition={{
              delay: 0.8,
              boxShadow: {
                repeat: Number.POSITIVE_INFINITY,
                duration: 2,
                repeatDelay: 1,
              },
            }}
            className="h-3 w-3 rounded-full bg-green-500"
          />
          <div className="text-xs text-white">Pushed</div>
        </motion.div>

        {/* Progress Bar */}
        <motion.div
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ delay: 0.9, duration: 1.5 }}
          className="h-1 bg-gradient-to-r from-gray-800 via-green-400 to-gray-800"
        />

        {/* Environment */}
        <div
          className="flex justify-center"
        >
          <div className="px-3 py-1 rounded-full border border-white/20 text-xs text-white flex items-center">
            <span className="mr-1">Main Branch</span>
            <span className="h-1.5 w-1.5 rounded-full bg-green-500"></span>
          </div>
        </div>
      </div>
    </motion.div>
  </div>
);


export const DownloadTemplate = () => (
  <div className="relative w-full h-full flex items-center justify-center">
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.2 }}
      className="w-full h-[70%] bg-gray-900 rounded-xl border border-gray-800 overflow-hidden shadow-lg"
    >
      <div className="p-4 space-y-4">
        {/* Credit Card Icon */}
        <div className="flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="text-white text-2xl"
          >
            <FaCreditCard />
          </motion.div>
        </div>

        {/* Payment Processing Bar */}
        {/* <motion.div
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ delay: 0.4, duration: 1.5 }}
          className="h-2 bg-gradient-to-r from-yellow-400 via-green-500 to-yellow-400 rounded-full"
        /> */}

        {/* Payment Status */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex justify-center items-center space-x-2"
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{
              scale: 1,
              opacity: 1,
              boxShadow: [
                "0px 0px 0px rgba(250,204,21, 0)",
                "0px 0px 10px rgba(250,204,21, 0.4)",
                "0px 0px 0px rgba(250,204,21, 0)",
              ],
            }}
            transition={{
              delay: 0.8,
              boxShadow: {
                repeat: Number.POSITIVE_INFINITY,
                duration: 2,
                repeatDelay: 1,
              },
            }}
            className="h-3 w-3 rounded-full bg-green-400"
          />
          <div className="text-xs text-white">Payment Successful</div>
        </motion.div>

        {/* Download Button Skeleton */}
        <div className="flex justify-center mt-2">
          <motion.div
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex items-center px-4 py-2 rounded-md bg-green-600 text-white text-sm shadow hover:bg-green-700 cursor-pointer"
          >
            <FaDownload className="mr-2" />
            Download Template
          </motion.div>
        </div>

        {/* Environment Tag */}
        <div
          className="flex justify-center"
        >
          <div className="px-3 py-1 rounded-full border border-white/20 text-xs text-white flex items-center">
            <span className="mr-1">License: Permanent</span>
            <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
          </div>
        </div>
      </div>
    </motion.div>
  </div>
);


export const EditConfig = () => (
  <div className="relative w-full h-full flex items-center justify-center">
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.2 }}
      className="w-full h-[200px] no-scrollbar bg-[#1e1e1e] rounded-xl border border-gray-800 shadow-lg overflow-y-auto"
    >
      {/* Editor Header */}
      <div className="px-4 py-3 border-b border-gray-700 bg-[#2d2d2d] flex items-center space-x-2">
        <span className="h-3 w-3 rounded-full bg-red-500" />
        <span className="h-3 w-3 rounded-full bg-yellow-500" />
        <span className="h-3 w-3 rounded-full bg-green-500" />
      </div>

      {/* Code Preview */}
      <div className="p-4 font-mono text-sm text-gray-100 space-y-1">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
          <span className="text-purple-400">export const</span>{" "}
          <span className="text-green-400">siteConfig</span> = {"{"}
        </motion.div>

        {[
          [`name`, `"site-name"`, `// Site Name`],
          [`title`, `"site-name"`, `// Site Name with Tagline (Ex: SiteName - The Example Site)`],
          [`description`, `"site-tagline"`, `// Short Description`],
          [`url`, `"https://your-site.com"`, `// Live Site URL (for SEO)`],
          [`logo`, `"/logo.png"`, `// Site Logo`],
          [`ogImage`, `"/og-image.png"`, `// Open Graph Image (SEO & SERP)`],
          [`author`, `"Your Name"`, `// Developer/Creator Name`],
          [`twitterHandle`, `"@your-handle"`, `// Twitter Username`],
          [`keywords`, `["keyword-1", "keyword-2"]`, `// SEO Keywords`],
          [`themes`, `["light", "dark"]`, `// Available Themes`],
          [`defaultTheme`, `"light"`, `// Default Applied Theme`],
        ].map(([key, value, comment], idx) => (
          <motion.div
            key={key}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35 + idx * 0.05 }}
            className="pl-4 flex items-start gap-2"
          >
            <span className="text-yellow-400">{key}</span>
            <span className="text-white">:</span>
            <span className="text-pink-400">{value}</span>
            {/* <span className="text-gray-500">{comment}</span> */}
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.95 }}
        >
          {"};"}
        </motion.div>
      </div>
    </motion.div>
  </div>
);
