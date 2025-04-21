'use client'
import { useState } from "react";
import { Button } from "../ui/button";
import FilterSidebar from "./filter-siderbar";
import { siteConfig } from "@/config/siteConfig";

export default function FilterButton() {
    const { filter } = siteConfig.templates.sections.header;
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    
    return (
        <div className="relative w-fit h-fit">
            <Button
                onClick={() => setIsFilterOpen((prev) => !prev)}
                size="lg"
                variant="secondary"
                className="rounded-lg cursor-pointer"
            >
                {filter.title}
            </Button>
            <FilterSidebar
                isOpen={isFilterOpen}
                onClose={() => setIsFilterOpen(false)}
            />
        </div>
    )
}
