"use client";
import {useState,useContext,useEffect} from "react";
import type {CSSProperties} from "react";
import Image from "next/image";
import {ArrowUpRight,Globe,Headphones,MessageCircle,Monitor,Smartphone,Plus} from "lucide-react";
import {LocaleContext} from "@/components/layout/StudioNav";
import {artwork} from "@/data/gameArt";
import s from "./Shelf.module.css";

const copy={
 "pt-br":["Nossos jogos","Conheça os mundos que estamos criando na Duckzr Studios.","Site oficial","Suporte","Comunidade","Detalhes","Em breve","FPS tático • 5v5","Terror • Um jogador","Corrida","Jogue em equipe e combine habilidades para conquistar cada rodada.","Explore uma cidade abandonada sob a neve de Norilsk.","Encontre a trajetória ideal a cada curva."],
 "en-us":["Our games","Discover the worlds we’re building at Duckzr Studios.","Official website","Support","Community","Details","Coming soon","Tactical FPS • 5v5","Single-player horror","Racing","Coordinate abilities with your team to take each round.","Explore the snowbound streets of an abandoned Norilsk.","Find the ideal racing line through every corner."],
 "es-es":["Nuestros juegos","Descubre los mundos que creamos en Duckzr Studios.","Sitio oficial","Soporte","Comunidad","Detalles","Próximamente","FPS táctico • 5v5","Terror individual","Carreras","Combina habilidades con tu equipo para ganar cada ronda.","Explora las calles nevadas de una Norilsk abandonada.","Busca la trazada ideal en cada curva."]
};
const entries=[...artwork,{name:"Duckzr Mobile",slug:"mobile",cover:null,logo:null}];
export default function GameShelf({catalog,videos}:{catalog:{name:string;href:string}[];videos:(string|null)[]}){
 const locale=useContext(LocaleContext), t=copy[locale];
 const [selected,select]=useState(-1);
 const [hover,preview]=useState(-1);
 const [details,show]=useState(-1);
 useEffect(()=>{
   function follow(){const i=entries.findIndex(g=>"#"+g.slug===location.hash);select(i);show(i);}
   follow();window.addEventListener("hashchange",follow);
   return ()=>window.removeEventListener("hashchange",follow);
 },[]);
 const current=hover>=0?hover:selected;
 return <div className={s.page}>
  <h1>{t[0]}</h1><p>{t[1]}</p>
  <div className={s.shelf}>{entries.map((game,i)=>{
    const active=current===i;
    const href=catalog.find(row=>row.name.toLowerCase()===game.name.toLowerCase())?.href;
    const external=href?.startsWith("https:")?href:null;
    const info=t[10+i]||t[6];
    return <article key={game.slug} id={game.slug} data-open={active}
      style={{"--glow":["#fc243a","#3086f3","#29cf91","#ff9231"][i]} as CSSProperties}
      onPointerEnter={e=>{if(e.pointerType==="mouse")preview(i);}}
      onPointerLeave={()=>preview(-1)}
      onKeyDown={e=>{if(e.key==="Escape"){preview(-1);select(-1);show(-1);}}}>
      <div className={s.poster}>
        {game.cover?<Image className={s.cover} src={game.cover} alt="" fill sizes="(min-width:1150px) 23vw,(min-width:650px) 46vw,90vw"/>:<Image className={s.cover} src="/studio/banner.png" alt="" fill sizes="450px"/>}
        {active && videos[i] && <video autoPlay muted playsInline loop src={videos[i]??undefined} onError={e=>e.currentTarget.hidden=true}/>}
        <button className={s.switcher} aria-expanded={active} aria-label={game.name} onClick={()=>{preview(-1);select(selected===i?-1:i);show(-1);}}>
          {i===3?<Smartphone/>:<Monitor/>}<Plus/>
          <span className={s.logo}>{game.logo?<Image src={game.logo} alt={game.name} unoptimized/>:<strong>DUCKZR<br/>MOBILE</strong>}</span>
        </button>
        {active && <div className={s.actions}>
          {external?<a href={external}><Globe/>{t[2]}<ArrowUpRight/></a>:
            <button onClick={()=>{select(i);show(details===i?-1:i);}} aria-expanded={details===i}><Globe/>{t[5]}<Plus/></button>}
          <a href={"mailto:support@duckzrstudios.com?subject="+encodeURIComponent(game.name)}><Headphones/>{t[3]}<ArrowUpRight/></a>
          <a href="https://discord.gg/ktVQBXtpZn" target="_blank" rel="noopener noreferrer"><MessageCircle/>{t[4]}<ArrowUpRight/></a>
        </div>}
      </div>
      <h2>{game.name}</h2><small>{t[7+i] && i<3?t[7+i]:t[6]}</small>
      {details===i && <p>{info}</p>}
    </article>;
  })}</div>
 </div>;
}
