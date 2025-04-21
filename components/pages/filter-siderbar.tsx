"use client";

import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { useTemplateStore } from "@/store/templateStore";
import { siteConfig } from "@/config/siteConfig";

export default function FilterSidebar({ isOpen, onClose }: { 
    isOpen: boolean;
    onClose: () => void;
}) {
    const { sidebar } = siteConfig.templates.sections.header.filter;
    const { categories, prices } = sidebar;
    const [isMounted, setIsMounted] = useState(false);
    const { activeFilters, setActiveFilters, applyFilters, clearFilters } = useTemplateStore();

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const handleApplyFilters = () => {
        applyFilters();
        onClose();
    };

    const handleClearFilters = () => {
        clearFilters();
        onClose();
    };

    if (!isMounted) return null;

    return (
        <>
            {/* Backdrop */}
            {isOpen && (
                <div 
                    className="fixed inset-0 bg-black/70 z-40 transition-opacity"
                    onClick={onClose}
                />
            )}

            {/* Sidebar */}
            <div 
                className={`fixed right-0 top-0 h-full w-[300px] bg-background shadow-lg z-50 transform transition-transform duration-300 ease-in-out ${
                    isOpen ? 'translate-x-0' : 'translate-x-full'
                }`}
            >
                <div className="h-full flex flex-col">
                    {/* Header */}
                    <div className="flex items-center justify-between p-4 border-b border-border">
                        <h2 className="text-lg font-semibold">{sidebar.title}</h2>
                        <Button 
                            variant="ghost" 
                            size="icon" 
                            onClick={onClose}
                            className="hover:bg-border"
                        >
                            <X className="h-4 w-4" />
                        </Button>
                    </div>

                    {/* Content */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-6">
                        {/* Categories Section */}
                        <div className="space-y-3">
                            <h3 className="text-sm font-medium text-subtext">{categories.title}</h3>
                            <div className="grid grid-cols-2 gap-2">
                                {categories.categories.map((category) => (
                                    <Button
                                        key={category}
                                        variant={activeFilters.category === category ? "secondary" : "outline"}
                                        className="w-full text-sm"
                                        onClick={() => setActiveFilters({ ...activeFilters, category })}
                                    >
                                        {category}
                                    </Button>
                                ))}
                            </div>
                        </div>

                        {/* Price Section */}
                        <div className="space-y-3">
                            <h3 className="text-sm font-medium text-subtext">{prices.title}</h3>
                            <div className="grid grid-cols-2 gap-2">
                                {prices.prices.map((price) => (
                                    <Button
                                        key={price}
                                        variant={activeFilters.price === price ? "secondary" : "outline"}
                                        className="w-full text-sm"
                                        onClick={() => setActiveFilters({ ...activeFilters, price })}
                                    >
                                        {price}
                                    </Button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="p-4 border-t border-border space-y-2">
                        <Button 
                            className="w-full" 
                            onClick={handleApplyFilters}
                        >
                            {sidebar.buttons.apply}
                        </Button>
                        <Button 
                            variant="outline"
                            className="w-full" 
                            onClick={handleClearFilters}
                        >
                            {sidebar.buttons.clear}
                        </Button>
                    </div>
                </div>
            </div>
        </>
    );
}
