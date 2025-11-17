import { NextResponse } from "next/server";
import { getAdminDB } from "@/lib/firebase-admin";
import { verifyClerkToken } from "@/lib/auth";
import { Purchase } from "@/types/interfaces";

export async function GET(req: Request) {
  const authHeader = req.headers.get("authorization");
  const token = authHeader?.split("Bearer ")[1];

  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { sub: userId } = await verifyClerkToken(token);

  const adminDB = getAdminDB();
  const purchasesSnapshot = await adminDB
      .collection("users")
      .doc(userId)
      .collection("purchases")
      .get();

    const purchases: Purchase[] = purchasesSnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Purchase[];

    return NextResponse.json({ purchases, total: purchases.length }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 500 });
  }
}
