const getSupabaseConfig = () => {
  const url = (
    process.env.SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    ""
  ).replace(/\/+$/, "");
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    "";
  return { url, key };
};

export function isSupabaseConfigured(): boolean {
  const { url, key } = getSupabaseConfig();
  return Boolean(url && key);
}

export async function supabaseRequest<T = unknown>(
  path: string,
  options: {
    method?: "GET" | "POST" | "PATCH" | "DELETE";
    body?: unknown;
    prefer?: string;
  } = {}
): Promise<T> {
  const { url, key } = getSupabaseConfig();
  if (!url || !key) {
    throw new Error("Supabase is not configured");
  }

  const headers: Record<string, string> = {
    apikey: key,
    "Content-Type": "application/json",
  };

  // Legacy JWT keys (eyJ...) require Authorization: Bearer; new sb_secret_ keys use apikey only
  if (!key.startsWith("sb_")) {
    headers["Authorization"] = `Bearer ${key}`;
  }

  if (options.prefer) {
    headers["Prefer"] = options.prefer;
  }

  const res = await fetch(`${url}/rest/v1/${path}`, {
    method: options.method || "GET",
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    cache: "no-store",
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Supabase error (${res.status}): ${errText}`);
  }

  const text = await res.text();
  if (!text) return null as T;
  return JSON.parse(text) as T;
}
