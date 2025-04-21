import { Template } from "@/types/interfaces";
import { useUser } from "@clerk/nextjs";
import { Dispatch, SetStateAction, useState } from "react";
import { Button } from "@/components/ui/button";
import { useTemplateStore } from "@/store/templateStore";
import { isPurchased } from "@/lib/utils";

export default function PurchaseButton({ template, setShowCheckout }: { template: Template, setShowCheckout: Dispatch<SetStateAction<boolean>> }) {
    const { purchases, fetchDownloadURL } = useTemplateStore();
    const { user } = useUser();
    const [isLoading, setIsLoading] = useState(false);

    const handlePurchase = () => {
        if (!user?.id) {
            return;
        }
        setShowCheckout(true);
    }

    const handleDownloadUrl = async () => {
        if (!user?.id) return;
        
        setIsLoading(true);
        try {
            const downloadURL = await fetchDownloadURL(user.id, template.id);
            if (downloadURL) {
                window.location.href = downloadURL;
            }
        } catch (error) {
            console.error("Error fetching download URL:", error);
        } finally {
            setIsLoading(false);
        }
    }

    const isPurchasedTemplate = isPurchased(purchases, template.id);
    const purchasedTemplate = purchases.find(p => p.template.id === template.id)?.template;
    const hasDownloadURL = purchasedTemplate?.downloadURL;

    return (
        !isPurchasedTemplate ? (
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
                onClick={() => window.location.href = purchasedTemplate.downloadURL}
            >
                Download Template
            </Button>
        )
    )
}


// import { Template } from "@/types/interfaces";
// import { useUser } from "@clerk/nextjs";
// import { Dispatch, SetStateAction, useState } from "react";
// import { Button } from "./button";
// import { useTemplateStore } from "@/store/templateStore";
// import { isPurchased } from "@/lib/utils";
// import SignInWarning from "./sign-in-warning";

// export default function PurchaseButton({ template, setShowCheckout }: { template: Template, setShowCheckout: Dispatch<SetStateAction<boolean>> }) {
//     const { purchases } = useTemplateStore();
//     const { user } = useUser();
//     const [signIn, setSignIn] = useState(false);

//     const handlePurchase = () => {
//         if (!user?.id) {
//             setSignIn(true);
//             return;
//         }
//         setShowCheckout(true);
//     }

//     return (
//         <div className="relative">
//             {!isPurchased(purchases, template.id) ? (
//                 <Button
//                     variant="secondary"
//                     className="w-fit max-sm:w-full truncate overflow-hidden whitespace-nowrap"
//                     onClick={handlePurchase}
//                 >
//                     Get Access for ${template.price}
//                 </Button>
//             ) : (
//                 <Button
//                     variant="secondary"
//                     className="w-fit max-sm:w-full truncate overflow-hidden whitespace-nowrap"
//                     onClick={() => window.location.href = template.downloadURL}
//                 >
//                     Download Template
//                 </Button>
//             )}
//             <SignInWarning isSignIn={signIn} setIsSignIn={setSignIn} />
//         </div>
//     )
// }
