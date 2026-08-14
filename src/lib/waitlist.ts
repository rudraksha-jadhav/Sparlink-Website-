import fs from "fs";
import path from "path";

export interface WaitlistEntry {
  email: string;
  createdAt: string;
  userAgent?: string;
  ip?: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const FILE_PATH = path.join(DATA_DIR, "waitlist.json");

// In-memory fallback
const memoryStore: WaitlistEntry[] = [];

function loadExistingEntries(): WaitlistEntry[] {
  try {
    if (fs.existsSync(FILE_PATH)) {
      const fileData = fs.readFileSync(FILE_PATH, "utf-8");
      return JSON.parse(fileData || "[]");
    }
  } catch (err) {
    console.warn("[Waitlist Storage] Error loading file:", err);
  }
  return memoryStore;
}

export async function addWaitlistEntry(
  entry: WaitlistEntry
): Promise<{ success: boolean; isDuplicate: boolean; formspreeSent: boolean }> {
  const normalizedEmail = entry.email.toLowerCase().trim();
  const existingEntries = loadExistingEntries();

  // Check if email already exists
  const exists = existingEntries.some(
    (item) => item.email.toLowerCase().trim() === normalizedEmail
  );

  // IF ALREADY JOINED: Do NOT save again and do NOT resend to Formspree!
  if (exists) {
    console.log(`[Waitlist] Duplicate email blocked: ${normalizedEmail}`);
    return { success: true, isDuplicate: true, formspreeSent: false };
  }

  let formspreeSent = false;

  // 1. Submit to Formspree ONLY for NEW signups
  const formspreeEndpoint =
    process.env.FORMSPREE_ENDPOINT ||
    (process.env.FORMSPREE_ID || process.env.NEXT_PUBLIC_FORMSPREE_ID
      ? `https://formspree.io/f/${process.env.FORMSPREE_ID || process.env.NEXT_PUBLIC_FORMSPREE_ID}`
      : "https://formspree.io/f/meajzzqa");

  if (formspreeEndpoint) {
    try {
      const formData = new URLSearchParams();
      formData.append("email", normalizedEmail);
      formData.append("_subject", "New SparLink Waitlist Signup");
      formData.append("submittedAt", entry.createdAt);
      if (entry.userAgent) formData.append("userAgent", entry.userAgent);

      const response = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Accept: "application/json",
        },
        body: formData.toString(),
      });

      if (response.ok) {
        formspreeSent = true;
        console.log(`[Formspree] Successfully sent ${normalizedEmail} to Formspree.`);
      } else {
        const errorText = await response.text();
        console.warn(`[Formspree] Returned status ${response.status}:`, errorText);
      }
    } catch (err) {
      console.error("[Formspree] Error forwarding to Formspree:", err);
    }
  }

  // 2. Save unique entry to local JSON storage
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }

    const newEntry: WaitlistEntry = {
      ...entry,
      email: normalizedEmail,
    };

    existingEntries.push(newEntry);
    memoryStore.push(newEntry);

    fs.writeFileSync(FILE_PATH, JSON.stringify(existingEntries, null, 2), "utf-8");
    return { success: true, isDuplicate: false, formspreeSent };
  } catch (error) {
    console.warn("[Waitlist Storage] Filesystem write error, fallback to memory store:", error);
    memoryStore.push(entry);
    return { success: true, isDuplicate: false, formspreeSent };
  }
}
