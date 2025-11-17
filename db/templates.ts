// Utility-only seed file: replace the placeholder objects below with real template data
// when you need to push new entries into Firestore via the Add Template section.
// Keeping only dummy data ensures the public repo never contains private download links.

import { generateTemplateId } from "@/lib/utils";
import { Template, TemplateMeta } from "@/types/interfaces";

const author = {
    id: "author_placeholder",
    name: "Template Author",
    email: "author@example.com",
    image: "/author/author_img.jpg",
};

export const templatesMeta: TemplateMeta[] = [
    {
        title: "Sample Template",
        description: "Replace this entry with the template you want to seed. Metadata is only used for SEO fallbacks.",
        category: "landing page",
    thumbnailImage: "/mock_images/themes.png",
        updatedAt: new Date().toISOString(),
    },
];

export const Templates: Template[] = [
    {
        id: `tpl_${generateTemplateId()}`,
        title: "Sample Template",
        description: "This placeholder shows the required fields when seeding Firestore. Swap it with your actual template data before running the Add Template page.",
        category: "landing page",
        tags: ["sample", "landing", "nextjs"],
        techStack: ["Next.js", "TypeScript", "Tailwind"],
        price: 0,
        currency: "USD",
        isFree: true,
        author,
        previewURL: "https://example.com",
        downloadURL: "",
    thumbnailImage: "/mock_images/themes.png",
    thumbnailGif: "/mock_images/animation-mock.png",
        filesIncluded: ["app", "components", "config"],
        license: "personal",
        salesCount: 0,
        reviews: [],
        status: "draft",
        sections: ["Hero", "Features", "CTA"],
        features: ["Responsive", "SEO ready", "Easy to customize"],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isPurchased: false,
    },
];

export const template = Templates[0];
