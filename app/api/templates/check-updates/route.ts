import { NextResponse } from "next/server";
import { db } from "@/db/firebase";
import { collection, query, where, getDocs } from "firebase/firestore";

export async function GET(req: Request) {
    const ifModifiedSince = req.headers.get('if-modified-since');
    const lastModified = new Date(ifModifiedSince || '');

    try {
        // Check for templates modified after the last fetch
        const templatesRef = collection(db, "templates");
        const q = query(
            templatesRef,
            where("updatedAt", ">", lastModified.toISOString())
        );
        const snapshot = await getDocs(q);

        // If no modified templates found, return 304
        if (snapshot.empty) {
            return new NextResponse(null, { status: 304 });
        }

        // Return 200 to indicate modifications exist
        return NextResponse.json({ modified: true });
    } catch (error) {
        console.error("Error checking template updates:", error);
        return NextResponse.json(
            { error: "Failed to check updates" },
            { status: 500 }
        );
    }
}
