import { Template } from "@/types/interfaces";
import { useUser, useAuth } from "@clerk/nextjs";
import { Dispatch, SetStateAction, useState } from "react";
import { Button } from "@/components/ui/button";
import { useTemplateStore } from "@/store/templateStore";
import { isPurchased } from "@/lib/utils";

export default function PurchaseButton({
    template,
    setShowCheckout,
}: {
    template: Template;
    setShowCheckout: Dispatch<SetStateAction<boolean>>;
}) {
    const { purchases, fetchDownloadURL } = useTemplateStore();
    const { user } = useUser();
    const { getToken } = useAuth(); // Get the token from Clerk
    const [isLoading, setIsLoading] = useState(false);

    const handlePurchase = () => {
        if (!user?.id) {
            return;
        }
        setShowCheckout(true);
    };

    const handleDownloadUrl = async () => {
        if (!user?.id) return;

        setIsLoading(true);
        try {
            const token = await getToken(); // Retrieve the token
            if (!token) throw new Error("Failed to retrieve token");

            const downloadURL = await fetchDownloadURL(user.id, template.id, token); // Pass the token
            if (downloadURL) {
                window.location.href = downloadURL;
            }
        } catch (error) {
            console.error("Error fetching download URL:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const isPurchasedTemplate = isPurchased(purchases, template.id);
    const purchasedTemplate = purchases.find((p) => p.template.id === template.id)?.template;
    const hasDownloadURL = purchasedTemplate?.downloadURL;

    return !isPurchasedTemplate ? (
        <Button
            variant="secondary"
            className="w-fit max-sm:w-full truncate overflow-hidden whitespace-nowrap"
            onClick={handlePurchase}
        >
            Get Access for ${template.price}
        </Button>
    ) : !hasDownloadURL ? (
        <Button
            variant="secondary"
            className="w-fit max-sm:w-full truncate overflow-hidden whitespace-nowrap"
            onClick={handleDownloadUrl}
            disabled={isLoading}
        >
            {isLoading ? "Fetching..." : "Fetch Download URL"}
        </Button>
    ) : (
        <Button
            variant="secondary"
            className="w-fit max-sm:w-full truncate overflow-hidden whitespace-nowrap"
            onClick={() => (window.location.href = purchasedTemplate.downloadURL)}
        >
            Download Template
        </Button>
    );
}
