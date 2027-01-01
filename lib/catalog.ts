import {fallback,validNavigation} from "./navigation";

export async function getCatalog(){
  try {
    const url = new URL("/api/website/navigation",process.env.DUCKZR_API_ORIGIN || "https://duckzr-studios-api-production.up.railway.app");
    const response = await fetch(url,{next:{revalidate:300},redirect:"error",signal:AbortSignal.timeout(1800)});
    if(response.ok){
      const menu:unknown = await response.json();
      if(validNavigation(menu) && menu.games.length) return menu.games;
    }
  } catch { /* Local destinations remain usable while the API is unavailable. */ }
  return fallback.games;
}
