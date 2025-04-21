import { NextResponse } from "next/server";
import { db } from "@/db/firebase";
import { collection, query, where, getDocs, orderBy } from "firebase/firestore";
import { verifyClerkToken } from "@/lib/auth";

export async function GET(req: Request) {
    const authHeader = req.headers.get("authorization");
    const token = authHeader?.split("Bearer ")[1];

    if (!token) {
        return NextResponse.json(
            { error: "Unauthorized" },
            { status: 401 }
        );
    }

    try {
        const { sub: userId } = await verifyClerkToken(token);

        if (!userId) {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
            );
        }

        const ifModifiedSince = req.headers.get('if-modified-since');
        const lastModified = new Date(ifModifiedSince || '');

        // Create the query with proper index usage
        const purchasesRef = collection(db, "purchases");

        // First, create a basic query without the date filter
        const baseQuery = query(
            purchasesRef,
            where("userId", "==", userId),
            orderBy("updatedAt", "asc")
        );

        try {
            const snapshot = await getDocs(baseQuery);

            // Filter results in memory if we have a last-modified date
            const modifiedDocs = ifModifiedSince 
                ? snapshot.docs.filter(doc => {
                    const updateTime = new Date(doc.data().updatedAt);
                    return updateTime > lastModified;
                })
                : snapshot.docs;

            // If no modified purchases found, return 304
            if (modifiedDocs.length === 0) {
                return new NextResponse(null, { status: 304 });
            }

            // Get the latest update time from the documents
            const latestUpdate = modifiedDocs.reduce((latest, doc) => {
                const updateTime = new Date(doc.data().updatedAt);
                return updateTime > latest ? updateTime : latest;
            }, new Date(0));

            // Return 200 to indicate modifications exist
            return NextResponse.json({ 
                modified: true,
                lastModified: latestUpdate.toISOString(),
                count: modifiedDocs.length
            });

        } catch (error) {
            if (error instanceof Error) {
                console.error("Firebase Error:", error.name, error.message);
                
                if (error.name === 'failed-precondition') {
                    // Create the index definition URL
                    const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
                    const indexUrl = `https://console.firebase.google.com/project/${projectId}/firestore/indexes`;
                    
                    console.error(`Please create an index for the following fields:
                    Collection: purchases
                    Fields: 
                    - userId (Ascending)
                    - updatedAt (Descending)
                    
                    You can create it here: ${indexUrl}`);
                    
                    return NextResponse.json({
                        error: "Database configuration error",
                        message: "Please try again in a few minutes while we set up the database.",
                        indexUrl
                    }, { status: 503 });
                }

                return NextResponse.json({
                    error: "Database error",
                    message: "An error occurred while accessing the database."
                }, { status: 500 });
            }

            throw error;
        }

    } catch (error) {
        console.error("Error checking purchase updates:", error);
        return NextResponse.json(
            { 
                error: "Failed to check updates",
                message: "An unexpected error occurred while checking for updates."
            },
            { status: 500 }
        );
    }
}
