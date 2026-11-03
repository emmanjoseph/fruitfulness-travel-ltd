// lib/images.ts
const endpoint = process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT ?? process.env.APPWRITE_ENDPOINT;
const project = process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID ?? process.env.APPWRITE_PROJECT_ID;
const bucket = process.env.NEXT_PUBLIC_APPWRITE_BUCKET_ID ?? process.env.APPWRITE_BUCKET_ID;

const FALLBACK = "/placeholder.jpg"; // put any image at public/placeholder.jpg

export function imageUrl(value?: string | null, width = 1200) {
    if (!value) return FALLBACK;
    if (value.startsWith("http")) return value; // external URL, use as is

    // otherwise it's an Appwrite file ID in your storage bucket
    return `${endpoint}/storage/buckets/${bucket}/files/${value}/preview?project=${project}&width=${width}&quality=80`;
}