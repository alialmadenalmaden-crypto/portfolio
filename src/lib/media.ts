import type { ProfileData } from "@/lib/types";

export interface CustomSocialItem {
  id: string;
  platform: string;
  label: string;
  url: string;
  iconUrl?: string;
}

export interface ResolvedSocialLink {
  id: string;
  platform: string;
  label: string;
  url: string;
  iconUrl?: string;
}

export function resolveAvatarUrl(avatarUrl?: string | null): string {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const fallback = `${basePath}/images/S22225.jpg`;

  if (
    !avatarUrl ||
    !avatarUrl.trim() ||
    avatarUrl === "/developer-portrait.svg" ||
    avatarUrl.includes("hero-portrait.png") ||
    avatarUrl === "/images/ali-logo.jpg"
  ) {
    return fallback;
  }

  const trimmed = avatarUrl.trim();
  // Replace legacy low-res 480px admin-compressed base64 avatars with the sharp original studio portrait
  if (trimmed.startsWith("data:image/jpeg;base64,") && trimmed.length < 45000) {
    return fallback;
  }

  if (
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("data:")
  ) {
    return trimmed;
  }

  if (trimmed.startsWith("/")) {
    return `${basePath}${trimmed}`;
  }

  return trimmed;
}

export function parseCustomSocials(raw?: string | null): CustomSocialItem[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter(
        (item) => item && typeof item.url === "string" && item.url.trim().length > 0
      );
    }
  } catch {
    return [];
  }
  return [];
}

const LEGACY_DUMMY_SOCIAL_URLS = new Set([
  "https://github.com",
  "https://linkedin.com",
  "https://wa.me/966501234567",
  "https://t.me/alimansour_dev",
  "https://instagram.com",
  "https://facebook.com",
]);

export function isLegacyDummySocialUrl(url?: string | null): boolean {
  if (!url) return false;
  const normalized = url.trim().toLowerCase().replace(/\/+$/, "");
  return LEGACY_DUMMY_SOCIAL_URLS.has(normalized);
}

export function normalizeSocialUrl(platform: string, rawUrl?: string | null): string {
  const val = (rawUrl || "").trim();
  if (!val) return "";

  const lower = val.toLowerCase();
  if (
    lower.startsWith("http://") ||
    lower.startsWith("https://") ||
    lower.startsWith("mailto:") ||
    lower.startsWith("tel:")
  ) {
    return val;
  }

  if (val.includes("@") && !val.startsWith("@") && val.includes(".")) {
    return `mailto:${val}`;
  }

  if (val.includes(".") && !val.startsWith("@") && !val.includes(" ")) {
    return `https://${val}`;
  }

  const handle = val.replace(/^@+/, "");
  const key = platform.toLowerCase();
  switch (key) {
    case "instagram":
      return `https://instagram.com/${handle}`;
    case "x":
    case "twitter":
      return `https://x.com/${handle}`;
    case "telegram":
      return `https://t.me/${handle}`;
    case "whatsapp": {
      const digits = handle.replace(/[^\d]/g, "");
      return digits ? `https://wa.me/${digits}` : `https://wa.me/${handle}`;
    }
    case "tiktok":
      return `https://www.tiktok.com/@${handle}`;
    case "snapchat":
      return `https://www.snapchat.com/add/${handle}`;
    case "youtube":
      return `https://www.youtube.com/@${handle}`;
    case "github":
      return `https://github.com/${handle}`;
    case "linkedin":
      return `https://www.linkedin.com/in/${handle}`;
    case "facebook":
      return `https://www.facebook.com/${handle}`;
    case "email":
      return `mailto:${val}`;
    default:
      return `https://${val}`;
  }
}

export function getAllSocialLinks(profile?: ProfileData | null): ResolvedSocialLink[] {
  if (!profile) {
    return [];
  }

  const standard: Array<{ id: string; platform: string; label: string; url?: string }> = [
    { id: "github", platform: "github", label: "GitHub", url: profile.github_url },
    { id: "linkedin", platform: "linkedin", label: "LinkedIn", url: profile.linkedin_url },
    { id: "whatsapp", platform: "whatsapp", label: "WhatsApp", url: profile.whatsapp_url },
    { id: "telegram", platform: "telegram", label: "Telegram", url: profile.telegram_url },
    { id: "instagram", platform: "instagram", label: "Instagram", url: profile.instagram_url },
    { id: "facebook", platform: "facebook", label: "Facebook", url: profile.facebook_url },
  ];

  const list: ResolvedSocialLink[] = [];
  for (const item of standard) {
    if (item.url && item.url.trim().length > 0 && !isLegacyDummySocialUrl(item.url)) {
      list.push({
        id: item.id,
        platform: item.platform,
        label: item.label,
        url: normalizeSocialUrl(item.platform, item.url),
      });
    }
  }

  const customs = parseCustomSocials(profile.custom_socials);
  for (const c of customs) {
    if (!isLegacyDummySocialUrl(c.url)) {
      list.push({
        id: c.id || `${c.platform}-${c.url}`,
        platform: c.platform || "website",
        label: c.label || c.platform || "Link",
        url: normalizeSocialUrl(c.platform || "website", c.url),
        iconUrl: typeof c.iconUrl === "string" && c.iconUrl.trim() ? c.iconUrl.trim() : undefined,
      });
    }
  }

  return list;
}
