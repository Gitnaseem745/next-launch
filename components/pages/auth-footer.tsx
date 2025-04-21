'use client';

import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

export default function AuthFooter() {
    const pathname = usePathname();
    const isAuthPage = pathname.startsWith("/sign-in") || pathname.startsWith("/sign-up");
    return (
        <footer className={cn("bg-transparent w-full text-center py-4 bottom-0 left-1/2 -translate-x-1/2", isAuthPage ? "absolute" : "hidden")}>
            <p className="text-sm text-subtext-color">
                &copy; {new Date().getFullYear()} NextLaunch All rights reserved.
            </p>
        </footer>
    )
}
