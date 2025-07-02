import { Template } from "@/types/interfaces";
import { useUser, useAuth } from "@clerk/nextjs";
import { Dispatch, SetStateAction, useState } from "react";
import { Button } from "@/components/ui/button";
import { useTemplateStore } from "@/store/templateStore";
import { isPurchased } from "@/lib/utils";
import SignInWarning from "@/components/ui/sign-in-warning";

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
    const [showSignInWarning, setShowSignInWarning] = useState(false);

    const handlePurchase = () => {
        if (!user?.id) {
            setShowSignInWarning(true);
            return;
        }
        
        // For free templates, handle purchase directly
        if (template.isFree) {
            handleFreePurchase();
            return;
        }
        
        setShowCheckout(true);
    };

    const handleFreePurchase = async () => {
        if (!user?.id) return;

        setIsLoading(true);
        try {
            const token = await getToken();
            if (!token) throw new Error("Failed to retrieve token");

            // Create a purchase record for free template
            const response = await fetch('/api/purchases/store', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify({
                    templateId: template.id,
                    paymentId: `free_${Date.now()}`, // Generate a unique payment ID for free templates
                    orderId: `free_order_${Date.now()}`,
                    template: template,
                    user: {
                        id: user.id,
                        fullName: user.fullName,
                        emailAddresses: user.emailAddresses,
                    }
                }),
            });

            if (!response.ok) {
                throw new Error('Failed to create purchase record');
            }

            const result = await response.json();
            
            // Add the purchase to the store
            const { addPurchase } = useTemplateStore.getState();
            addPurchase(result.purchase);

            // Fetch and redirect to download URL
            const downloadURL = await fetchDownloadURL(user.id, template.id, token);
            if (downloadURL) {
                window.location.href = downloadURL;
            }
        } catch (error) {
            console.error("Error with free purchase:", error);
        } finally {
            setIsLoading(false);
        }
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

    return (
        <>
            <SignInWarning isSignIn={showSignInWarning} setIsSignIn={setShowSignInWarning} />
            {!isPurchasedTemplate ? (
                <Button
                    variant="secondary"
                    className="w-full px-3 py-2 text-xs whitespace-nowrap overflow-hidden text-ellipsis"
                    onClick={handlePurchase}
                    disabled={isLoading && template.isFree}
                >
                    {isLoading && template.isFree 
                        ? "Getting Free Template..." 
                        : `Get Access for ${template.isFree ? "Free" : template.price} ${template.isFree ? "" : template.currency}`
                    }
                </Button>
            ) : !hasDownloadURL ? (
                <Button
                    variant="secondary"
                    className="w-full px-3 py-2 text-xs whitespace-nowrap overflow-hidden text-ellipsis"
                    onClick={handleDownloadUrl}
                    disabled={isLoading}
                >
                    {isLoading ? "Fetching..." : "Fetch Download URL"}
                </Button>
            ) : (
                <Button
                    variant="secondary"
                    className="w-full px-3 py-2 text-xs whitespace-nowrap"
                    onClick={() => (window.location.href = purchasedTemplate.downloadURL)}
                >
                    Download Template
                </Button>
            )}
        </>
    );
}
