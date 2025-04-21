'use client'
import { Template } from "@/types/interfaces";
import { Button } from "@/components/ui/button";
import { Templates } from "@/db/templates";

// templates to add in db
const templates: Template[] = Templates;

export default function AddTemplate() {

    // function to add templates in db
    const AddTemplate = async (template: Template) => {
        await fetch("/api/templates/add/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                ...template
            }),
        })
    }

    return (
        <div className="min-w-full min-h-screen flex items-center justify-center">
            {
                templates.map((template, i) => (
                    <Button key={template.id} size="lg" variant="outline" onClick={() => AddTemplate(template)}>Add Template {i + 1}</Button>
                ))
            }
        </div>
    )
}
