"use client";

import { useEffect } from "react";
import { useTemplateStore } from "@/store/templateStore";
import { useUser, useAuth } from "@clerk/nextjs"; // Import useAuth for token retrieval
import { RazorpayCheckoutProps, RazorpayResponse } from "@/types/interfaces";

export default function RazorpayCheckout({ template, onSuccess, onError }: RazorpayCheckoutProps) {
    const { user } = useUser();
    const { getToken } = useAuth(); // Get the token from Clerk
    const { addPurchase, templates } = useTemplateStore();

    useEffect(() => {
        const initializePayment = async () => {
            try {
                // Check if template still exists
                const templateExists = templates.some(t => t.id === template.id);
                if (!templateExists) {
                    onError();
                    return;
                }

                // First create an order
                const orderResponse = await fetch("/api/payments/create-order", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        amount: template.price * 100, // Amount in paise
                        currency: "INR",
                    }),
                });

                if (!orderResponse.ok) {
                    throw new Error("Failed to create order");
                }

                const orderData = await orderResponse.json();

                const options = {
                    key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
                    amount: template.price * 100,
                    currency: "INR",
                    name: "Next Launch",
                    description: `Purchase ${template.title}`,
                    image: "/logos/logo.png",
                    order_id: orderData.id, // Add the order ID here
                    handler: async (response: RazorpayResponse) => {
                        try {
                            // Verify payment
                            const verifyRes = await fetch("/api/payments/verify", {
                                method: "POST",
                                headers: {
                                    "Content-Type": "application/json",
                                },
                                body: JSON.stringify({
                                    razorpay_payment_id: response.razorpay_payment_id,
                                    razorpay_order_id: response.razorpay_order_id,
                                    razorpay_signature: response.razorpay_signature,
                                    templateId: template.id,
                                    amount: template.price,
                                }),
                            });

                            if (!verifyRes.ok) throw new Error("Payment verification failed");

                            // Check if template still exists before storing purchase
                            const templateStillExists = templates.some(t => t.id === template.id);
                            if (!templateStillExists) {
                                throw new Error("This template is no longer available");
                            }

                            // Retrieve token
                            const token = await getToken();
                            if (!token) throw new Error("Failed to retrieve token");

                            // Store purchase in database
                            const storeRes = await fetch("/api/purchases/store", {
                                method: "POST",
                                headers: {
                                    "Content-Type": "application/json",
                                    Authorization: `Bearer ${token}`, // Pass the token
                                },
                                body: JSON.stringify({
                                    userId: user?.id,
                                    templateId: template.id,
                                    orderId: response.razorpay_order_id,
                                    paymentId: response.razorpay_payment_id,
                                    template,
                                    user,
                                }),
                            });

                            if (!storeRes.ok) {
                                const error = await storeRes.json();
                                throw new Error(error.message || "Failed to store purchase");
                            }

                            // Add to purchases in store
                            addPurchase({
                                userId: user?.id || "",
                                templateId: template.id,
                                orderId: response.razorpay_order_id,
                                paymentId: response.razorpay_payment_id,
                                paymentAmount: template.price,
                                paymentCurrency: "INR",
                                status: "completed",
                                purchaseDate: new Date().toISOString(),
                                template,
                                createdAt: new Date().toISOString(),
                                verifiedAt: new Date().toISOString(),
                                updatedAt: new Date().toISOString(),
                            });

                            console.log("Purchase successful!");
                            onSuccess();

                            // Call the purchase notification API after the checkout process is complete
                            await fetch("/api/purchase-notify", {
                                method: "POST",
                                headers: {
                                    "Content-Type": "application/json",
                                },
                                body: JSON.stringify({
                                    username: user?.fullName,
                                    email: user?.primaryEmailAddress?.emailAddress,
                                    templateName: template.title,
                                    templateId: template.id,
                                    templatePrice: template.price,
                                    templateCategory: template.category,
                                    paymentId: response.razorpay_payment_id,
                                }),
                            }).then((notifyRes) => {
                                if (!notifyRes.ok) {
                                    console.error("Failed to send purchase notification");
                                } else {
                                    console.log("Purchase notification sent successfully");
                                }
                            });
                        } catch (error) {
                            console.error("Purchase failed:", error);
                            onError();
                        }
                    },
                    prefill: {
                        name: user?.fullName || "",
                        email: user?.primaryEmailAddress?.emailAddress || "",
                    },
                    theme: {
                        color: "#000000",
                    },
                };

                const razorpay = new (window as any).Razorpay(options);
                razorpay.open();
            } catch (error) {
                console.error("Failed to initialize payment:", error);
                onError();
            }
        };

        initializePayment();

        return () => {
            console.log("Cleaning up Razorpay instance");
        };
    }, [template, user, addPurchase, templates, onSuccess, onError, getToken]);

    return null;
}
