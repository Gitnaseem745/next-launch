'use client';

import React from 'react';
import Link from 'next/link';
import { siteConfig } from '@/config/siteConfig';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { linksContainer, linkVariant } from '@/animations';
import Image from 'next/image';

const Footer: React.FC = () => {
    const { footer } = siteConfig;
    const pathname = usePathname()
    const { footerLinks, bottomLinks } = footer;
    return (
        <footer className={cn("w-full bg-background px-4 py-12 md:px-8 lg:px-2 mt-20 max-sm:mt-10", `${pathname === "/sign-in" || pathname === "/sign-up" ? "hidden" : "block"}`)}>
            <div className="mx-auto container">
                {/* Top section */}
                <div className="mb-12">
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-2">
                            <div className="h-8 w-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg overflow-hidden">
                                <Image src="/logos/logo.png" height={25} width={25} alt="Logo" className="h-full w-full object-cover" />
                            </div>
                            <span className="text-xl font-semibold">{siteConfig.title}</span>
                        </div>
                        <p className="text-subtext-color max-w-sm">
                            {siteConfig.description}
                        </p>
                    </div>
                </div>

                {/* Links section */}
                <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-5">
                    {Object.entries(footerLinks).map(([key, section], i) => (
                        <div key={key}>
                            <motion.h3
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ type: "spring", stiffness: 100, duration: 0.3, delay: i * 0.3 }}
                                viewport={{ once: true, amount: 0.2 }}
                                className="font-semibold text-text-color mb-4">{section.title}</motion.h3>
                            <motion.ul variants={linksContainer} initial="hidden" whileInView="inView" exit="exit" viewport={{ once: true, amount: 0.1 }} className="space-y-3">
                                {section.items.map((item, i) => (
                                    <motion.li variants={linkVariant} custom={i} key={item.name}>
                                        <Link
                                            href={item.href}
                                            className="text-subtext-color hover:text-link-color flex items-center gap-2"
                                        >
                                            {item.name}
                                            {'isNew' in item && item.isNew && (
                                                <span className="bg-badge-color text-text-color text-xs px-2 py-0.5 rounded-full">
                                                    New
                                                </span>
                                            )}
                                        </Link>
                                    </motion.li>
                                ))}
                            </motion.ul>
                        </div>
                    ))}
                </div>

                {/* Bottom section */}
                <div className="mt-12 pt-8 border-t border-gray-200">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-text-color text-sm">
                            {footer.copyright}
                        </p>
                        <div className="flex items-center gap-4">
                            {bottomLinks.map((link, i) => (
                                <Link href={link.href} key={i} className="text-text-color hover:text-subtext-color">
                                    <link.icon size={20} />
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
