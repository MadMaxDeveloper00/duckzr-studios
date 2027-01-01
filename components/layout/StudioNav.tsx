"use client";

import Image from "next/image";
import {createContext, useContext, useEffect, useRef, useState} from "react";
import {ChevronDown, Globe, Menu, Search, X} from "lucide-react";
import {useAuth} from "@/contexts/AuthContext";
import {languages, isLocale, type Locale} from "@/lib/locales";
import {fallback, groups, validNavigation} from "@/lib/navigation";
import api from "@/services/api";
import s from "./StudioNav.module.css";

const LocaleContext = createContext<Locale>("en-us");
export function LanguageProvider({locale,children}:{locale:Locale;children:React.ReactNode}) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}
const labels = {
  "pt-br": {home:"Início",games:"Jogos",news:"Notícias",careers:"Carreiras",company:"Quem somos",internships:"Estágios",esports:"Esports",entertainment:"Entretenimento",business:"Negócios",soon:"Em breve",download:"Baixar cliente",login:"Entrar",register:"Criar conta",settings:"Minha conta",exit:"Sair",language:"Idioma",close:"Fechar",search:"Buscar no menu"},
  "en-us": {home:"Home",games:"Games",news:"News",careers:"Careers",company:"Company",internships:"Internships",esports:"Esports",entertainment:"Entertainment",business:"Business",soon:"Coming soon",download:"Download client",login:"Sign in",register:"Sign up",settings:"My account",exit:"Sign out",language:"Language",close:"Close",search:"Search menu"},
  "es-es": {home:"Inicio",games:"Juegos",news:"Noticias",careers:"Empleo",company:"Quiénes somos",internships:"Prácticas",esports:"Esports",entertainment:"Entretenimiento",business:"Negocios",soon:"Próximamente",download:"Descargar cliente",login:"Iniciar sesión",register:"Crear cuenta",settings:"Mi cuenta",exit:"Cerrar sesión",language:"Idioma",close:"Cerrar",search:"Buscar en el menú"}
};
const links = {home:"",games:"/projects",news:"/news",careers:"/careers",company:"/company",internships:"/internships"};

export default function Header() {
  const locale = useContext(LocaleContext);
  const t = labels[locale];
  const {user, logout} = useAuth();
  const [menu,setMenu] = useState(fallback);
  const [query,setQuery] = useState("");
  const [open,setOpen] = useState(false);
  const [hidden,setHidden] = useState(false);
  const [scrolled,setScrolled] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const base = "/"+locale;
  useEffect(() => {
    let last = window.scrollY;
    const scroll = () => {
      const y = Math.max(0,window.scrollY);
      setScrolled(y > 30);
      if (Math.abs(last-y) > 5 || y < 100) {
        setHidden(y > 100 && y > last);
        last = y;
      }
    };
    scroll();
    window.addEventListener("scroll",scroll,{passive:true});
    const controller = new AbortController();
    fetch("/api/navigation",{signal:controller.signal}).then(r => r.ok ? r.json() : null)
      .then(data => {if (validNavigation(data)) setMenu(data);}).catch(() => {});
    return () => {controller.abort(); window.removeEventListener("scroll",scroll);};
  },[]);
  useEffect(() => {
    if (!open) return;
    const old = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {document.documentElement.style.overflow = old;};
  },[open]);
  function show() {
    setOpen(true);
    setQuery("");
    dialog.current?.showModal();
  }
  function close() {dialog.current?.close();}
  async function change(code:string) {
    if (!isLocale(code) || code === locale) return;
    const url = new URL(window.location.href);
    const localized = /^\/(pt-br|en-us|es-es)(?=\/|$)/.test(url.pathname);
    if (localized) {
    url.pathname = "/"+code+url.pathname.replace(/^\/(pt-br|en-us|es-es)(?=\/|$)/,"").replace(/^\/$/,"");
    }
    document.cookie = "ds_locale="+code+"; Path=/; Max-Age=31536000; SameSite=Lax";
    if (user) {
      try {await api.put("/user/language",{language:code.slice(0,2)},{timeout:2500});}
      catch {console.warn("Language saved locally only");}
    }
    window.location.assign(url);
  }
  const selector = <label className={s.lang}><Globe size={18}/><select aria-label={t.language} value={locale} onChange={e=>change(e.target.value)}>
    {Object.entries(languages).map(([code,name])=><option key={code} value={code}>{name}</option>)}
  </select></label>;
  const logo = <Image src="/DSCompact.png" alt="Duckzr Studios" width={140} height={40} priority/>;
  const matches = (name:string) => name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").includes(query.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""));
  const nav = (Object.keys(links) as (keyof typeof links)[]).map(key =>
    matches(t[key]) && <a key={key} href={base+links[key]}>{t[key]}</a>);
  return <>
    <header className={s.bar} data-hide={hidden && !open} data-dark={scrolled}>
      <button className={s.brand} onClick={show} aria-expanded={open} aria-haspopup="dialog">{logo}<ChevronDown size={16}/></button>
      <button className={s.burger} onClick={show} aria-label="Menu" aria-expanded={open}><Menu/></button>
      <nav>{nav}</nav>
      <div className={s.actions}>
        {selector}
        <a className={s.cta} href={base+"/launcher"}>{t.download}</a>
        <details className={s.account} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open=false;}} onKeyDown={e=>{if(e.key==="Escape") e.currentTarget.open=false;}}>
          <summary>{user?.username || t.login}</summary>
          <div>{user ? <><a href="/settings">{t.settings}</a><button onClick={()=>logout()}>{t.exit}</button></> :
            <><a href="/auth/login">{t.login}</a><a href="/auth/register">{t.register}</a></>}
            <a href="/legal/terms">Terms</a><a href="/legal/privacy">Privacy</a><a href="/legal/cookies">Cookies</a>
          </div>
        </details>
      </div>
    </header>
    <dialog ref={dialog} className={s.panel} aria-label="Duckzr Studios" onClose={()=>{setOpen(false);setHidden(false);setQuery("");}} onClick={e=>{if(e.target===e.currentTarget)close();}}>
      <div className={s.content}>
        <div className={s.head}><a href={base}>{logo}</a><button aria-label={t.close} onClick={close}><X/></button></div>
        <nav>{nav}</nav>
        <div className={s.grid}>
          {groups.map(key=>{
            const rows = menu[key].map(item=>({...item,title:Object.hasOwn(t,item.name)?t[item.name as keyof typeof t]:item.name}))
              .filter(item=>matches(item.title)||matches(t[key]));
            if(query && !rows.length && !matches(t[key])) return null;
            return <div key={key}><h2>{t[key]}</h2>
              {rows.map(item=><a key={item.href} href={item.href.startsWith("/")?base+item.href:item.href}>{item.title}</a>)}
              {!menu[key].length && <span>{t.soon}</span>}
            </div>;
          })}
        </div>
        <div className={s.tools}>
          <label className={s.search}><input type="search" aria-label={t.search} placeholder={t.search} value={query} onChange={e=>setQuery(e.target.value)}/><Search size={18}/></label>
          {selector}
          <a href={base+"/launcher"}>{t.download}</a>
          <a className={s.cta} href={user?"/settings":"/auth/login"}>{user?t.settings:t.login}</a>
          {user ? <button onClick={()=>{logout();close();}}>{t.exit}</button> : <a href="/auth/register">{t.register}</a>}
        </div>
      </div>
    </dialog>
  </>;
}


