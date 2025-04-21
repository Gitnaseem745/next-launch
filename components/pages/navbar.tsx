"use client"

import { SignInButton, SignUpButton, SignedIn, SignedOut, useUser } from "@clerk/nextjs"
import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import ThemeToggle from "../theme-toggler"
import { Button } from "../ui/button"
import { cn } from "@/lib/utils"
import { siteConfig } from "@/config/siteConfig"
import Image from "next/image"

export function Navbar() {
    const { navigation } = siteConfig;

    const [isOpen, setIsOpen] = useState(false)
    const pathname = usePathname()
    const { user } = useUser()

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden"
        } else {
            document.body.style.overflow = "auto"
        }
    }, [isOpen])

    return (
        <div className={`${pathname === "/sign-in" || pathname === "/sign-up" ? "hidden" : "block"}`}>
            {/* Desktop Menu */}
            <nav className="container mx-auto p-8 max-sm:p-4 flex items-center justify-between">
                <Link href="/" className="text-link-color text-2xl font-semibold max-sm:text-lg">
                    {siteConfig.title}
                </Link>
                <div className="hidden lg:flex items-center space-x-6">
                    {navigation.pages.map((page) => (
                        <Link
                            key={page.link}
                            href={page.link}
                            className={cn(
                                "text-link-disabled hover:text-link-color transition-colors",
                                pathname === page.link && "text-text-color font-bold"
                            )}
                        >
                            {page.name}
                        </Link>
                    ))}
                </div>
                
                <div className="flex items-center">
                    <div className="hidden lg:block mr-4">
                        <ThemeToggle />
                    </div>
                    <SignedOut>
                        <div className="hidden sm:flex items-center gap-2">
                            <SignInButton>
                                <Button 
                                    variant="ghost" 
                                    className="px-4 py-2 text-sm"
                                >
                                    {navigation.buttons.signIn}
                                </Button>
                            </SignInButton>
                            <SignUpButton>
                                <Button 
                                    variant="secondary" 
                                    className="px-4 py-2 text-sm"
                                >
                                    {navigation.buttons.signUp}
                                </Button>
                            </SignUpButton>
                        </div>
                        <div className="sm:hidden">
                            <SignInButton>
                                <Button 
                                    variant="ghost" 
                                    className="px-3 py-1.5 text-sm"
                                >
                                    {navigation.buttons.signIn}
                                </Button>
                            </SignInButton>
                        </div>
                    </SignedOut>
                    <SignedIn>
                        <Link href="/dashboard">
                            <Image
                                src={user?.imageUrl || "/logos/profile-user.png"} 
                                alt="dashboard"
                                width={30}
                                height={30} 
                                className="rounded-full w-8 h-8 border border-border-color"
                            />
                        </Link>
                    </SignedIn>
                    {/* Mobile Menu Toggle */}
                    <button
                        onClick={() => setIsOpen(true)}
                        className="lg:hidden ml-2 p-2 rounded-lg hover:bg-card-bg transition-colors"
                    >
                        <Menu className="size-5" />
                    </button>
                </div>
            </nav>

            {/* Mobile Sidebar */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.5 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 bg-black z-40"
                        />
                        
                        {/* Sidebar */}
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 20 }}
                            className="fixed right-0 top-0 bottom-0 w-[300px] bg-background border-l border-border-color border-border z-50 overflow-y-auto"
                        >
                            <div className="p-6 space-y-8">
                                {/* Header */}
                                <div className="flex items-center justify-between">
                                    <h2 className="text-xl font-semibold text-text-color">
                                        {navigation.sidebar.title}
                                    </h2>
                                    <div className="flex items-center gap-4">
                                        <ThemeToggle />
                                        <button
                                            onClick={() => setIsOpen(false)}
                                            className="p-2 hover:bg-card-bg rounded-lg transition-colors"
                                        >
                                            <X className="size-5" />
                                        </button>
                                    </div>
                                </div>

                                {/* Main Navigation */}
                                <div className="space-y-6">
                                    <h3 className="text-sm font-medium text-subtext-color px-3">
                                        {navigation.sidebar.menus.navigation}
                                    </h3>
                                    <div className="space-y-1">
                                        {navigation.pages.map((page) => {
                                            const Icon = page.icon;
                                            return (
                                                <Link
                                                    key={page.link}
                                                    href={page.link}
                                                    onClick={() => setIsOpen(false)}
                                                    className={cn(
                                                        "flex items-center gap-3 px-3 py-2 rounded-lg text-subtext-color hover:text-text-color hover:bg-card-bg transition-colors",
                                                        pathname === page.link && "text-text-color bg-card-bg font-medium"
                                                    )}
                                                >
                                                    <Icon className="size-5" />
                                                    {page.name}
                                                </Link>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Social Links */}
                                <div className="space-y-6">
                                    <h3 className="text-sm font-medium text-subtext-color px-3">
                                        {navigation.sidebar.menus.social}
                                    </h3>
                                    <div className="space-y-1">
                                        {navigation.social.map((item) => {
                                            const Icon = item.icon;
                                            return (
                                                <a
                                                    key={item.name}
                                                    href={item.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex items-center gap-3 px-3 py-2 rounded-lg text-subtext-color hover:text-text-color hover:bg-card-bg transition-colors"
                                                >
                                                    <Icon className="size-5" />
                                                    {item.name}
                                                </a>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Tagline */}
                                <div className="pt-6 mt-6 border-t border-border">
                                    <p className="text-sm text-subtext-color text-center">
                                        {navigation.sidebar.footerText}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    )
}
