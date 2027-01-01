import {heroSlides} from "@/data/heroSlides";
import type {Locale} from "./locales";

const defaults = {
  "pt-br":["O futuro começa aqui.","Em Norilsk, até o silêncio assusta.","Cada curva conta."],
  "es-es":["El futuro empieza aquí.","En Norilsk, hasta el silencio da miedo.","Cada curva cuenta."],
  "en-us":["The future begins here.","In Norilsk, even silence is unsettling.","Every corner counts."]
};

export async function getHero(locale: Locale) {
  const local = heroSlides.map((slide,i)=>({...slide,title:defaults[locale][i]}));
  try {
    const origin = process.env.DUCKZR_API_ORIGIN || "https://duckzr-studios-api-production.up.railway.app";
    const url = new URL("/api/website/hero",origin);
    url.searchParams.set("locale",locale);
    const response = await fetch(url,{next:{revalidate:300},signal:AbortSignal.timeout(1800),redirect:"error"});
    if(!response.ok) return local;
    const data:unknown = await response.json();
    if(!Array.isArray(data) || !data.length || data.length>local.length) return local;
    const seen = new Set<number>();
    const slides = [];
    for(const row of data){
      const item = local.find(x=>x.id===row?.id);
      if(!item || seen.has(item.id) || typeof row.title!=="string" || !row.title.trim() || row.title.length>100) return local;
      seen.add(item.id);
      slides.push({...item,title:String(row.title).trim()});
    }
    return slides;
  } catch {return local;}
}
