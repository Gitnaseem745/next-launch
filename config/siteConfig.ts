import { siteConfigType } from "@/types/interfaces";
import { BarChart3, CreditCard, Github, HelpCircle, Home, Info, Layout, Linkedin, Mail, MessageSquare, Phone, PlayCircle, SmilePlus, Twitter, Users } from "lucide-react";


export const siteConfig: siteConfigType = {
    title: "NextLaunch",
    description: "Launch high-converting websites instantly—no coding, no stress, just results",
    keywords: "nextjs, tailwindcss, templates, landing page, blog, dashboard, portfolio, framer-motion, animated templates",
    siteUrl: "https://nextlaunch.solarisui.com",
    author: "Naseem Ansari",
    twitterHandle: "@solaris_ui",
    ogImage: "/og-image.png",
    email: "mrnaseem745@gmail.com",
    personalMail: "mrnaseem745@gmail.com",
    linkedin: "https://www.linkedin.com/in/naseem-ansari-25474b269/", 
    twitter: "https://x.com/dev_Naseem", 
    github: "https://github.com/gitnaseem745/",
    themes: ["light", "dark"],
    // themes: ["light", "dark", "forest", "ocean", "sunset", "purple", "coffee", "cyan", "cyberpunk", "midnight", "deep-ocean", "dark-rosewood", "arctic-night", "obsidian-glow", "titanium-steel", "deep-forest", "nocrurnal-gold", "urban-slate"],
    defaultTheme: "light",

    navigation: {
        pages: [
            { name: "Home", link: "/", icon: Home },
            { name: "Templates", link: "/templates", icon: Layout },
            // { name: "Components", link: "https://solarisui.com", icon: Info },
            { name: "Pricing", link: "/pricing", icon: CreditCard },
            { name: "FAQs", link: "/faqs", icon: HelpCircle },
            { name: "Contact", link: "/contact", icon: MessageSquare },
            { name: "Refunds", link: "/cancellations-and-refunds", icon: Info },
        ],
        social: [
            { name: "Twitter", link: "https://x.com/@dev_Naseem", icon: Twitter },
            { name: "GitHub", link: "https://github.com/gitnaseem745", icon: Github },
            { name: "LinkedIn", link: "https://linkedin.com/naseem-ansari-25474b269", icon: Linkedin },
        ],
        buttons: {
            signIn: "Sign In",
            signUp: "Sign Up"
        },
        sidebar: {
            title: "Navigation",
            menus: {
                navigation: "PAGES",
                social: "CONNECT",
            },
            footerText: "Building the future of web development, one template at a time."
        }
    },

    home: {
        sections: {
            hero: {
                alertMessage: "✨ Just Launched: A New Template! →",
                firstHeadline: "Focus on scaling,",
                secondHeadline: "not designing",
                tagline: "Launch high-converting websites instantly—no coding, no stress, just results",
                buttonText: "Get Your Template Now",
                heroVideoUrl: "https://firebasestorage.googleapis.com/v0/b/next-launch-fd63d.firebasestorage.app/o/videos%2Fmockup-hero.mp4?alt=media&token=c2367599-2e68-4052-a27e-d2c047677f36"
            },
            features: {
                headline: "Why Choose Our Next.js Templates?",
                tagline: "Simplify your workflow with powerful, feature-packed templates tailored for modern web development.",
                features: [
                    {
                        heading: "Multiple Pre-Built Themes",
                        text: "Choose from multiple unique, professionally designed themes included with every template. Switch themes instantly to match your project’s vibe.",
                        mockup: "/mock_images/themes.png",
                        mockupSize: "w-[320px] h-[280px] scale-[200%] max-sm:scale-100",
                        mockupPosition: "-bottom-10 left-1/2 -translate-x-1/2",
                    },
                    {
                        heading: "Centralized Customization",
                        text: "Easily manage your entire website’s content and theme settings using a single siteConfig.ts file.",
                        mockup: "/mock_images/siteconfig.png",
                        mockupSize: "w-[300px] h-[200px] scale-125",
                        mockupPosition: "bottom-0 left-[30%]",
                    },
                    {
                        heading: "Seamless Animations",
                        text: "Enhance user experience with Motion-powered smooth animations, transitions, and interactive visual effects.",
                        mockup: "/mock_images/animation-mock.png",
                        mockupSize: "w-[300px] h-[200px] scale-110",
                        mockupPosition: "bottom-10 left-1/2 -translate-x-1/2",
                    },
                    {
                        heading: "Responsive & Modern",
                        text: "Built with a mobile-first approach, ensuring flawless performance across desktops, tablets, and mobile devices.",
                        mockup: "/mock_images/responsive.png",
                        mockupSize: "w-[400px] h-[220px] scale-125",
                        mockupPosition: "-bottom-5 left-1/2 -translate-x-1/2",
                    },
                    {
                        heading: "Optimized for Speed & SEO",
                        text: "Next.js ensures lightning-fast performance with built-in SEO optimizations for higher search rankings.",
                        mockup: "/mock_images/seo.png",
                        mockupSize: "w-[300px] h-[200px] scale-[115%] max-sm:scale-125",
                        mockupPosition: "-bottom-10 left-1/2 -translate-x-1/2",
                    }
                ]
            },
            showcase: {
                headline: "Premium Templates",
                tagline: "Choose from a variety of premium templates designed to meet your project’s unique requirements.",
                templates: [
                    {
                        category: "Landing Page Template",
                        title: "Modern Business Landing",
                        description: "Professional landing page template with dark mode, animations, and comprehensive sections. Perfect for SaaS and business websites.",
                        videoSrc: "/videos/landing-demo.mp4",
                        primaryButton: {
                            label: "Live Preview",
                            href: "/preview/landing"
                        },
                        secondaryButton: {
                            label: "View Details",
                            href: "/templates/landing"
                        },
                        techStack: ["react", "nextjs", "typescript", "tailwind"]
                    },
                    {
                        category: "Dashboard Template",
                        title: "Analytics Dashboard",
                        description: "Full-featured dashboard solution with real-time charts, data visualization, and admin controls.",
                        videoSrc: "/videos/dashboard-demo.mp4",
                        primaryButton: {
                            label: "Live Preview",
                            href: "/preview/dashboard"
                        },
                        secondaryButton: {
                            label: "View Details",
                            href: "/templates/dashboard"
                        },
                        techStack: ["react", "nextjs", "typescript", "tailwind"]
                    },
                    {
                        category: "Portfolio Template",
                        title: "Creative Portfolio",
                        description: "Minimalist portfolio template with smooth animations, project showcases, and contact form integration.",
                        videoSrc: "/videos/portfolio-demo.mp4",
                        primaryButton: {
                            label: "Live Preview",
                            href: "/preview/portfolio"
                        },
                        secondaryButton: {
                            label: "View Details",
                            href: "/templates/portfolio"
                        },
                        techStack: ["react", "nextjs", "tailwind", "typescript", "supabase"]
                    },
                    {
                        category: "Blog Template",
                        title: "Content Platform",
                        description: "Modern blog template with MDX support, dark mode, and newsletter integration. Perfect for content creators.",
                        videoSrc: "/videos/blog-demo.mp4",
                        primaryButton: {
                            label: "Live Preview",
                            href: "/preview/blog"
                        },
                        secondaryButton: {
                            label: "View Details",
                            href: "/templates/blog"
                        },
                        techStack: ["react", "nextjs", "mdx", "tailwind", "typescript", "framer"]
                    }
                ]
            },
            onboarding: {
                firstHeadline: "Launch Your Business in",
                secondHeadline: "5 Simple Steps",
                tagline: "A seamless setup process to get your business or agency online in minutes.",
                steps: [
                    {
                      title: "Login & Choose",
                      description: "Sign up with your email and select a template that fits your needs.",
                    },
                    {
                      title: "Purchase & Download",
                      description: "Complete the payment process and download the template files.",
                    },
                    {
                      title: "Customize & Edit",
                      description: "Modify the template to match your brand and preferences.",
                    },
                    {
                      title: "Create Repo & Push Code",
                      description: "Initialize a GitHub repository and push your project files.",
                    },
                    {
                      title: "Host on Vercel",
                      description: "Deploy your project effortlessly using Vercel for instant hosting.",
                    },
                ]
            },
            testimonials: {
                headline: "What Our Clients Say",
                tagline: "Discover how NextLaunch has helped businesses and freelancers achieve success.",
                testimonials: [
                    {
                      logo: "BrightDot Studio",
                      title: "Made My First Client Project Smoother",
                      highlightedText: "NextLaunch templates",
                      remainingText: "made everything easier and faster.",
                      quote:
                        "I used a NextLaunch template for my first client project. It saved me time and helped me deliver something professional without much hassle. Super clean and easy to work with.",
                      author: {
                        name: "Aditya Bansal",
                        role: "Freelance Web Developer",
                        avatar: "/testimonials/aditya.jpg",
                      },
                    },
                    {
                      logo: "CodeCrate",
                      title: "Helped Me Build MVPs Rapidly",
                      highlightedText: "NextLaunch templates",
                      remainingText: "fit my startup workflow perfectly.",
                      quote:
                        "As a solo indie dev, I need to move fast. NextLaunch gave me a great-looking base to launch MVPs without getting stuck in design work. It's clean, responsive, and dev-friendly.",
                      author: {
                        name: "Samir Khan",
                        role: "Indie Developer",
                        avatar: "/testimonials/samir.jpg",
                      },
                    },
                    {
                      logo: "DesignNest",
                      title: "Perfect Start for My UI Projects",
                      highlightedText: "Pre-built UI sections",
                      remainingText: "let me focus on user experience.",
                      quote:
                        "I’m picky with design, but these templates felt fresh and modern. It gave me a solid start for multiple UI/UX projects, and clients were super happy with the outcome.",
                      author: {
                        name: "Nina Roy",
                        role: "UI/UX Designer",
                        avatar: "/testimonials/nina.jpg",
                      },
                    },
                    {
                      logo: "CampusDev",
                      title: "Great Learning Tool for Beginners",
                      highlightedText: "Clean structure",
                      remainingText: "made it easy to understand and modify.",
                      quote:
                        "Being new to frontend, I wanted something easy to follow. NextLaunch helped me learn best practices while building real projects. The code was clean and well-organized.",
                      author: {
                        name: "Deepanshu Verma",
                        role: "Frontend Intern",
                        avatar: "/testimonials/deepanshu.jpg",
                      },
                    },
                    {
                      logo: "ScaleHub",
                      title: "Saved Time on Client Deliverables",
                      highlightedText: "Professional templates",
                      remainingText: "helped us deliver faster.",
                      quote:
                        "I run a small agency and deadlines can be tight. These templates let our team skip the repetitive parts and focus on client goals. Definitely helped us move faster with confidence.",
                      author: {
                        name: "Jessica Nguyen",
                        role: "Founder, ScaleHub",
                        avatar: "/testimonials/jessica.jpg",
                      },
                    },
                  ]
            },
            pricing: {
                headline: "Pay Once, Use Forever",
                tagline: "Compare our one-time payment solution with subscription-based competitors",
                plans: [
                    {
                        title: 'Monthly Subscription',
                        description: 'Traditional subscription model with limitations',
                        price: '3999',
                        duration: '/month',
                        type: 'disabled',
                        buttonText: 'MONTHLY PLAN',
                        features: [
                            { text: 'Access to the single template', type: 'limited' },
                            { text: 'Pay a monthly subscription fee', type: 'limited' },
                            { text: 'Templates may require additional licenses', type: 'limited' },
                            { text: 'Standard support', type: 'limited' },
                            { text: 'Continuous payments without lifetime access', type: 'negative' },
                        ],
                    },
                    {
                        title: 'Lifetime Access',
                        description: 'One-time payment for lifetime access',
                        price: 'One-time',
                        duration: '/template',
                        type: 'active',
                        buttonText: 'GET LIFETIME ACCESS',
                        features: [
                            { text: 'Lifetime access to the template you purchase', type: 'positive' },
                            { text: 'Fully customizable and reusable templates', type: 'positive' },
                            { text: 'Templates built for scalability', type: 'positive' },
                            { text: 'No hidden costs or recurring fees', type: 'positive' },
                            { text: 'Regular updates for the purchased template', type: 'positive' },
                        ],
                    },
                    {
                        title: 'Enterprise Subscription',
                        description: 'Annual commitment with complex pricing',
                        price: '19999',
                        duration: '/year',
                        type: 'disabled',
                        buttonText: 'YEARLY PLAN',
                        features: [
                            { text: 'Access to advanced features', type: 'limited' },
                            { text: 'Requires annual renewal', type: 'limited' },
                            { text: 'Limited updates unless upgraded', type: 'limited' },
                            { text: 'Priority support included', type: 'limited' },
                            { text: 'Expensive recurring fees', type: 'negative' },
                        ],
                    },
                ],
                paymentMethods: [
                    "Credit/Debit Cards",
                    "PayPal",
                    "Bank Transfers",
                    "UPI (Unified Payments Interface)",
                    "Google Pay",
                    "Apple Pay"
                ]

            },
            comparison: {
                headline: "Ready-to-Use Business Templates",
                tagline: "Choose the smart way to launch your business online. Compare our premium templates with custom development.",
                features: {
                    ours: [
                        { name: "Cost", description: "One-time payment – Own it forever!" },
                        { name: "Time", description: "Get online today, no waiting!" },
                        { name: "Expertise", description: "No coding skills required – Everything is pre-built!" },
                        { name: "Quality", description: "Professionally designed, tested, and optimized!" },
                        { name: "Customization", description: "Edit effortlessly in VS Code or any editor you love!" },
                        { name: "SEO & Performance", description: "Optimized for speed, search engines, and conversions!" },
                        { name: "Responsiveness", description: "Fully mobile-friendly – Looks perfect on all devices!" },
                    ],
                    others: [
                        { name: "Cost", description: "$5,000 – $20,000+ in developer fees!" },
                        { name: "Time", description: "Takes weeks or even months to finish!" },
                        { name: "Expertise", description: "Requires coding & design skills!" },
                        { name: "Quality", description: "High risk of errors and performance issues!" },
                        { name: "Customization", description: "Need to manually design & build everything from scratch!" },
                        { name: "SEO & Performance", description: "Requires deep technical knowledge to optimize!" },
                        { name: "Responsiveness", description: "Must custom-code layouts for mobile & tablet views!" },
                    ]
                },
                cta: {
                    headline: "Why Waste Time & Money?",
                    tagline: "Pay Once, Download Instantly, and Launch Today!"
                }
            },
            faq: {
                headline: "Frequently Asked Questions",
                tagline: `These are the most commonly asked questions about my templates. Can’t find what you’re looking for? Just reach out.`,
                faqs: {
                  general: [
                    {
                      question: "Is there a free trial available?",
                      answer: "No, I don’t offer a free trial. But you can explore live demos of all the templates before purchasing.",
                      icon: SmilePlus,
                    },
                    {
                      question: "What version of Next.js are the templates built with?",
                      answer: "All templates use the latest stable version of Next.js at the time of development.",
                      icon: BarChart3,
                    },
                    {
                      question: "What type of templates are these (e.g. frontend, fullstack)?",
                      answer: "These are frontend-only templates, built using Next.js and Tailwind CSS.",
                      icon: BarChart3,
                    },
                    {
                      question: "Is there a Figma design file available?",
                      answer: "No, I don’t include Figma files with the templates.",
                      icon: BarChart3,
                    },
                    {
                      question: "Are the templates responsive and mobile-friendly?",
                      answer: "Yes, every template is fully responsive and works well on all screen sizes.",
                      icon: BarChart3,
                    },
                    {
                      question: "How do I change my account email?",
                      answer: "If you need to update your email, just drop me a message and I’ll sort it out manually.",
                      icon: Mail,
                    },
                  ],
                  pricing: [
                    {
                      question: "What is the price of the templates?",
                      answer: "Templates range from $39 to $149 depending on complexity and features.",
                      icon: CreditCard,
                    },
                    {
                      question: "Is there a refund policy?",
                      answer: "Since these are digital products, I don’t offer refunds once the template is purchased.",
                      icon: CreditCard,
                    },
                    {
                      question: "What is the license type?",
                      answer: "You get a commercial-use license. Just don’t resell or redistribute the template itself.",
                      icon: CreditCard,
                    },
                    {
                      question: "Are there different versions like basic or pro?",
                      answer: "No, there’s only one version per template — everything included upfront.",
                      icon: CreditCard,
                    },
                    {
                      question: "Are there any hidden fees?",
                      answer: "Nope. The price listed is the final price. No extra charges.",
                      icon: CreditCard,
                    },
                    {
                      question: "Do you offer bulk purchase discounts?",
                      answer: "I currently don’t offer bulk discounts. Each license is priced individually.",
                      icon: CreditCard,
                    },
                    {
                      question: "Is there a money-back guarantee?",
                      answer: "No, I don’t offer money-back guarantees for digital products.",
                      icon: CreditCard,
                    },
                    {
                      question: "What payment methods do you accept?",
                      answer: "You can pay using major credit cards and PayPal.",
                      icon: Users,
                    },
                    {
                      question: "How does billing work?",
                      answer: "It’s a one-time payment per template. No subscriptions or recurring fees.",
                      icon: BarChart3,
                    },
                    {
                      question: "Can I use the templates for commercial projects?",
                      answer: "Yes, you can use them in both personal and client/commercial projects.",
                      icon: CreditCard,
                    },
                    {
                      question: "Are there usage or domain limits?",
                      answer: "Nope. Use the template on unlimited domains/projects once you’ve purchased it.",
                      icon: SmilePlus,
                    },
                  ],
                  features: [
                    {
                      question: "What libraries are included?",
                      answer: "Templates often include Tailwind CSS, Framer Motion, Lucide React, and React Icons, depending on the design.",
                      icon: BarChart3,
                    },
                    {
                      question: "Are the templates SEO optimized?",
                      answer: "Yes, they include metadata, OG tags, and a sitemap — ready for search engines.",
                      icon: BarChart3,
                    },
                    {
                      question: "Do the templates support dark mode?",
                      answer: "Yes, dark mode is built-in on every template.",
                      icon: BarChart3,
                    },
                    {
                      question: "Are the templates ready for deployment?",
                      answer: "Yes, you can deploy them directly to Vercel or your preferred hosting.",
                      icon: BarChart3,
                    },
                    {
                      question: "What’s the folder structure like?",
                      answer: "It's clean and organized — with separate folders for components, pages, styles, and assets.",
                      icon: BarChart3,
                    },
                    {
                      question: "Are the templates built with TypeScript?",
                      answer: "Yes, all templates use TypeScript out of the box.",
                      icon: BarChart3,
                    },
                    {
                      question: "Do these include backend features?",
                      answer: "No, these are frontend-only templates with no backend integration.",
                      icon: BarChart3,
                    },
                    {
                      question: "Can I add my own fonts or icons?",
                      answer: "Yes, you can easily plug in your preferred fonts and icon sets.",
                      icon: BarChart3,
                    },
                    {
                      question: "Are there third-party integrations included?",
                      answer: "No integrations are bundled, but you’re free to add any services you need.",
                      icon: BarChart3,
                    },
                    {
                      question: "Is a CMS included?",
                      answer: "No CMS is included. You can integrate one if needed.",
                      icon: BarChart3,
                    },
                  ],
                  developer: [
                    {
                      question: "Is the code clean and well-commented?",
                      answer: "Absolutely. I take pride in writing clean, modular, and well-commented code.",
                      icon: BarChart3,
                    },
                    {
                      question: "How easy is it to customize?",
                      answer: "Pretty easy! You can tweak everything from `siteConfig.ts` to individual components.",
                      icon: BarChart3,
                    },
                    {
                      question: "Are reusable components included?",
                      answer: "Yes, all templates use reusable components for scalability and flexibility.",
                      icon: BarChart3,
                    },
                    {
                      question: "What about animations or transitions?",
                      answer: "Framer Motion is used throughout for smooth, modern transitions.",
                      icon: BarChart3,
                    },
                    {
                      question: "Can I customize everything through siteConfig?",
                      answer: "Yes — siteConfig makes it easy to change things globally.",
                      icon: BarChart3,
                    },
                    {
                      question: "Can I turn this into a CMS or dynamic site?",
                      answer: "Yes, you can expand the templates however you like — CMS, API integration, etc.",
                      icon: BarChart3,
                    },
                    {
                      question: "Does it follow performance best practices?",
                      answer: "Yes — things like lazy loading, image optimization, and clean HTML are standard.",
                      icon: BarChart3,
                    },
                  ],
                  support: [
                    {
                      question: "How does support work?",
                      answer: "You can reach out to me directly via email. I usually reply within a few hours during IST business hours.",
                      icon: HelpCircle,
                    },
                    {
                      question: "Do you provide tutorials?",
                      answer: "Not at the moment, but each template includes clear documentation to get started.",
                      icon: PlayCircle,
                    },
                    {
                      question: "Is the setup process complicated?",
                      answer: "Nope — just update `siteConfig.ts` and you're good to go.",
                      icon: HelpCircle,
                    },
                    {
                      question: "Is the code commented?",
                      answer: "Yes, I’ve added helpful comments throughout the codebase.",
                      icon: HelpCircle,
                    },
                    {
                      question: "How do I get support?",
                      answer: "Just email me — I personally handle all support requests.",
                      icon: MessageSquare,
                    },
                    {
                      question: "Is there a community like Discord or Slack?",
                      answer: "No community for now — it’s just me. But I’m always open to support requests or feedback.",
                      icon: Users,
                    },
                    {
                      question: "Do you provide updates if Next.js changes?",
                      answer: "No automatic updates, but you can reach out if something breaks in a newer version.",
                      icon: BarChart3,
                    },
                    {
                      question: "What if I need help customizing?",
                      answer: "If you’re stuck, I’m happy to help. Just send me a message.",
                      icon: HelpCircle,
                    },
                    {
                      question: "Can I request new features or templates?",
                      answer: "Yes! I love hearing what devs want. Just email me your ideas.",
                      icon: BarChart3,
                    },
                    {
                      question: "How do I report a bug?",
                      answer: "Just send me an email describing the bug and I’ll look into it.",
                      icon: Mail,
                    },
                  ],
                },
                categories: [
                  { id: "general", label: "General" },
                  { id: "pricing", label: "Pricing" },
                  { id: "support", label: "Support" },
                  { id: "features", label: "Features" },
                  { id: "developer", label: "Developer" },
                ]
              }              
        }
    },

    templates: {
        sections: {
            header: {
                title: "Browse Templates",
                filter: {
                    title: "Filter",
                    sidebar: {
                        title: "Filters",
                        categories: {
                            title: "Categories",
                            categories: ["All", "Landing Page", "Marketing", "Blog", "E-commerce"],
                        },
                        prices: {
                            title: "Price Range",
                            prices: ["All", "Under $50", "$50 - $100", "$100 - $200", "$200 - $500", "Over $500"],
                        },
                        buttons: {
                            apply: "Apply Filters",
                            clear: "Clear Filters",
                        },
                    }
                }
            }
        }
    },

    contact: {
        headline: "Get in Touch",
        tagline: "Have a question or need support? I'm here to help — reach out anytime during business hours.",
        form: {
          fields: [
            { id: "firstName", label: "First Name", type: "text", placeholder: "First Name" },
            { id: "lastName", label: "Last Name", type: "text", placeholder: "Last Name" },
            { id: "email", label: "Email", type: "email", placeholder: "you@example.com" },
            { id: "phone", label: "Phone Number", type: "tel", placeholder: "+91 90000 00000" },
            { id: "message", label: "Message", type: "textarea", placeholder: "How can I help you?" },
          ],
          services: [
            { id: "template-customization", label: "Template Customization" },
            { id: "bug-report", label: "Bug Report or Issue" },
            { id: "feature-request", label: "Feature Request" },
            { id: "license-query", label: "License or Usage Questions" },
            { id: "collaboration", label: "Collaboration or Partnership" },
            { id: "other", label: "Other" },
          ],          
          submitButtonText: "Send Message",
        },
        info: {
          sections: {
            chat: {
              headline: "Chat with me",
              tagline: "I'm available on chat or email — let's talk!",
              options: [
                { Icon: Mail, text: "support@solarisui.com", href: "mailto:support@solarisui.com" },
                { Icon: Linkedin, text: "Connect with me on LinkedIn", href: "https://www.linkedin.com/in/naseem-ansari-25474b269/" },
                { Icon: Twitter, text: "DM me on @dev_Naseem", href: "https://x.com/dev_Naseem" },
                { Icon: Mail, text: "mrnaseem745@gmail.com", href: "mailto:mrnaseem745@gmail.com" },
              ]
            },
            call: {
                headline: "Call me",
                tagline: "I’m available for calls during business hours.",
                numbers: [
                    {
                        Icon: Phone,
                        number: "+91 886 507 0699",
                    }
                ],
            },
            visit: {
              headline: "Remote Office",
              tagline: "I work remotely from India. Let’s connect online!",
              addresses: [
                { Icon: Home, address: "Remote | Bilari, Moradabad Uttar Pradesh 244411 India (IST)" }
              ]
            }
          }
        }
      },

      refunds: {
        headline: "Cancellations and Refunds",
        tagline: "Below are answers to common questions about cancellations and refunds. If you have additional questions, feel free to",
        faqs: [
            {
                icon: SmilePlus,
                question: "Is there a free trial available?",
                answer: "No, we don’t offer a free trial. However, you can explore live demos of all the templates before purchasing.",
            },
            {
                icon: CreditCard,
                question: "Is there a refund policy?",
                answer: "Since these are digital products, we don’t offer refunds once the template is purchased. Please ensure you review the live demos before making a purchase.",
            },
            {
                icon: CreditCard,
                question: "What is the license type?",
                answer: "You get a commercial-use license. However, reselling or redistributing the template itself is not allowed.",
            },
            {
                icon: CreditCard,
                question: "Are there any hidden fees?",
                answer: "No, the price listed is the final price. There are no extra charges or hidden fees.",
            },
        ]
    },
    
    footer: {
        footerLinks: {
            navigation: {
              title: 'Quick Links',
              items: [
                { name: 'Home', href: '/' },
                { name: 'Features', href: '/#features' },
                { name: 'Showcase', href: '/#showcase' },
                { name: 'Testimonials', href: '/#testimonials' },
                { name: 'Pricing', href: '/#pricing' },
                { name: 'Comparison', href: '/#comparison', },
              ],
            },
            templates: {
              title: 'Templates',
              items: [
                { name: 'All Templates', href: '/templates' },
                { name: 'Components', href: 'https://solarisui.com' },
                { name: 'FAQs', href: '/faqs' },
                { name: 'Contact', href: '/contact' },
              ],
            },
            resources: {
              title: 'Resources',
              items: [
                { name: 'Support', href: '/contact' },
                { name: 'FAQ', href: '/faqs', isNew: true },
                { name: 'Refunds', href: '/cancellations-and-refunds' },
                { name: 'Privacy Policy', href: '/privacy-policy' },
                { name: 'Terms and Conditions', href: '/terms-and-conditions' },
                // { name: 'Changelog (Coming Soon)', href: '#' },
              ],
            },
            community: {
              title: 'Connect',
              items: [
                  { name: 'Twitter', href: 'https://x.com/dev_Naseem' },
                  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/naseem-ansari-25474b269/' },
                { name: 'GitHub', href: 'https://github.com/gitnaseem745/' },
                { name: 'Mail Me', href: 'mailto:mrnaseem745@gmail.com' },
              ],
            },
            account: {
              title: 'Account',
              items: [
                { name: 'Dashboard', href: '/dashboard' },
                { name: 'Sign Up', href: '/sign-up' },
                { name: 'Sign In', href: '/sign-in' },
              ],
            },
          },          
        bottomLinks: [
            {
                href: "https://x.com/dev_Naseem", 
                icon: Twitter
            }, 
            {
                href: "https://www.linkedin.com/in/naseem-ansari-25474b269/", 
                icon: Linkedin
            }, 
            {
                href: "https://github.com/gitnaseem745/", 
                icon: Github
            },
        ],
        copyright: "© 2025 NextLaunch. All rights reserved."
    },
};
