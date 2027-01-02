import {cache} from "react";
import type {NewsArticle} from "@/src/types/news";
import {headers} from "next/headers";
import {isLocale} from "./locales";

export async function newsLocale(){
  const value=(await headers()).get("x-ds-locale")||"";
  return isLocale(value)?value:"en-us";
}
function isPost(value:unknown):value is NewsArticle {
  if(!value || typeof value!=="object")return false;
  const p=value as Partial<NewsArticle>;
  return typeof p.id==="number" && typeof p.slug==="string" && !!p.slug.trim() &&
    typeof p.title==="string" && !!p.title.trim() && typeof p.publishedAt==="string" &&
    Number.isFinite(Date.parse(p.publishedAt)) &&
    [p.description,p.author,p.category,p.game,p.tag,p.source,p.imageUrl,p.videoUrl,p.contentPreview,p.content].every(v=>v==null || typeof v==="string");
}
function normalize(post:NewsArticle):NewsArticle{
  return {...post,author:post.author?.trim()||"Duckzr Studios",game:post.game?.trim()||"Duckzr Studios",
    category:post.category?.trim()||"Studio",tag:post.tag?.trim()||"",description:post.description||""};
}
async function request(suffix:string){
  const origin=process.env.DUCKZR_API_ORIGIN || "https://duckzr-studios-api-production.up.railway.app";
  return fetch(new URL("/api/news"+suffix,origin),{headers:{Accept:"application/json"},cache:"no-store",redirect:"error",signal:AbortSignal.timeout(6000)});
}
export async function readNews():Promise<NewsArticle[]|null>{
  try{
    const response=await request("");
    if(!response.ok)return null;
    const data:unknown=await response.json();
    if(!Array.isArray(data))return null;
    const rows=data.filter(isPost).map(normalize);
    if(data.length && !rows.length)return null;
    return rows.sort((a,b)=>Date.parse(b.publishedAt)-Date.parse(a.publishedAt));
  }catch{return null;}
}
export const readArticle=cache(async(slug:string):Promise<NewsArticle|null|undefined>=>{
  if(!slug || slug==="." || slug===".." || /[\\/]/.test(slug))return null;
  try{
    const response=await request("/"+encodeURIComponent(slug));
    if(response.status===404)return null;
    if(!response.ok)return undefined;
    const data:unknown=await response.json();
    return isPost(data)?normalize(data):undefined;
  }catch{return undefined;}
});
