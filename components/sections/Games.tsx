"use client";

import {useContext,useState,useRef} from "react";
import Image from "next/image";
import {ArrowUpRight,ChevronLeft,ChevronRight} from "lucide-react";
import {LocaleContext} from "@/components/layout/StudioNav";
import {artwork} from "@/data/gameArt";
import styles from "./Games.module.css";

const words = {
  "pt-br":{
    heading:"Nossos jogos",prev:"Anterior",next:"A seguir",open:"Explorar jogo",all:"Todos os jogos",
    genres:["FPS tático • 5v5","Terror • Um jogador","Corrida"],
    text:["Domine os ângulos, combine habilidades e abra espaço para sua equipe em confrontos cinco contra cinco.","Explore as ruas abandonadas de Norilsk. No frio e na escuridão, cada som pode mudar seu próximo passo.","Encontre o ponto de frenagem, acerte a trajetória e ganhe tempo a cada curva."]
  },
  "en-us":{
    heading:"Our games",prev:"Previous",next:"Up next",open:"Explore game",all:"All games",
    genres:["Tactical FPS • 5v5","Horror • Single player","Racing"],
    text:["Hold angles, combine abilities and make space for your team in five-on-five firefights.","Explore the abandoned streets of Norilsk. In the cold and dark, every sound could change your next move.","Find the braking point, hit the apex and shave time off every lap."]
  },
  "es-es":{
    heading:"Nuestros juegos",prev:"Anterior",next:"A continuación",open:"Explorar juego",all:"Todos los juegos",
    genres:["FPS táctico • 5v5","Terror • Un jugador","Carreras"],
    text:["Controla los ángulos, combina habilidades y abre espacio para tu equipo en combates cinco contra cinco.","Explora las calles abandonadas de Norilsk. En la oscuridad y el frío, cada sonido puede cambiar tu próximo paso.","Encuentra el punto de frenada, ajusta la trazada y gana tiempo en cada curva."]
  }
};

export default function Games({catalog,library=false}:{catalog:{name:string;href:string}[];library?:boolean}){
  const locale=useContext(LocaleContext);
  const t=words[locale];
  const [index,setIndex]=useState(0);
  const origin=useRef<{x:number;y:number}|null>(null);
  const [failed,setFailed]=useState<string[]>([]);
  const games=artwork.map((art,i)=>{
    const remote=catalog.find(item=>item.name.toUpperCase()===art.name);
    const href=remote?.href || "/projects#"+art.slug;
    return {...art,genre:t.genres[i],description:t.text[i],url:href.startsWith("/")?"/"+locale+href:href};
  });
  const active=games[index];
  const next=games[(index+1)%games.length];
  function move(delta:number){setIndex(i=>(i+delta+games.length)%games.length);}
  function mark(game:typeof active,dark=false){
    const image=dark?game.dark:game.logo;
    return <span className={styles.mark}>
      {failed.includes(image.src)?<strong>{game.name}</strong>:
        <Image src={image} alt={game.name} unoptimized onError={()=>setFailed(old=>[...old,image.src])}/>}
    </span>;
  }
  function background(game:typeof active){
    return <Image className={styles.cover} src={game.cover} alt="" fill sizes="(max-width: 760px) 94vw, 42vw" placeholder="blur"/>;
  }
  return <section className={styles.games} id="games" aria-label={t.heading}>
    <div className={styles.inner}>
      <div className={styles.heading}>
        {library?<h1>{t.heading}</h1>:<h2>{t.heading}</h2>}
        {!library && <a href={"/"+locale+"/projects"}>{t.all}<ArrowUpRight size={20}/></a>}
      </div>
      {library ? <div className={styles.library}>
        {games.map(game=><article key={game.slug} id={game.slug}>
          <div className={styles.scene}>{background(game)}{mark(game)}</div>
          <div className={styles.details}>
            <small>{game.genre}</small><h2>{game.name}</h2><p>{game.description}</p>
            {game.url.startsWith("https:") && <a href={game.url}>{t.open}<ArrowUpRight/></a>}
          </div>
        </article>)}
        <aside>Duckzr Mobile <span>• {locale==="en-us" ? "Coming soon" : locale==="pt-br" ? "Em breve" : "Próximamente"}</span></aside>
      </div> :
      <div className={styles.stage}
        onKeyDown={e=>{if(e.key==="ArrowLeft")move(-1);if(e.key==="ArrowRight")move(1);}}
        onTouchStart={e=>{const p=e.touches[0];origin.current=e.touches.length===1?{x:p.clientX,y:p.clientY}:null;}}
        onTouchCancel={()=>{origin.current=null;}}
        onTouchEnd={e=>{
          if(!origin.current)return;
          const p=e.changedTouches[0],x=p.clientX-origin.current.x,y=p.clientY-origin.current.y;
          origin.current=null;
          if(Math.abs(x)>55 && Math.abs(x)>1.5*Math.abs(y))move(x<0?1:-1);
        }}>
        <a className={styles.main} href={active.url} aria-label={active.name}>
          <div className={styles.scene} key={active.slug}>{background(active)}{mark(active)}<small>{active.genre}</small></div>
        </a>
        <button className={styles.peek} onClick={()=>move(1)} aria-label={t.next+" "+next.name}>
          {background(next)}<span><small>{t.next}</small>{next.name}</span>
        </button>
        <div className={styles.info}>
          <div key={active.slug} aria-live="polite" aria-atomic="true" className={styles.copy}>
            {mark(active,true)}<small>{active.genre}</small>
            <p>{active.description}</p>
            <a href={active.url}>{t.open}<ArrowUpRight size={20}/></a>
          </div>
          <div className={styles.controls}>
            <button aria-label={t.prev} onClick={()=>move(-1)}><ChevronLeft/></button>
            <span>0{index+1} / 0{games.length}</span>
            <button aria-label={t.next} onClick={()=>move(1)}><ChevronRight/></button>
          </div>
        </div>
      </div>}
    </div>
  </section>;
}
