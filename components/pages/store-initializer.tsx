"use client";

import { useEffect } from "react";
import { useTemplateStore } from "@/store/templateStore";
import { useUser, useAuth } from "@clerk/nextjs";

export function StoreInitializer() {
    const { fetchTemplates, fetchPurchases, clearPurchases } = useTemplateStore();
    const { user } = useUser();
    const { getToken } = useAuth(); // Get the token from Clerk

    useEffect(() => {
        const initializeStore = async () => {
            fetchTemplates();

            if (user?.id) {
                const token = await getToken(); // Retrieve the token
                if (token) {
                    fetchPurchases(user.id, token); // Pass the token to fetchPurchases
                }
            } else {
                clearPurchases();
            }
        };

        initializeStore();
    }, [user?.id]);

    return null;
}
