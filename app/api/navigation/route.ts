import { validNavigation } from "@/lib/navigation";

export async function GET() {
  try {
    const origin = process.env.DUCKZR_API_ORIGIN || "https://duckzr-studios-api-production.up.railway.app";
    const response = await fetch(new URL("/api/website/navigation", origin), {
      next: {revalidate:300}, signal: AbortSignal.timeout(3500)
    });
    if (response.ok) {
      const data: unknown = await response.json();
      if (validNavigation(data)) return Response.json(data);
    }
  } catch { /* The browser already has the last bundled menu. */ }
  return Response.json({error:"navigation_unavailable"},{status:503});
}
