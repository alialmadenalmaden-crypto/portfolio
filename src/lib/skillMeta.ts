export interface ParsedSkillMeta {
  ar: string;
  en: string;
  icon: string;
}

export function encodeSkillMeta(meta: {
  nameAr: string;
  nameEn: string;
  icon?: string;
}): string {
  const ar = meta.nameAr.trim();
  const en = meta.nameEn.trim();
  const icon = (meta.icon || "").trim();

  if (!icon && (!ar || ar === en)) {
    return en || ar;
  }

  return JSON.stringify({
    ar: ar || en,
    en: en || ar,
    icon,
  });
}

export function parseSkillMeta(rawName?: string | null): ParsedSkillMeta {
  if (!rawName) return { ar: "", en: "", icon: "" };
  const trimmed = rawName.trim();
  if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
    try {
      const parsed = JSON.parse(trimmed);
      if (parsed && typeof parsed === "object") {
        const ar = String(parsed.ar || parsed.en || "").trim();
        const en = String(parsed.en || parsed.ar || "").trim();
        const icon = String(parsed.icon || "").trim();
        return { ar, en, icon };
      }
    } catch {
      // Fall through to plain string
    }
  }
  return { ar: trimmed, en: trimmed, icon: "" };
}

export function getSkillDisplayName(
  rawName: string | undefined | null,
  lang: "ar" | "en"
): string {
  const meta = parseSkillMeta(rawName);
  return lang === "ar" ? meta.ar || meta.en : meta.en || meta.ar;
}
