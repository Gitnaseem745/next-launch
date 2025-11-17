'use client'
import { useState, type ChangeEvent } from "react";
import { Template } from "@/types/interfaces";
import { Button } from "@/components/ui/button";
import { Templates } from "@/db/templates";

// templates to add in db
const templates: Template[] = Templates;

export default function AddTemplate() {

    const [downloadLinks, setDownloadLinks] = useState<Record<string, string>>({});

    // function to add templates in db
    const AddTemplate = async (template: Template) => {
        const downloadURL = downloadLinks[template.id]?.trim();

        if (!downloadURL) {
            alert("Provide a download URL before seeding this template.");
            return;
        }

        await fetch("/api/templates/add/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                ...template,
                downloadURL
            }),
        })
    }

    return (
        <div className="min-w-full min-h-screen flex flex-col gap-6 items-center justify-center px-6">
            {templates.map((template, i) => (
                <div key={template.id} className="w-full max-w-xl border rounded-lg p-4 space-y-3">
                    <div>
                        <p className="text-sm text-muted-foreground">Template {i + 1}</p>
                        <h2 className="text-lg font-semibold">{template.title}</h2>
                    </div>
                    <input
                        type="url"
                        placeholder="https://... download link"
                        className="w-full rounded-md border px-3 py-2 text-sm"
                        value={downloadLinks[template.id] || ""}
                        onChange={(event: ChangeEvent<HTMLInputElement>) =>
                            setDownloadLinks((prev) => ({
                                ...prev,
                                [template.id]: event.target.value,
                            }))
                        }
                    />
                    <Button size="lg" className="w-full" onClick={() => AddTemplate(template)}>
                        Add Template
                    </Button>
                </div>
            ))}
        </div>
    )
}
