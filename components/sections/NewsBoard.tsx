"use client";

import {useState} from "react";
import Image from "next/image";
import {ArrowRight,ArrowLeft,Play,Search,ChevronDown,Check,Share2} from "lucide-react";
import type {NewsArticle} from "@/src/types/news";
import type {Locale} from "@/lib/locales";
import s from "./News.module.css";

const words={
 "pt-br":{latest:"Últimas",all:"Todas as",news:"Notícias",view:"Ver todas as notícias",more:"Mais notícias",authors:"Todos os autores",games:"Todos os jogos",categories:"Categorias",search:"Buscar notícias",clear:"Limpar filtros",read:"Ler matéria",loading:"Carregando",error:"Não foi possível carregar as notícias.",empty:"Ainda não há notícias publicadas.",none:"Nenhuma notícia encontrada.",retry:"Tentar de novo",published:"Publicado por",share:"Compartilhar",copied:"Link copiado",back:"Todas as notícias",missing:"Matéria não encontrada",results:"Resultados"},
 "en-us":{latest:"Latest",all:"All",news:"News",view:"View all news",more:"More news",authors:"All authors",games:"All games",categories:"Categories",search:"Search news",clear:"Clear filters",read:"Read story",loading:"Loading",error:"News unavailable.",empty:"No stories have been published yet.",none:"No results found.",retry:"Try again",published:"Published by",share:"Share",copied:"Link copied",back:"All news",missing:"Article not found",results:"Results"},
 "es-es":{latest:"Últimas",all:"Todas las",news:"Noticias",view:"Ver todas las noticias",more:"Más noticias",authors:"Todos los autores",games:"Todos los juegos",categories:"Categorías",search:"Buscar noticias",clear:"Borrar filtros",read:"Leer artículo",loading:"Cargando",error:"Noticias no disponibles.",empty:"Todavía no hay noticias publicadas.",none:"No hay resultados.",retry:"Reintentar",published:"Publicado por",share:"Compartir",copied:"Enlace copiado",back:"Todas las noticias",missing:"Artículo no encontrado",results:"Resultados"}
};
const fold=(v:string)=>v.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
const fields=["author","game","category"] as const;
export function filterNews(rows:NewsArticle[],values:string[]){
 const q=fold(values[0]);
 return rows.filter(row=>fields.every((key,i)=>!values[i+1]||row[key]===values[i+1]) &&
   (!q || fold([row.title,row.author,row.game,row.description,row.category,row.tag].join(" ")).includes(q)));
}
export function highlights(rows:NewsArticle[]){
 const lead=rows.find(x=>x.featured)||rows[0];
 return lead?[lead,...rows.filter(x=>x.id!==lead.id).slice(0,2)]:[];
}
function stamp(post:NewsArticle,locale:Locale){
 return new Intl.DateTimeFormat(locale,{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"}).format(new Date(post.publishedAt));
}
function duration(total:number){
 return Math.floor(total/60)+":"+String(Math.floor(total%60)).padStart(2,"0");
}
function Cover({post,large=false,article=false}:{post:NewsArticle;large?:boolean;article?:boolean}){
 const [failed,setFailed]=useState(false);
 const [videoError,setVideoError]=useState(false);
 const src=post.imageUrl;
 const valid=src && (/^https?:\/\//i.test(src)||/^\/(?!\/)/.test(src));
 return <div className={article?s.media:s.photo}>
   {article && post.videoUrl && !videoError?
     <video controls playsInline preload="metadata" src={post.videoUrl} poster={valid?src:undefined} onError={()=>setVideoError(true)}/>:
     <Image src={!failed && valid?src:"/studio/banner.png"} alt={article?post.title:""} fill
       unoptimized={!!valid&&!failed} sizes={large?"(max-width:800px) 92vw, 64vw":"(max-width:640px) 95vw, 35vw"}
       onError={()=>setFailed(true)} referrerPolicy="no-referrer"/>}
   {!article && <><span className={s.tag}>{post.tag||post.category}</span>
     {post.videoUrl && <span className={s.duration}><Play size={15} fill="currentColor"/>{post.videoDurationSeconds?duration(post.videoDurationSeconds):null}</span>}
     <span className={s.circle}><ArrowRight/></span></>}
 </div>;
}
function Card({post,locale,large=false,archive=false}:{post:NewsArticle;locale:Locale;large?:boolean;archive?:boolean}){
 return <a className={s.card} href={"/"+locale+"/news/"+encodeURIComponent(post.slug)}>
   <Cover post={post} large={large}/>
   <div className={s.body}>
     <div className={s.meta}><b>{post.author}</b><time dateTime={post.publishedAt}>{stamp(post,locale)}</time></div>
     <h3>{post.title}</h3>
     {(large||archive)&&post.description && <p>{post.description}</p>}
     {archive && <span className={s.read}>{words[locale].read}<ArrowRight size={18}/></span>}
   </div>
 </a>;
}
export function NewsBoard({rows,locale,initial}:{rows:NewsArticle[]|null;locale:Locale;initial?:string[]}){
 const t=words[locale],archive=!!initial;
 const [values,setValues]=useState(initial||["","","",""]);
 const [count,setCount]=useState(12);
 const base="/"+locale+"/news";
 const data=rows||[];
 const chosen=archive?filterNews(data,values):highlights(data);
 function apply(next:string[]){
   setValues(next);setCount(12);
   const url=new URL(location.href);
   ["q",...fields].forEach((k,i)=>next[i]?url.searchParams.set(k,next[i]):url.searchParams.delete(k));
   history.replaceState(null,"",url);
 }
 const Heading=archive?"h1":"h2";
 return <section className={s.paper}>
   <div className={s.wrap}>
     <Heading className={s.title}>
       <span>{archive?t.all:t.latest}</span>{" "}
       <strong>{t.news}{locale==="en-us"&&archive?" of":""}</strong>{" "}
       <span>{locale==="en-us"&&!archive?"Of ":""}Duckzr Studios</span>
     </Heading>
     {archive && !!data.length && <div className={s.tools}>
       <label><Search size={20}/><input type="search" placeholder={t.search} aria-label={t.search} value={values[0]} onChange={e=>apply([e.target.value,...values.slice(1)])}/></label>
       {fields.map((key,i)=>{
         const label=[t.authors,t.games,t.categories][i];
         const options=Array.from(new Set([...data.map(x=>x[key]),values[i+1]].filter(Boolean))).sort((a,b)=>a.localeCompare(b,locale));
         return <label key={key}><select value={values[i+1]} aria-label={label} onChange={e=>apply(values.map((v,n)=>n===i+1?e.target.value:v))}>
           <option value="">{label}</option>{options.map(v=><option key={v}>{v}</option>)}
         </select><ChevronDown size={18}/></label>;
       })}
       <div className={s.total}><span role="status">{t.results} · {chosen.length}</span><button onClick={()=>apply(["","","",""])}>{t.clear}</button></div>
     </div>}
     {!chosen.length?<div className={s.empty}><p>{rows===null?t.error:rows.length?t.none:t.empty}</p>
       {rows===null&&<button className={s.action} onClick={()=>location.reload()}>{t.retry}<ArrowRight/></button>}</div>:
       archive?<div className={s.grid}>{chosen.slice(0,count).map(post=><Card key={post.id} post={post} locale={locale} archive/>)}</div>:
       <div className={s.feature} data-single={chosen.length===1}>
         <Card post={chosen[0]} locale={locale} large/>
         {chosen.length>1&&<div className={s.side}>{chosen.slice(1).map(post=><Card key={post.id} post={post} locale={locale}/>)}</div>}
       </div>}
     {!archive&&<a href={base} className={s.action}>{t.view}<ArrowRight/></a>}
     {archive&&count<chosen.length&&<button className={s.action} onClick={()=>setCount(n=>n+12)}>{t.more}<ArrowRight/></button>}
   </div>
 </section>;
}
export function Story({post,locale}:{post?:NewsArticle;locale:Locale}){
 const t=words[locale],base="/"+locale+"/news";
 const [copied,setCopied]=useState(false);
 async function share(){
   try{
     if(navigator.share){await navigator.share({title:post?.title,url:location.href});return;}
     await navigator.clipboard.writeText(location.href);
     setCopied(true);setTimeout(()=>setCopied(false),2400);
   }catch(error){if((error as Error).name!=="AbortError")window.prompt(t.share,location.href);}
 }
 return <article className={s.story}><div className={s.wrap}>
   <a className={s.back} href={base}><ArrowLeft/>{t.back}</a>
   {!post?<div className={s.empty}><p>{t.error}</p><button className={s.action} onClick={()=>location.reload()}>{t.retry}</button></div>:<>
     <div className={s.meta}><b>{post.category}</b>{post.game}</div>
     <h1>{post.title}</h1><p className={s.deck}>{post.description}</p>
     <div className={s.byline}><div className={s.meta}><b>{post.author}</b><time dateTime={post.publishedAt}>{stamp(post,locale)}</time></div>
       <button onClick={share}>{copied?<Check/>:<Share2/>}{copied?t.copied:t.share}</button></div>
     {(post.imageUrl||post.videoUrl)&&<Cover post={post} article large/>}
     <div className={s.text}>
       {post.contentPreview&&<p>{post.contentPreview}</p>}
       {post.content}
       <div className={s.signature}>{t.published} {post.source||post.author}</div>
       <a className={s.action} href={base}>{t.more}<ArrowRight/></a>
     </div>
   </>}
 </div></article>;
}
