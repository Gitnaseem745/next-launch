"use client"

import { Button } from "@/components/ui/button";
import TemplateCard from "@/components/sections/template-card";
import { useTemplateStore } from "@/store/templateStore";
import { Purchase } from "@/types/interfaces";
import { useUser, SignOutButton, SignedIn, UserProfile } from "@clerk/nextjs";
import { Link, X } from "lucide-react";
import Image from "next/image";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { dark } from '@clerk/themes';
import { templatesContainer, templateVariant } from "@/animations";

export default function Dashboard() {
    const { user, isLoaded } = useUser();
    const [accountSettings, setAccountSettings] = useState(false);
    const { purchases } = useTemplateStore();
    const [isLoading, setIsLoading] = useState(true);
    const [isDark, setIsDark] = useState<boolean | null>(null);

    useEffect(() => {
        if (!user?.id) {
            setIsLoading(true);
        }
        const theme = localStorage.getItem('theme');
        setIsDark(theme === 'dark');
        setIsLoading(false);
    }, [user?.id,]);

    // Show loading state while user data is loading
    if (!isLoaded || isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-text-color"></div>
            </div>
        );
    }

    // Show sign in prompt if no user
    if (!user) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center gap-4">
                <h1 className="text-2xl font-semibold">Please sign in to view your dashboard</h1>
                <Link href="/sign-in">
                    <Button variant="outline">Sign In</Button>
                </Link>
            </div>
        );
    }

    return (
        <SignedIn>
            <div className="container mx-auto space-y-16 px-4 md:px-6 lg:px-8 mt-8">
                {/* User Profile Section */}
                <div className="w-full mx-auto flex items-center justify-between max-sm:flex-col max-sm:gap-8">
                    <div className="flex items-center gap-10 max-sm:gap-4 max-sm:items-center max-sm:flex-col max-sm:text-center">
                        <div className="flex items-center aspect-square rounded-full size-52 max-sm:size-32 overflow-hidden shadow-lg">
                            <Image src={user?.imageUrl || "/logos/user.png"} alt="profile" width={500} height={500} className="w-full h-full object-cover" />
                        </div>

                        <div className="flex flex-col gap-4">
                            <h1 className="text-2xl font-bold">{user?.fullName}</h1>
                            <p className="text-text-color font-semibold">Email: <span className="text-subtext-color">{user?.emailAddresses[0].emailAddress}</span></p>
                            <p className="text-text-color font-semibold">Profession: <span className="text-subtext-color">not defined</span></p>
                        </div>
                    </div>

                    <div className="flex flex-col gap-4">
                        <Button
                            variant="secondary"
                            className="text-sm px-4 py-2"
                            onClick={() => setAccountSettings(!accountSettings)}
                        >
                            Account Settings
                        </Button>
                        <SignOutButton>
                            <Button variant="outline" className="text-sm px-4 py-2">Logout</Button>
                        </SignOutButton>
                    </div>
                </div>

                {/* Account Settings Modal */}
                {accountSettings && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                        <div className="relative">
                            <UserProfile
                                appearance={{
                                    baseTheme: isDark ? dark : undefined,
                                }} />
                            <X
                                onClick={() => setAccountSettings(false)}
                                className="absolute top-4 right-4 cursor-pointer text-text-color hover:text-text-disabled"
                                size={20}
                            />
                        </div>
                    </div>
                )}

                {/* Purchases Section */}
                <div className="w-full space-y-8">
                    <div className="max-w-[200px] flex flex-col gap-4 items-center justify-center bg-badge-color p-2 rounded-md max-sm:mx-auto shadow-sm">
                        <h1 className="text-lg font-bold">My Purchases</h1>
                    </div>

                    {/* Purchases Content */}
                    {!purchases || purchases.length === 0 ? (
                        <div className="flex flex-col items-center justify-center gap-4 text-center py-16 bg-background rounded-lg">
                            <h2 className="text-xl font-semibold">No Purchases Yet</h2>
                            <p className="text-subtext-color max-w-md">
                                You haven&apos;t purchased any templates yet. Browse our collection and find the perfect template for your needs.
                            </p>
                            <Link href="/templates">
                                <Button variant="secondary" className="mt-4">
                                    Browse Templates
                                </Button>
                            </Link>
                        </div>
                    ) : (
                        <motion.div variants={templatesContainer} initial='hidden' animate='visible' exit='exit' className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-8 justify-items-center">
                            {purchases.map((purchase: Purchase) => (
                                <motion.div variants={templateVariant} className="w-full" key={purchase.template.id}>
                                    <TemplateCard template={purchase.template} />
                                </motion.div>
                            ))}
                        </motion.div>
                    )}
                </div>
            </div>
        </SignedIn>
    );
}
