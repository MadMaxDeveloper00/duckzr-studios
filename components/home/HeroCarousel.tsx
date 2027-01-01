"use client";

import {artwork} from "@/data/gameArt";
import Image from "next/image";
import {ArrowRight,ChevronLeft,ChevronRight,Pause,Play} from "lucide-react";
import {useContext,useEffect,useRef,useState} from "react";
import {LocaleContext} from "@/components/layout/StudioNav";
import type {heroSlides} from "@/data/heroSlides";
import s from "./HeroCarousel.module.css";

const copy = {
  "pt-br":["Conheça o jogo","Anterior","Próximo","Pausar","Reproduzir","Jogos em destaque"],
  "es-es":["Descubre el juego","Anterior","Siguiente","Pausar","Reproducir","Juegos destacados"],
  "en-us":["Explore game","Previous","Next","Pause","Play","Featured games"]
};
const anchors = ["veyra","ashen","apexis-racing"];

export default function HeroCarousel({slides}:{slides:typeof heroSlides}){
  const locale = useContext(LocaleContext);
  const [explore,prev,next,pause,play,label] = copy[locale];
  const [index,setIndex] = useState(0);
  const [paused,setPaused] = useState<boolean|null>(null);
  const [reduced,setReduced] = useState(false);
  const [visible,setVisible] = useState(false);
  const [hover,setHover] = useState(false);
  const [focused,setFocused] = useState(false);
  const root = useRef<HTMLElement>(null);
  const touch = useRef<{x:number;y:number}|null>(null);
  const slide = slides[index] ?? slides[0];
  const stopped = paused ?? reduced;
  const running = !stopped && visible && !hover && !focused;
  useEffect(()=>{
    const element=root.current;
    if(!element) return;
    const media=window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView=false;
    function update(){
      setReduced(media.matches);
      setVisible(inView && !document.hidden && !document.querySelector("dialog[open]"));
    }
    const observer=new IntersectionObserver(([entry])=>{inView=entry.isIntersecting; update();});
    const modal=new MutationObserver(update);
    modal.observe(document.body,{subtree:true,attributes:true,attributeFilter:["open"]});
    observer.observe(element);
    media.addEventListener("change",update);
    document.addEventListener("visibilitychange",update);
    return ()=>{
      observer.disconnect();
      modal.disconnect();
      document.removeEventListener("visibilitychange",update);
      media.removeEventListener("change",update);
    };
  },[]);
  function go(i:number){setHover(false);setFocused(false);setIndex((i+slides.length)%slides.length);}
  return <section className={s.hero} ref={root} aria-label={label}
    onKeyDown={e=>{if(e.key==="ArrowLeft")go(index-1);if(e.key==="ArrowRight")go(index+1);}}
    onTouchStart={e=>{const p=e.touches[0];touch.current=e.touches.length===1?{x:p.clientX,y:p.clientY}:null;}}
    onTouchCancel={()=>{touch.current=null;}}
    onTouchEnd={e=>{
      if(!touch.current)return;
      const p=e.changedTouches[0],dx=p.clientX-touch.current.x,dy=p.clientY-touch.current.y;
      touch.current=null;
      if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.5)go(index+(dx<0?1:-1));
    }}>
    {slides.map((item,i)=><div key={item.id} className={s.art} data-active={slide.id===item.id}>
      <Image src={item.background} alt="" fill sizes="100vw" priority={i===0}/>
    </div>)}
    <div className={s.caption} key={slide.id}>
      <div className={s.mark}><Image src={artwork[slide.id-1].logo} alt={slide.game} unoptimized/></div>
      <h1>{slide.title}</h1>
      <a href={`/${locale}/projects#${anchors[slide.id-1]}`} style={{backgroundColor:slide.color,color:"#080808"}}
        onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)} onPointerEnter={e=>setHover(e.pointerType==="mouse")} onPointerLeave={()=>setHover(false)}>
        {explore}<ArrowRight size={21}/>
      </a>
    </div>
    {slides.length>1 && <div className={s.controls}>
      <button aria-label={prev} onClick={()=>go(index-1)}><ChevronLeft/></button>
      {slides.map((item,i)=><button className={s.track} key={item.id} aria-label={item.game} aria-current={i===index} onClick={()=>go(i)}>
        {index===i && <span style={{backgroundColor:slide.color,animationPlayState:running?"running":"paused"}} onAnimationEnd={()=>go(index+1)}/>}
      </button>)}
      <button aria-label={next} onClick={()=>go(index+1)}><ChevronRight/></button>
      <button aria-label={stopped?play:pause} onClick={()=>setPaused(!stopped)}>{stopped?<Play size={17}/>:<Pause size={17}/>}</button>
    </div>}
  </section>;
}

