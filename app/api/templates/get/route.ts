import { NextResponse } from "next/server";
import { db } from "@/db/firebase";
import { collection, getDocs } from "firebase/firestore";


export async function GET() {
    try {
        const templatesRef = collection(db, "templates");
        const templatesSnapshot = await getDocs(templatesRef);

        // Map the documents to return structured data
        const templates = templatesSnapshot.docs.map((doc) => {
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const { downloadURL, ...dataWithoutDownload } = doc.data(); // Extract downloadURL
            return {
                id: doc.id,
                ...dataWithoutDownload,
                downloadURL: "", // Set it to an empty string instead of removing it
            };
        });


        return NextResponse.json(templates, { status: 200 });
    } catch (error) {
        console.error("Error fetching templates:", error);
        return NextResponse.json({ error: "Failed to fetch templates" }, { status: 500 });
    }
}
