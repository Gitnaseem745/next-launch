import { NextResponse } from "next/server";
import { collection, query, getDocs } from "firebase/firestore";
import { db } from "@/db/firebase";
import { Purchase } from "@/types/interfaces";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json({ error: "User ID is required" }, { status: 400 });
    }

    const purchasesRef = collection(db, "users", userId, "purchases");
    const q = query(purchasesRef);
    const querySnapshot = await getDocs(q);

    const purchases: Purchase[] = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Purchase[];

    return NextResponse.json({ purchases, total: purchases.length }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 500 });
  }
}
