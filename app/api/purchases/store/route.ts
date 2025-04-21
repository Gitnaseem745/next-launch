import { NextResponse } from "next/server";
import { auth, User } from "@clerk/nextjs/server";
import { db } from "@/db/firebase";
import { doc, updateDoc, increment, setDoc, serverTimestamp, getDoc } from "firebase/firestore";
import { Template, Purchase } from "@/types/interfaces";

interface PurchaseRequest {
    userId: string;
    templateId: string;
    paymentId: string;
    template: Template;
    orderId: string;
    user: User;
}

export async function POST(req: Request) {
    try {
        const { userId } = await auth();

        if (!userId) {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
            );
        }

        const body: PurchaseRequest = await req.json();
        const { templateId, paymentId, template, orderId, user } = body;

        // Validate required fields
        if (!templateId || !paymentId || !template) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        // Firestore ref to user
        const userRef = doc(db, "users", userId);

        // Check if user doc already exists
        const userSnap = await getDoc(userRef);

        if (!userSnap.exists()) {
            // New user: create with joinedAt
            const userData = {
                id: user?.id,
                name: user?.fullName,
                email: user?.emailAddresses?.[0]?.emailAddress || "",
                role: "user",
                status: "active",
                joinedAt: Date.now(),
            };

            await setDoc(userRef, userData);
        } else {
            // Existing user: update without touching joinedAt
            const updateData = {
                id: user?.id,
                name: user?.fullName,
                email: user?.emailAddresses?.[0]?.emailAddress || "",
                role: "user",
                status: "active",
            };

            await setDoc(userRef, updateData, { merge: true });
        }

        // Check if purchase already exists
        const purchaseRef = doc(db, "users", userId, "purchases", templateId);

        // Create purchase record
        const purchaseData: Purchase = {
            userId,
            templateId,
            paymentId,
            orderId,
            paymentAmount: template.price,
            paymentCurrency: template.currency,
            status: "completed",
            purchaseDate: new Date().toISOString(),
            template: {
                id: template.id,
                title: template.title,
                description: template.description,
                category: template.category,
                tags: template.tags,
                price: template.price,
                currency: template.currency,
                isFree: template.isFree,
                thumbnailImage: template.thumbnailImage,
                thumbnailGif: template.thumbnailGif,
                author: {
                    id: template.author.id,
                    name: template.author.name,
                    email: template.author.email,
                    image: template.author.image,
                },
                salesCount: template.salesCount + 1,
                reviews: template.reviews,
                sections: template.sections,
                features: template.features,
                previewURL: template.previewURL,
                downloadURL: template.downloadURL,
                filesIncluded: template.filesIncluded,
                license: template.license,
                techStack: template.techStack,
                isPurchased: true,
            },
            createdAt: new Date().toISOString(),
            verifiedAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        await setDoc(purchaseRef, purchaseData);

        // Update user total templates purchase count
        await updateDoc(userRef, {
            purchaseCount: increment(1),
        });

        // Update template sales count
        const templateRef = doc(db, "templates", templateId);
        await updateDoc(templateRef, {
            salesCount: increment(1)
        });

        return NextResponse.json({
            success: true,
            purchase: {
                ...purchaseData
            },
            message: "Purchase recorded successfully",
        });
    } catch (error) {
        console.error("Purchase creation error:", error);
        return NextResponse.json(
            {
                error: "Failed to create purchase",
                details: error instanceof Error ? error.message : "Unknown error"
            },
            { status: 500 }
        );
    }
}
