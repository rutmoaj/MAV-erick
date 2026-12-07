import type {Album} from "./types.ts";

export function randomInclusive(min:number, max:number):number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}


/**
 * Sanitizes filenames to be safe for download
 * @param input string to be sanitized
 */
export function sanitizeFileName(input: string): string {
    const MAX_LENGTH = 200;
    const FALLBACK = "download";

    let name = input
        .normalize("NFC")
        // control characters (0x00-0x1F, 0x7F-0x9F)
        .replace(/[\u0000-\u001F\u007F-\u009F]/g, "")
        // characters illegal on Windows, plus path separators
        .replace(/[<>:"/\\|?*]/g, "_")
        // zero-width and bidi override characters (can disguise extensions)
        .replace(/[\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g, "")
        // collapse whitespace
        .replace(/\s+/g, " ")
        .trim()
        // Windows strips trailing dots and spaces; leading dots make hidden files
        .replace(/^\.+/, "")
        .replace(/[. ]+$/, "");

    // Windows reserved device names (CON, PRN, AUX, NUL, COM1-9, LPT1-9), with or without extension
    if (/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\..*)?$/i.test(name)) {
        name = `_${name}`;
    }

    if (name.length > MAX_LENGTH) {
        name = name.slice(0, MAX_LENGTH).replace(/[. ]+$/, "");
    }

    return name || FALLBACK;
}

const MIME_TO_EXT: Record<string, string> = {
    "audio/mpeg": "mp3",
    "audio/mp3": "mp3",
    "audio/flac": "flac",
    "audio/x-flac": "flac",
    "audio/ogg": "ogg",
    "application/ogg": "ogg",
    "audio/opus": "opus",
    "audio/wav": "wav",
    "audio/x-wav": "wav",
    "audio/aac": "aac",
    "audio/mp4": "m4a",
    "audio/x-m4a": "m4a",
    "audio/webm": "webm",
};

export function extensionFromMime(mime: string | null): string {
    if (!mime) return "";
    const base = mime.split(";")[0].trim().toLowerCase();
    return MIME_TO_EXT[base] ?? "";
}

export const FAKE_ALBUM:Album = {
    artist: "", coverThumbnailUrl: "bad", coverUrl: "bad", genre: "", id: 0, title: "", tracks: [], year: ""

}