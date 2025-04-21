import { Purchase, TemplateStore } from "@/types/interfaces";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useTemplateStore = create<TemplateStore>()(
    persist(
        (set, get) => ({
            templates: [],
            allTemplates: [],
            purchases: [],
            lastTemplateFetch: 0,
            lastPurchaseFetch: {},
            activeFilters: {
                category: "All",
                price: "All"
            },
            
            setTemplates: (templates) => set({ templates }),
            addTemplate: (template) => set((state) => ({ templates: [...state.templates, template] })),

            setPurchases: (purchases) => set({ 
                purchases: purchases.filter(p => p && p.template) // Filter out invalid purchases
            }),

            addPurchase: (purchase) => {
                if (!purchase || !purchase.template) return; // Guard against invalid purchases
                
                set((state) => {
                    const updatedPurchases = [...state.purchases, purchase].filter(p => p && p.template);
                    localStorage.setItem(`purchases_${purchase.userId}`, JSON.stringify(updatedPurchases));
                    return { purchases: updatedPurchases };
                });
            },

            fetchTemplates: async () => {
                const now = Date.now();
                const lastFetch = get().lastTemplateFetch;
                const storedTemplates = JSON.parse(localStorage.getItem("globalTemplates") || "[]");
                const TWENTY_FOUR_HOURS = 24 * 60 * 60 * 1000;

                // Use stored templates if they exist and were fetched within 24 hours
                if (storedTemplates.length > 0 && (now - lastFetch < TWENTY_FOUR_HOURS)) {
                    console.log("Using cached templates");
                    set({ 
                        templates: storedTemplates,
                        allTemplates: storedTemplates
                    });
                    return;
                }

                try {
                    // Check if templates have been updated
                    const checkRes = await fetch('/api/templates/check-updates', {
                        headers: {
                            'If-Modified-Since': new Date(lastFetch).toUTCString()
                        }
                    });

                    // If 304 Not Modified, use cached data
                    if (checkRes.status === 304 && storedTemplates.length > 0) {
                        console.log("Templates not modified, using cache");
                        set({ 
                            templates: storedTemplates,
                            allTemplates: storedTemplates
                        });
                        return;
                    }

                    // Fetch new data if modified or no cache
                    console.log("Fetching fresh templates");
                    const res = await fetch('/api/templates/get');
                    if (!res.ok) throw new Error("Failed to fetch templates");
                    
                    const data = await res.json();
                    if (Array.isArray(data)) {
                        set({ 
                            templates: data,
                            allTemplates: data,
                            lastTemplateFetch: now
                        });
                        localStorage.setItem("globalTemplates", JSON.stringify(data));
                    }
                } catch (error) {
                    console.error("Failed to fetch templates:", error);
                    // Use cached data as fallback if available
                    if (storedTemplates.length > 0) {
                        set({ 
                            templates: storedTemplates,
                            allTemplates: storedTemplates
                        });
                    }
                }
            },

            fetchPurchases: async (userId: string) => {
                if (!userId) return;

                const now = Date.now();
                const lastFetch = get().lastPurchaseFetch[userId] || 0;
                const storedPurchases = JSON.parse(localStorage.getItem(`purchases_${userId}`) || "[]");
                const TWENTY_FOUR_HOURS = 24 * 60 * 60 * 1000;

                // Use stored purchases if they exist and were fetched within 24 hours
                if (storedPurchases.length > 0 && (now - lastFetch < TWENTY_FOUR_HOURS)) {
                    console.log("Using cached purchases");
                    set({ purchases: storedPurchases });
                    return;
                }

                try {
                    // Check if purchases have been updated
                    const checkRes = await fetch(`/api/purchases/check-updates?userId=${userId}`, {
                        headers: {
                            'If-Modified-Since': new Date(lastFetch).toUTCString()
                        }
                    });

                    // If 304 Not Modified, use cached data
                    if (checkRes.status === 304 && storedPurchases.length > 0) {
                        console.log("Purchases not modified, using cache");
                        set({ purchases: storedPurchases });
                        return;
                    }

                    // Fetch new data if modified or no cache
                    console.log("Fetching fresh purchases");
                    const res = await fetch(`/api/purchases/get?userId=${userId}`);
                    if (!res.ok) throw new Error("Failed to fetch purchases");
                    
                    const data = await res.json();
                    const validPurchases = (data.purchases || [])
                        .filter((p: Purchase) => p && p.template) as Purchase[];
                    
                    set((state) => ({ 
                        purchases: validPurchases,
                        lastPurchaseFetch: {
                            ...state.lastPurchaseFetch,
                            [userId]: now
                        }
                    }));
                    localStorage.setItem(`purchases_${userId}`, JSON.stringify(validPurchases));
                } catch (error) {
                    console.error("Failed to fetch purchases:", error);
                    // Use cached data as fallback if available
                    if (storedPurchases.length > 0) {
                        set({ purchases: storedPurchases });
                    }
                }
            },

            fetchDownloadURL: async (userId: string, templateId: string) => {
                try {
                    const res = await fetch(`/api/purchases/download-url?userId=${userId}&templateId=${templateId}`);
                    if (!res.ok) throw new Error("Failed to fetch download URL");
                    
                    const data = await res.json();
                    
                    if (data.downloadURL) {
                        // Update both the templates and purchases with the download URL
                        set((state) => ({
                            purchases: state.purchases.map(purchase => 
                                purchase.template.id === templateId
                                    ? {
                                        ...purchase,
                                        template: { ...purchase.template, downloadURL: data.downloadURL }
                                    }
                                    : purchase
                            ),
                            templates: state.templates.map(template =>
                                template.id === templateId
                                    ? { ...template, downloadURL: data.downloadURL }
                                    : template
                            )
                        }));
            
                        // Update local storage
                        const storedPurchases: Purchase[] = JSON.parse(localStorage.getItem(`purchases_${userId}`) || "[]");
                        const updatedPurchases = storedPurchases.map(purchase => 
                            purchase.template.id === templateId
                                ? {
                                    ...purchase,
                                    template: { ...purchase.template, downloadURL: data.downloadURL }
                                }
                                : purchase
                        );
                        localStorage.setItem(`purchases_${userId}`, JSON.stringify(updatedPurchases));
            
                        return data.downloadURL;
                    }
                    return null;
                } catch (error) {
                    console.error("Error fetching download URL:", error);
                    return null;
                }
            },

            clearPurchases: () => {
                set({ purchases: [] });
                localStorage.removeItem("purchases"); // Remove localStorage purchases
            },

            setActiveFilters: (filters) => set({ activeFilters: filters }),
            
            applyFilters: () => {
                const { allTemplates, activeFilters } = get();
                let filteredTemplates = [...allTemplates];

                // Apply category filter
                if (activeFilters.category !== "All") {
                    filteredTemplates = filteredTemplates.filter(
                        template => template.category.toLowerCase() === activeFilters.category.toLowerCase()
                    );
                }

                // Apply price filter
                if (activeFilters.price !== "All") {
                    filteredTemplates = filteredTemplates.filter(template => {
                        const price = template.price;
                        switch (activeFilters.price) {
                            case "Under $50":
                                return price < 50;
                            case "$50 - $100":
                                return price >= 50 && price <= 100;
                            case "$100 - $200":
                                return price > 100 && price <= 200;
                            case "$200 - $500":
                                return price > 200 && price <= 500;
                            case "Over $500":
                                return price > 500;
                            default:
                                return true;
                        }
                    });
                }

                set({ templates: filteredTemplates });
            },

            clearFilters: () => {
                const { allTemplates } = get();
                set({
                    activeFilters: { category: "All", price: "All" },
                    templates: allTemplates
                });
            },
        }),
        {
            name: "template-storage",
            partialize: (state) => ({
                templates: state.templates,
                purchases: state.purchases,
                allTemplates: state.allTemplates,
                lastTemplateFetch: state.lastTemplateFetch,
                lastPurchaseFetch: state.lastPurchaseFetch
            }),
        }
    )
);

export const useClientStore = useTemplateStore;
