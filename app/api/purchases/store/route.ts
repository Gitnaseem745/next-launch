import { NextResponse } from "next/server";
import { getAdminDB } from "@/lib/firebase-admin"; // Use Admin SDK
import { verifyClerkToken } from "@/lib/auth";
import { FieldValue } from "firebase-admin/firestore";

export async function POST(req: Request) {
  const authHeader = req.headers.get("authorization");
  const token = authHeader?.split("Bearer ")[1];

  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { sub: userId } = await verifyClerkToken(token);

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { templateId, paymentId, template, orderId, user } = body;

    // Validate required fields
    if (!templateId || !paymentId || !template) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

  const adminDB = getAdminDB();

  // Firestore ref to user
  const userRef = adminDB.collection("users").doc(userId);

    // Check if user doc already exists
    const userSnap = await userRef.get();

    if (!userSnap.exists) {
      // New user: create with joinedAt
      const userData = {
        id: user?.id,
        name: user?.fullName,
        email: user?.emailAddresses?.[0]?.emailAddress || "",
        role: "user",
        status: "active",
        joinedAt: new Date().toISOString(),
      };

      await userRef.set(userData);
    } else {
      // Existing user: update without touching joinedAt
      const updateData = {
        id: user?.id,
        name: user?.fullName,
        email: user?.emailAddresses?.[0]?.emailAddress || "",
        role: "user",
        status: "active",
      };

      await userRef.update(updateData);
    }

    // Check if purchase already exists
    const purchaseRef = userRef.collection("purchases").doc(templateId);

    // Create purchase record
    const purchaseData = {
      userId,
      templateId,
      paymentId,
      orderId,
      paymentAmount: template.price,
      paymentCurrency: template.currency,
      status: "completed",
      purchaseDate: new Date().toISOString(),
      template: {
        ...template,
        salesCount: template.salesCount + 1,
        isPurchased: true,
      },
      createdAt: new Date().toISOString(),
      verifiedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    await purchaseRef.set(purchaseData);

    // Update template sales count
    const templateRef = adminDB.collection("templates").doc(templateId);
    await templateRef.update({
      salesCount: FieldValue.increment(1),
    });

    return NextResponse.json({
      success: true,
      purchase: purchaseData,
      message: "Purchase recorded successfully",
    });
  } catch (error) {
    console.error("Purchase creation error:", error);
    return NextResponse.json(
      {
        error: "Failed to create purchase",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
