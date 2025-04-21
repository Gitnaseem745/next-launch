import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import crypto from "crypto";
import { db } from "@/db/firebase";
import { collection, addDoc } from "firebase/firestore";

interface PaymentVerificationRequest {
    razorpay_payment_id: string;
    razorpay_order_id: string;
    razorpay_signature: string;
    templateId: string;
    amount: number;
}

export async function POST(req: Request) {
    try {
        // Verify user authentication
        const { userId } = await auth();
        if (!userId) {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
            );
        }

        const body: PaymentVerificationRequest = await req.json();
        const { 
            razorpay_payment_id, 
            razorpay_order_id, 
            razorpay_signature,
            templateId,
            amount 
        } = body;

        // Validate required fields
        if (!razorpay_payment_id || !razorpay_order_id || !razorpay_signature || !templateId || !amount) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        // Verify signature
        const generated_signature = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
            .update(razorpay_order_id + "|" + razorpay_payment_id)
            .digest("hex");

        if (generated_signature !== razorpay_signature) {
            // Log failed verification attempt
            await addDoc(collection(db, "payment_attempts"), {
                userId,
                templateId,
                razorpay_payment_id,
                razorpay_order_id,
                status: "failed",
                reason: "invalid_signature",
                timestamp: new Date().toISOString(),
            });

            return NextResponse.json(
                { error: "Invalid signature" },
                { status: 400 }
            );
        }

        // Log successful verification
        await addDoc(collection(db, "payment_logs"), {
            userId,
            templateId,
            razorpay_payment_id,
            amount,
            status: "success",
            timestamp: new Date().toISOString(),
        });

        return NextResponse.json({ 
            success: true,
            message: "Payment verified successfully",
            payment: {
                razorpay_payment_id,
                razorpay_order_id,
                razorpay_signature,
                templateId,
                amount
            }
        });
    } catch (error) {
        console.error("Payment verification error:", error);

        // Log error
        await addDoc(collection(db, "payment_errors"), {
            error: error instanceof Error ? error.message : "Unknown error",
            timestamp: new Date().toISOString(),
        });

        return NextResponse.json(
            { 
                error: "Payment verification failed",
                details: error instanceof Error ? error.message : "Unknown error"
            },
            { status: 500 }
        );
    }
}
