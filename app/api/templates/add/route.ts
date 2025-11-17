import { NextResponse } from "next/server";
import { Template } from "@/types/interfaces";
import { getAdminDB } from "@/lib/firebase-admin";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { id, title, description, category, tags, techStack, price, currency, isFree, author, previewURL, downloadURL, thumbnailImage, thumbnailGif, filesIncluded, license, salesCount, reviews, sections, features, status, createdAt, updatedAt, isPurchased }: Template = body;

        if (!id || !title || !category || !price || !author.id) {
            return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
        }

        
        const newTemplate: Template = {
            id,
            title,
            description,
            category,
            tags,
            techStack,
            price,
            currency,
            isFree,
            author,
            previewURL,
            downloadURL,
            thumbnailImage,
            thumbnailGif,
            filesIncluded,
            license,
            salesCount,
            reviews,
            sections,
            features,
            status,
            createdAt: createdAt || new Date().toISOString(),
            updatedAt: updatedAt || new Date().toISOString(),
            isPurchased
        };

        
        // Add template to Firestore using Admin SDK
    const adminDB = getAdminDB();
    await adminDB.collection("templates").doc(id).set(newTemplate);
        
        return NextResponse.json({ message: "Template added successfully.", template: newTemplate }, { status: 200 });

    } catch (error) {
        return NextResponse.json({ error: "Internal Server Error", details: error }, { status: 500 });
    }
}
