"use client";
import Image from "next/image";
import {useContext,useState} from "react";
import {ArrowRight,ArrowUpRight,Plus,ChevronDown} from "lucide-react";
import {LocaleContext} from "@/components/layout/StudioNav";
import type {Role} from "@/lib/careers";
import {artwork} from "@/data/gameArt";
import motion from "@/components/ui/Sweep.module.css";
import s from "./Careers.module.css";

const words={
 pt:{careers:"Carreiras",label:"Duckzr Studios • Carreiras",headline:["Crie mundos","inesquecíveis"],hero:["Faça parte","da equipe"],intro:"Conheça as pessoas que queremos reunir para criar nossos jogos, do primeiro protótipo até a última rodada de testes.",fields:["Projeto","Equipe","Habilidade"],all:"Todos",button:"Ver funções",status:"Equipe em formação",notice:"Estas funções fazem parte do nosso planejamento. Ainda não estamos recebendo candidaturas. Local, contrato e remuneração serão definidos na abertura de cada vaga.",reset:"Limpar filtros",empty:"Nenhuma função combina com esses filtros.",teams:["Engenharia","Arte e animação","Design de jogos","Áudio","Qualidade","Experiência e comunidade"],work:["Implemente sistemas, meça o desempenho e documente as decisões técnicas.","Crie e otimize recursos visuais para a execução em tempo real.","Prototipe mecânicas, organize testes e ajuste a experiência a partir dos resultados.","Produza, integre e teste sons nas cenas do jogo.","Reproduza falhas, registre evidências e valide correções.","Transforme o feedback da comunidade em melhorias para os jogadores."],projects:"Nossos projetos",more:"Ver mais",results:"Funções",skills:"Conhecimentos",art:"Imagem ilustrativa"},
 en:{careers:"Careers",label:"Duckzr Studios • Careers",headline:["Build worlds","players will never forget"],hero:["Join","our team"],intro:"Meet the teams we plan to build, from the first prototype to the last playtest.",fields:["Project","Team","Skill"],all:"All",button:"Explore roles",status:"Team planning",notice:"These are planned roles. Applications are not open. Location, contracts and compensation will be specified when each opening is published.",reset:"Reset filters",empty:"No roles match these filters.",teams:["Engineering","Art & animation","Game design","Audio","Quality","Experience & community"],work:["Build systems, profile performance and document technical decisions.","Create and optimize visual assets for real-time rendering.","Prototype mechanics, run playtests and refine the experience.","Produce, integrate and test audio in game scenes.","Reproduce issues, record evidence and verify fixes.","Turn community feedback into improvements for players."],projects:"Our projects",more:"Show more",results:"Roles",skills:"Skills",art:"Concept image"},
 es:{careers:"Carreras",label:"Duckzr Studios • Empleo",headline:["Crea mundos","inolvidables"],hero:["Únete","al equipo"],intro:"Descubre los equipos que queremos formar, desde el primer prototipo hasta las últimas pruebas.",fields:["Proyecto","Equipo","Habilidad"],all:"Todos",button:"Ver perfiles",status:"Equipo en formación",notice:"Estos perfiles son parte de nuestra planificación. Todavía no aceptamos candidaturas. Al publicar cada vacante indicaremos ubicación, contrato y remuneración.",reset:"Borrar filtros",empty:"No hay resultados con estos filtros.",teams:["Ingeniería","Arte y animación","Diseño de juegos","Audio","Calidad","Experiencia y comunidad"],work:["Crea sistemas, mide el rendimiento y documenta decisiones técnicas.","Crea y optimiza recursos visuales para tiempo real.","Crea prototipos, organiza pruebas y ajusta la experiencia.","Produce, integra y prueba sonidos en el juego.","Reproduce errores, registra evidencias y comprueba las correcciones.","Convierte las sugerencias de la comunidad en mejoras para los jugadores."],projects:"Nuestros proyectos",more:"Ver más",results:"Perfiles",skills:"Conocimientos",art:"Imagen ilustrativa"}
};
const keys=["game","team","skill"];
const skills=(role:Role)=>role.skills.split(" · ");
export function filterRoles(roles:Role[],values:string[]){
  return roles.filter(r=>(!values[0]||r.game===values[0])&&(!values[1]||String(r.team)===values[1])&&(!values[2]||skills(r).includes(values[2])));
}
export default function CareerBoard({roles,filters}:{roles:Role[];filters?:string[]}){
  const locale=useContext(LocaleContext);
  const lang=locale==="pt-br"?"pt":locale==="es-es"?"es":"en";
  const t=words[lang],full=!!filters;
  const art={
    pt:{headline:["Faça","parte","da equipe"],words:["Jogo","Equipe","Habilidade"],pick:["Escolha o jogo","Escolha a equipe","Escolha a habilidade"],more:"Saiba mais",games:"Nossos jogos",find:"Ver funções"},
    en:{headline:["Join","our","team"],words:["Game","Team","Skill"],pick:["Select game","Select team","Select skill"],more:"Learn more",games:"Our games",find:"Explore roles"},
    es:{headline:["Únete","a nuestro","equipo"],words:["Juego","Equipo","Habilidad"],pick:["Elige el juego","Elige el equipo","Elige la habilidad"],more:"Más información",games:"Nuestros juegos",find:"Ver perfiles"}
  }[lang];
  const options=[Array.from(new Set(roles.map(r=>r.game))),t.teams.map((_,i)=>String(i)),Array.from(new Set(roles.flatMap(skills))).sort()];
  const [values,setValues]=useState(()=>keys.map((_,i)=>options[i].includes(filters?.[i]??"")?filters![i]:""));
  const [count,setCount]=useState(8);
  const matches=filterRoles(roles,values);
  function update(next:string[]){
    setValues(next);setCount(8);
    if(full){
      const url=new URL(window.location.href);
      keys.forEach((k,i)=>next[i]?url.searchParams.set(k,next[i]):url.searchParams.delete(k));
      window.history.replaceState(window.history.state,"",url);
    }
  }
  const form=<form lang={lang} className={s.filters} action={"/"+locale+"/careers#roles"} method="get" onSubmit={e=>{if(full){e.preventDefault();document.getElementById("list")?.scrollIntoView();}}}>
    {keys.map((key,i)=><label key={key} data-picked={!!values[i]}>
      <b aria-hidden="true">{art.words[i]}</b>
      <span>{art.words[i]}</span>
      <select name={key} value={values[i]} onChange={e=>update(values.map((v,j)=>j===i?e.target.value:v))}>
        <option value="">{art.pick[i]}</option>
        {options[i].map(value=><option key={value} value={value}>{i===1?t.teams[Number(value)]:value}</option>)}
      </select><ChevronDown size={19}/>
    </label>)}
    <button className={motion.button}><i aria-hidden="true"><ArrowRight size={21}/></i><span>{art.find} ({matches.length})</span></button>
  </form>;
  if(!full)return <section className={s.teaser}>
    <div className={s.ghost} aria-hidden="true">{t.careers}</div>
    <div className={s.wrap}>
      <small>{t.label}</small>
      <h2>{t.headline[0]}<em>{t.headline[1]}</em></h2>
      <p>{t.intro}</p>
      {form}
    </div>
  </section>;
  return <div className={s.page}>
    <div className={s.hero}>
      <div className={s.lockup} lang={lang}>
        <small>{t.label}</small>
        <h1 aria-label={art.headline.join(" ")}>
          {art.headline.map((line,i)=><span key={i} aria-hidden="true">{line}</span>)}
        </h1>
        <p>{t.intro}</p>
        <div className={s.links}><a className={motion.button} href="#roles"><i aria-hidden="true"><ArrowRight size={20}/></i><span>{art.find}</span></a><a className={s.learn} href="#studio"><span>{art.more}</span><ArrowRight size={19}/></a></div>
      </div>
    </div>
    <div className={s.wrap}>
      <figure id="studio" className={s.still}>
        <Image src="/studio/careers.png" alt="" fill sizes="89vw"/>
        <figcaption>{t.art}</figcaption>
      </figure>
      <div className={s.projects}>
        <h2>{art.games}</h2>
        <div>{artwork.map((game,i)=><a key={game.slug} href="#roles" onClick={()=>update([game.name,"",""])}>
          <Image src={game.cover} alt="" fill sizes="(max-width:720px) 92vw, 31vw"/>
          <span>0{i+1}<ArrowUpRight/></span><strong>{game.name}</strong>
        </a>)}</div>
      </div>
      <div id="roles" className={s.roles}>
        <small>{t.status}</small><h2>{t.results}</h2><p>{t.notice}</p>{form}
        <div className={s.bar} id="list"><span role="status">{matches.length} / {roles.length}</span>
          <button onClick={()=>update(["","",""])}>{t.reset}</button></div>
        {!matches.length && <p>{t.empty}</p>}
        {matches.slice(0,count).map(r=><details key={r.id}>
          <summary><small>{r.game}</small><strong>{r[lang]}</strong><span>{t.teams[r.team]}</span><Plus/></summary>
          <div><p>{t.work[r.team]}</p><b>{t.skills}</b> · {r.skills}</div>
        </details>)}
        {matches.length>count && <button className={s.more} onClick={()=>setCount(n=>n+8)}>{t.more} <Plus/></button>}
      </div>
    </div>
  </div>;
}

