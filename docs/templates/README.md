# Template Publishing 101

A practical guide for creating a template object, storing it in Firestore, and rendering it throughout the NextLaunch storefront.

> TL;DR: Draft your template data locally, seed it via the Add Template helper, let the APIs serve it from Firestore, and the UI will automatically pick it up through the global template store.

---

## 1. Understand the data contract

All templates implement the `Template` interface defined in `types/interfaces.ts`. Required highlights:

| Field | Purpose |
| --- | --- |
| `id` | Unique ID (`tpl_<random>`). Stored as Firestore document ID. |
| `title`, `description`, `category`, `tags` | Content shown in cards, detail pages, and SEO metadata. |
| `price`, `currency`, `isFree` | Power pricing badges and purchase logic. |
| `author` | Rendered across UI + stored with the purchase. |
| `techStack`, `filesIncluded`, `sections`, `features` | Populate cards and details page bullet lists. |
| `previewURL`, `thumbnailImage`, `thumbnailGif` | Used for live preview buttons and media displays. |
| `downloadURL` | **Sensitive.** Only stored in Firestore; API strips it on the public feed. |

Reference snippet:

```ts
const template: Template = {
  id: `tpl_${generateTemplateId()}`,
  title: "Sample Template",
  description: "Explain the value prop in 1-2 sentences.",
  category: "landing page",
  tags: ["nextjs", "saas", "modern"],
  price: 4999,
  currency: "INR",
  isFree: false,
  author: { id: "user_x", name: "Naseem", email: "mrnaseem745@gmail.com", image: "/author/author_img.jpg" },
  techStack: ["Next.js", "Tailwind", "TypeScript"],
  previewURL: "https://my-template.vercel.app",
  downloadURL: " https://drive.google.com/...", // added at seed-time only
  thumbnailImage: "/mock_images/themes.png",
  thumbnailGif: "/mock_images/animation-mock.png",
  filesIncluded: ["app", "components", "config"],
  license: "permanent",
  sections: ["Hero", "Features"],
  features: ["Responsive", "SEO-opt"],
  salesCount: 0,
  status: "published",
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  isPurchased: false,
};
```

---

## 2. Draft locally in `db/templates.ts`

- Keep only **placeholder/dummy** data committed to the repo (current default). This avoids leaking download URLs when open-sourcing.
- When you want to seed a real template:
  1. Replace the placeholder object locally with your real template metadata + Drive download link.
  2. Save the file. **Do not commit these sensitive edits.**

---

## 3. Seed via the Add Template helper

File: `sections/add-template-section.tsx`

1. Visit `/add-template` (or wherever you mounted the component). It renders every template from `db/templates.ts`.
2. Paste the secure download URL into the input that appears for each template card.
3. Click **Add Template**. The page POSTs to `/api/templates/add`, which uses the Firebase Admin SDK to write into `templates/{id}`.
4. After a successful seed you can revert `db/templates.ts` back to the dummy data.

> Tip: the helper only lives in development/admin routes. Protect it behind Clerk or remove the route entirely in production deployments.

---

## 4. Firestore structure

```
Firestore
└── templates (collection)
    └── {templateId} (document)
└── users (collection)
    └── {userId}
        └── purchases (collection)
            └── {templateId}
```

- `templates` documents contain the **full** template object (including `downloadURL`).
- When a purchase is verified, `/api/purchases/verify` replicates the template snapshot into the user purchase doc, minus the download URL.
- The gated `/api/purchases/download-url` endpoint re-attaches the secret download link only for authenticated purchasers.

---

## 5. API lifecycle

| Endpoint | Role |
| --- | --- |
| `POST /api/templates/add` | Admin-only seeding endpoint. Writes the template doc exactly as provided. |
| `GET /api/templates/get` | Public feed. Fetches Firestore templates, blanks out `downloadURL`, and returns the list used across the site. |
| `GET /api/templates/check-updates` | Lightweight polling endpoint used by the store to decide whether cached templates are stale (compares `updatedAt`). |
| `GET /api/purchases/download-url` | Authenticated route. Verifies the Clerk JWT, ensures the user owns the template, then returns the real download link and updates their purchase record. |

Other purchase routes (`/api/payments/*`, `/api/purchases/get`) consume the same template shape but aren’t required just to render catalog data.

---

## 6. Client data flow

1. `store/templateStore.ts`
   - `fetchTemplates()` calls `check-updates` to decide whether to hit `/api/templates/get`.
   - Stores results in Zustand state, caches them in `localStorage`, and exposes helpers for filtering, purchases, and download retrieval.
2. Pages & sections subscribe to that store:
   - `app/(pages)/templates/page.tsx` renders the full catalog grid using `TemplateCard` components.
   - `sections/templates-showcase-section.tsx` showcases the first few templates on the home page.
   - `app/(pages)/templates/[template]/page.tsx` pulls a single template (matched by slug via `getCurrentTemplate`) for the detail view.
3. Components such as `TemplateCard`, `SingleTemplateSection`, `TemplateDetails`, and `PurchaseButton` read properties off the template object (price, features, preview, etc.) and stay in sync automatically once the store updates.

Once the template exists in Firestore, every subscriber to `useTemplateStore()` will show it without additional wiring.

---

## 7. Purchase + download flow (how download URLs stay safe)

1. A user clicks **Buy Template** on `TemplateCard` or `SingleTemplateSection`. `PurchaseButton` opens Razorpay.
2. After payment, `/api/payments/verify` stores a purchase document referencing the template by ID.
3. When the buyer clicks **Get Download Link**, the button calls `fetchDownloadURL(userId, templateId, token)` from the store.
4. The store hits `/api/purchases/download-url`, which:
   - Validates the Clerk token.
   - Confirms the purchase in `users/{userId}/purchases/{templateId}`.
   - Fetches the template doc, returns the real `downloadURL`, and writes it back into the purchase snapshot.
5. The frontend redirects the user to the link. Subsequent clicks reuse the cached value.

This flow ensures you never expose download URLs through the public templates API.

---

## 8. Step-by-step checklist

1. **Draft** your template data locally inside `db/templates.ts` (remember: don’t commit secrets).
2. **Seed** via the Add Template page → posts to `/api/templates/add` → writes to Firestore.
3. **Verify** the template exists in Firebase console and includes the download URL.
4. **Refresh** the site (or call `useTemplateStore.getState().fetchTemplates()`) to pull the new template via `/api/templates/get`.
5. **Preview** it on:
   - `/templates` grid
   - Home showcase section
   - `/templates/<slug>` detail page
6. **Test purchasing** (optional) to ensure the download endpoint wires up correctly.
7. **Revert** `db/templates.ts` back to the dummy entry before pushing to GitHub.

Follow the sequence above and every new template will move from local draft → Firestore → storefront UI without touching any additional code.
