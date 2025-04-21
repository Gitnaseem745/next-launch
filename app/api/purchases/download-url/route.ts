import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db/firebase";
import { doc, getDoc } from "firebase/firestore";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");
    const templateId = searchParams.get("templateId");

    if (!userId || !templateId) {
      console.error("❌ Missing parameters:", { userId, templateId });
      return NextResponse.json({ error: "Missing parameters" }, { status: 400 });
    }

    console.log("🔍 Checking purchase for:", { userId, templateId });

    // Fetch purchase data
    const purchaseRef = doc(db, "users", userId, "purchases", templateId);
    const purchaseSnap = await getDoc(purchaseRef);

    if (!purchaseSnap.exists()) {
      console.error("❌ Purchase not found:", { userId, templateId });
      return NextResponse.json({ error: "Purchase not found" }, { status: 404 });
    }

    console.log("✅ Purchase found:", purchaseSnap.data());

    // Fetch template data
    const templateRef = doc(db, "templates", templateId);
    const templateSnap = await getDoc(templateRef);

    if (!templateSnap.exists()) {
      console.error("❌ Template not found:", { templateId });
      return NextResponse.json({ error: "Template not found" }, { status: 404 });
    }

    console.log("✅ Template found:", templateSnap.data());

    const templateData = templateSnap.data();
    const downloadURL = templateData.downloadURL || "";

    console.log("🎯 Returning download URL:", downloadURL);
    return NextResponse.json({ downloadURL });

  } catch (error) {
    console.error("❌ Internal Server Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
