import { NextRequest, NextResponse } from "next/server";
import { getAdminDB } from "@/lib/firebase-admin"; // Use Admin SDK
import { verifyClerkToken } from "@/lib/auth";

export async function GET(req: NextRequest) {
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

    const { searchParams } = new URL(req.url);
    const templateId = searchParams.get("templateId");

    if (!templateId) {
      console.error("❌ Missing parameters:", { userId, templateId });
      return NextResponse.json({ error: "Missing parameters" }, { status: 400 });
    }

    console.log("🔍 Checking purchase for:", { userId, templateId });

    // Fetch purchase data using Admin SDK
  const adminDB = getAdminDB();
  const purchaseRef = adminDB.collection("users").doc(userId).collection("purchases").doc(templateId);
    const purchaseSnap = await purchaseRef.get();

    if (!purchaseSnap.exists) {
      console.error("❌ Purchase not found:", { userId, templateId });
      return NextResponse.json({ error: "Purchase not found" }, { status: 404 });
    }

    console.log("✅ Purchase found:", purchaseSnap.data());

    // Fetch template data using Admin SDK
    const templateRef = adminDB.collection("templates").doc(templateId);
    const templateSnap = await templateRef.get();

    if (!templateSnap.exists) {
      console.error("❌ Template not found:", { templateId });
      return NextResponse.json({ error: "Template not found" }, { status: 404 });
    }

    console.log("✅ Template found:", templateSnap.data());

  const templateData = templateSnap.data();
  const downloadURL = templateData?.downloadURL || "";

    // Update the purchase document with the download URL
    await purchaseRef.update({
      "template.downloadURL": downloadURL,
      updatedAt: new Date().toISOString(),
    });

    console.log("🎯 Returning download URL:", downloadURL);
    return NextResponse.json({ downloadURL });

  } catch (error) {
    console.error("❌ Internal Server Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
