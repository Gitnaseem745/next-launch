import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import crypto from "crypto";
import { getAdminDB } from "@/lib/firebase-admin"; // Use Admin SDK

export async function POST(req: Request) {
  let adminDB: FirebaseFirestore.Firestore | null = null;

  try {
    // Verify user authentication
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await req.json();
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

    // Debugging logs
    console.log("razorpay_order_id:", razorpay_order_id);
    console.log("razorpay_payment_id:", razorpay_payment_id);
    console.log("razorpay_signature:", razorpay_signature);

    // Verify signature
    const generated_signature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
      .update(razorpay_order_id + "|" + razorpay_payment_id)
      .digest("hex");

    console.log("generated_signature:", generated_signature);

    adminDB = getAdminDB();

    if (generated_signature !== razorpay_signature) {
      // Log failed verification attempt
      await adminDB.collection("payment_attempts").add({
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
    await adminDB.collection("payment_logs").add({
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
    if (adminDB) {
      await adminDB.collection("payment_errors").add({
        error: error instanceof Error ? error.message : "Unknown error",
        timestamp: new Date().toISOString(),
      });
    }

    return NextResponse.json(
      { 
        error: "Payment verification failed",
        details: error instanceof Error ? error.message : "Unknown error"
      },
      { status: 500 }
    );
  }
}
