import { doc, getDoc } from "firebase/firestore";
import { db } from "@/db/firebase";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    const userId = req.nextUrl.searchParams.get("userId");
    const templateId = req.nextUrl.searchParams.get("templateId");
    if (!userId || !templateId) {
        return NextResponse.json({ error: "Missing parameters" }, { status: 400 });
    }
    try {
        const purchaseRef = doc(db, "users", userId, "purchases", templateId);
        const purchaseSnap = await getDoc(purchaseRef);

        if (purchaseSnap.exists()) {
            return NextResponse.json({ purchased: true }, { status: 200 });
        } else {
            return NextResponse.json({ purchased: false }, { status: 404 });
        }
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
