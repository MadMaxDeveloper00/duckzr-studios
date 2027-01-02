"use client";
import Image from "next/image";
import {useState} from "react";

type Kind="avatar"|"banner";
const defaults={avatar:"/icons/DSdefault.png",banner:"/studio/banner.png"};
export function resolveMedia(kind:Kind, value?:string|null) {
  const fallback=defaults[kind];
  if(!value)return fallback;
  try{
    const origin=new URL(process.env.NEXT_PUBLIC_DUCKZR_API_ORIGIN || "https://duckzr-studios-api-production.up.railway.app");
    const folder="/"+kind+"s/";
    const input=value.trim();
    if(input===fallback)return fallback;
    const url=new URL(input.replace(new RegExp("^/?"+kind+"s/"),""),origin.origin+folder);
    if(url.origin!==origin.origin || url.username || url.password || !url.pathname.startsWith(folder))return fallback;
    const name=decodeURIComponent(url.pathname.slice(folder.length));
    if(!/^[a-z0-9_. -]+\.(png|jpe?g|webp|gif|avif)$/i.test(name)||/^default(-banner)?\.png$/i.test(name))return fallback;
    return url.href;
  }catch{return fallback;}
}
export default function ProfileMedia({kind="avatar",value,alt="",className}:{kind?:Kind;value?:string|null;alt?:string;className?:string}){
  const [failed,setFailed]=useState("");
  const url=resolveMedia(kind,value);
  return <Image width={kind==="avatar"?160:1500} height={kind==="avatar"?160:500}
    src={failed===url?defaults[kind]:url} alt={alt} className={className}
    unoptimized={url.startsWith("http")} referrerPolicy="no-referrer" onError={()=>setFailed(url)}/>;
}
