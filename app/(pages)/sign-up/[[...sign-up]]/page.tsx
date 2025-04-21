'use client';

import { SignUp } from '@clerk/nextjs';
import { dark } from '@clerk/themes';
import { useEffect, useState } from 'react';

export default function Page() {
    const [isDark, setIsDark] = useState<boolean | null>(null); 

    useEffect(() => {
        const theme = localStorage.getItem('theme');
        setIsDark(theme === 'dark');
    }, []);

    if (isDark === null) return null; 

    return (
        <div className="flex min-h-screen w-full items-center justify-center bg-background">
            <SignUp
                appearance={{
                    baseTheme: isDark ? dark : undefined,
                }}
            />
        </div>
    );
}
