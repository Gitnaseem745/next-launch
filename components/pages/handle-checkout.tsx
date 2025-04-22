"use client"
import { useState } from "react";
import RazorpayCheckout from "./razorpay-checkout";
import { Template } from "@/types/interfaces";

export default function Checkout({ template }: { template: Template}) {
    const [showCheckout, setShowCheckout] = useState(false);
    
    return (
        showCheckout && (
            <RazorpayCheckout
                template={template}
                onSuccess={() => setShowCheckout(false)}
                onError={() => setShowCheckout(false)}
            />
        )
    )
}
