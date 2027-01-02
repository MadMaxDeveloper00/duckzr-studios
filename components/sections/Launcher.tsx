"use client";

import Image from "next/image";
import {useContext,useState} from "react";
import {ArrowRight,Check,Copy,Download,Expand,X} from "lucide-react";
import {useRef} from "react";
import {LocaleContext} from "@/components/layout/StudioNav";
import motion from "@/components/ui/Sweep.module.css";
import s from "./Launcher.module.css";

const labels={
  "pt-br":{lines:["Um lugar","para cada","experiência"],intro:"Baixe seus jogos, acompanhe as atualizações e encontre seus amigos no launcher da Duckzr Studios.",download:"Baixar",more:"Saiba mais",copy:"Copiar link",done:"Link copiado",expand:"Ampliar imagem do launcher",close:"Fechar",hint:"Copie o link e abra no seu PC com Windows."},
  "en-us":{lines:["One place","for every","experience"],intro:"Download your games, stay up to date and connect with friends in the Duckzr Studios launcher.",download:"Download",more:"Learn more",copy:"Copy link",done:"Link copied",expand:"Enlarge launcher preview",close:"Close",hint:"Copy the link and open it on your Windows PC."},
  "es-es":{lines:["Un lugar","para cada","experiencia"],intro:"Descarga tus juegos, recibe actualizaciones y conecta con tus amigos en el launcher de Duckzr Studios.",download:"Descargar",more:"Saber más",copy:"Copiar enlace",done:"Copiado",expand:"Ampliar imagen del launcher",close:"Cerrar",hint:"Copia el enlace y ábrelo en tu PC con Windows."}
};
const installer="/downloads/DuckzrHubSetup.exe";

export default function LauncherSection(){
  const locale=useContext(LocaleContext);
  const t=labels[locale];
  const [copied,setCopied]=useState(false);
  const modal=useRef<HTMLDialogElement>(null);
  async function copyLink(){
    const url=new URL(installer,location.origin).href;
    try{
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(()=>setCopied(false),2500);
    }catch{window.prompt(t.copy,url);}
  }
  return <section className={s.launcher} aria-labelledby="launcher-heading">
    <div className={s.inner}>
      <div className={s.copy}>
        <div className={s.kicker}>Launcher</div>
        <h2 id="launcher-heading">{t.lines.map(line=><span key={line}>{line} </span>)}</h2>
        <p>{t.intro}</p>
        <div className={s.actions}>
          <a className={motion.button+" "+s.desktop} href={installer} download aria-label={t.download+" · Windows"}>
            <i aria-hidden="true"><Download size={21}/></i><span>{t.download}</span>
          </a>
          <button type="button" className={motion.button+" "+s.mobile} onClick={copyLink}>
            <i aria-hidden="true">{copied?<Check size={20}/>:<Copy size={20}/>}</i>
            <span aria-live="polite">{copied?t.done:t.copy}</span>
          </button>
          <a className={s.more} href={"/"+locale+"/launcher"}>{t.more}<ArrowRight size={21}/></a>
        </div>
        <small className={s.desktop}>Windows · DuckzrHubSetup.exe</small>
        <small className={s.mobile}>{t.hint}</small>
      </div>
      <button className={s.shot} type="button" onClick={()=>modal.current?.showModal()} aria-label={t.expand} aria-haspopup="dialog">
        <Image src="/launcherSiteImage.png" width={1672} height={941} sizes="(max-width: 950px) 90vw, 52vw" alt="Duckzr Studios Launcher"/>
        <span><Expand size={19}/></span>
      </button>
    </div>
    <dialog ref={modal} className={s.dialog} aria-label={t.expand} onClick={e=>{if(e.target===e.currentTarget)modal.current?.close();}}>
      <Image src="/launcherSiteImage.png" width={1672} height={941} sizes="94vw" alt="Duckzr Studios Launcher"/>
      <button type="button" aria-label={t.close} onClick={()=>modal.current?.close()}><X/></button>
    </dialog>
  </section>;
}
