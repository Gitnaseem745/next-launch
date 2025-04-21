import { type ClassValue, clsx } from "clsx"
import { Purchase, Template } from "@/types/interfaces";
import { twMerge } from "tailwind-merge"
import { v4 as uuidv4 } from "uuid";
import { siteConfig } from "@/config/siteConfig";

/**
 * Merges Tailwind CSS classes and resolves conflicts
 * @param inputs - Array of class values to merge
 * @returns Merged and de-duplicated class string
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Capitalizes the first letter of each word in a string
 * Example: "hello world" -> "Hello World"
 * @param str - String to capitalize
 * @returns Capitalized string
 */
export const capitalize = (str: string) => {
    const len: number = str.length;
    let capitalized: string = "";
    for(let i = 0; i<len; i++){
        if(i === 0) {
            capitalized += str.charAt(i).toUpperCase();
            continue;
        }
        if(str.charAt(i-1) === ' '){
            capitalized += str.charAt(i).toUpperCase();
            continue;
        }
        capitalized += str.charAt(i);
    }
    return capitalized;
}

/**
 * Capitalizes a single word (all letters)
 * Example: "hello" -> "HELLO"
 * @param str - String to convert to uppercase
 * @returns Uppercase string
 */
export const capitalCase = (str: string) => {
    return str.charAt(0).toUpperCase() + str.slice(1).toUpperCase()
}

/**
 * Formats a date into a readable string (e.g., "9 March, 2025")
 * @param date - Date object to format
 * @returns Formatted date string
 */
export function formatDate(date: Date): string {
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }).format(date);
}

/**
 * Generates a unique 16-character template ID
 * Removes hyphens from UUID and truncates to 16 characters
 * @returns Unique template identifier
 */
export function generateTemplateId(): string {
  return uuidv4().replace(/-/g, "").substring(0, 16);
}

/**
 * Opens a URL in a new tab/window
 * @param url - URL to open
 */
export const handleWindowOpen = (url: string) => {
    window.open(url, '_blank');
}

/**
 * Converts spaces to hyphens and makes string lowercase
 * Example: "Hello World" -> "hello-world"
 * @param str - String to convert
 * @returns Hyphenated lowercase string
 */
export const replaceSpaceWithHyphen = (str: string) => {
    return str.replace(/[' ']/g, '-').toLowerCase()
}

/**
 * Checks if a template has been purchased by checking purchases array
 * @param purchases - Array of user's purchases
 * @param templateId - ID of template to check
 * @returns Boolean indicating if template is purchased
 */
export const isPurchased = (purchases: Purchase[], templateId: string) => {
    return purchases.some(purchase => purchase.template.id === templateId);
}

/**
 * Filters templates array to return only purchased templates
 * @param purchases - Array of user's purchases
 * @param templates - Array of all templates
 * @returns Array of purchased templates
 */
export const getPurchasedTemplates = (purchases: Purchase[], templates: Template[]) => {
    return templates.filter(template => isPurchased(purchases, template.id));
}

/**
 * Finds a specific purchase by template ID
 * @param purchases - Array of user's purchases
 * @param templateId - ID of template to find
 * @returns Purchase object if found, undefined otherwise
 */
export const getPurchasedTemplate = (purchases: Purchase[], templateId: string) => {
    return purchases.find(purchase => purchase.template.id === templateId);
}

/**
 * Finds a template by its title, using normalized comparison
 * @param templates - Array of all templates
 * @param templateTitle - Title to search for
 * @returns Template object if found, undefined otherwise
 */
export const getCurrentTemplate = (templates: Template[], templateTitle: string): Template | undefined => {
    return templates.find(template => 
        normalizeTemplateName(template.title) === normalizeTemplateName(templateTitle)
    );
}

/**
 * Normalizes a template name for consistent comparison
 * Converts to lowercase, replaces special characters with spaces, and trims
 * Example: "My-Template_Name" -> "my template name"
 * @param name - Template name to normalize
 * @returns Normalized string
 */
export const normalizeTemplateName = (name: string): string => {
    return name
        .toLowerCase()
        .replace(/[-_\s]+/g, ' ')  // Replace hyphens, underscores, and multiple spaces with single space
        .trim();
}

/**
 * Creates a URL-friendly slug from a template name
 * Example: "My Template Name!" -> "my-template-name"
 * @param name - Template name to convert to slug
 * @returns URL-friendly slug string
 */
export const createTemplateSlug = (name: string): string => {
    return name
        .toLowerCase()
        .replace(/\s+/g, '-')      // Replace spaces with hyphens
        .replace(/[^a-z0-9-]/g, '') // Remove any characters that aren't letters, numbers, or hyphens
        .replace(/-+/g, '-')       // Replace multiple hyphens with single hyphen
        .trim();
}

/**
* Fetches templates from the API
* Example: This function is used in the sitemap generation script to fetch templates dynamically
* @returns Template[] - Array of template objects in json format
*/
export const fetchedTemplates = async () => {
    const baseUrl = process.env.NODE_ENV === "development"
        ? "http://localhost:3000"  // ✅ Use local URL in development
        : siteConfig.siteUrl;        // ✅ Use production URL in production
    const apiUrl = `${baseUrl}/api/templates/get`;
    const res = await fetch(apiUrl);
    if (!res.ok) {
        throw new Error("An error occurred while fetching the data.");
    }
    return res.json();
}
