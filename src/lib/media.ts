import type { ProfileData } from "@/lib/db";

export interface CustomSocialItem {
  id: string;
  platform: string;
  label: string;
  url: string;
}

export interface ResolvedSocialLink {
  id: string;
  platform: string;
  label: string;
  url: string;
}

export function resolveAvatarUrl(avatarUrl?: string | null): string {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const fallback = `${basePath}/images/ali-logo.jpg`;

  if (
    !avatarUrl ||
    !avatarUrl.trim() ||
    avatarUrl === "/developer-portrait.svg" ||
    avatarUrl.includes("hero-portrait.png")
  ) {
    return fallback;
  }

  const trimmed = avatarUrl.trim();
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

export function getAllSocialLinks(profile?: ProfileData | null): ResolvedSocialLink[] {
  if (!profile) {
    return [
      { id: "github", platform: "github", label: "GitHub", url: "https://github.com" },
      { id: "linkedin", platform: "linkedin", label: "LinkedIn", url: "https://linkedin.com" },
      { id: "whatsapp", platform: "whatsapp", label: "WhatsApp", url: "https://wa.me" },
      { id: "telegram", platform: "telegram", label: "Telegram", url: "https://t.me" },
    ];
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
    if (item.url && item.url.trim().length > 0) {
      list.push({
        id: item.id,
        platform: item.platform,
        label: item.label,
        url: item.url.trim(),
      });
    }
  }

  const customs = parseCustomSocials(profile.custom_socials);
  for (const c of customs) {
    list.push({
      id: c.id || `${c.platform}-${c.url}`,
      platform: c.platform || "website",
      label: c.label || c.platform || "Link",
      url: c.url.trim(),
    });
  }

  return list;
}
