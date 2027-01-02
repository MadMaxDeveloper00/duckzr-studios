"use client";
import ProfileMedia from "@/components/ui/ProfileMedia";

import Image from "next/image";
import {createContext, useContext, useEffect, useRef, useState} from "react";
import {User, ChevronDown, Globe, Menu, Search, X} from "lucide-react";
import {useAuth} from "@/contexts/AuthContext";
import {languages, isLocale, type Locale} from "@/lib/locales";
import {fallback, groups, validNavigation} from "@/lib/navigation";
import api from "@/services/api";
import s from "./StudioNav.module.css";

export const LocaleContext = createContext<Locale>("en-us");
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
  const help = {"pt-br":["Ajuda","Termos de uso","Privacidade"],"en-us":["Help","Terms of Service","Privacy"],"es-es":["Ayuda","Términos de uso","Privacidad"]}[locale];
  const account = useRef<HTMLDetailsElement>(null);
  useEffect(()=>{
    function outside(e:PointerEvent){
      if(account.current && !account.current.contains(e.target as Node)) account.current.open=false;
    }
    document.addEventListener("pointerdown",outside);
    return ()=>document.removeEventListener("pointerdown",outside);
  },[]);
  const {user, logout} = useAuth();
  const [menu,setMenu] = useState(fallback);
  const [term,setTerm] = useState("");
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
    fetch("/api/navigation",{credentials:"omit",referrerPolicy:"no-referrer",signal:controller.signal}).then(r => r.ok ? r.json() : null)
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
  const logo = <Image src="/DSCompact.png" alt="Duckzr Studios" width={500} height={500} unoptimized priority/>;
  const matches = (name:string, filter=query) => name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").includes(filter.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""));
  const nav = (Object.keys(links) as (keyof typeof links)[]).map(key =>
    matches(t[key]) && <a key={key} href={base+links[key]}>{t[key]}</a>);
  const results = [...(Object.keys(links) as (keyof typeof links)[]).map(key=>({name:t[key],href:links[key]})),...menu.games].filter(item=>matches(item.name,term));
  return <>
    <header className={s.bar} data-hide={hidden && !open} data-dark={scrolled}>
      <button className={s.brand} onClick={show} aria-expanded={open} aria-haspopup="dialog">{logo}<ChevronDown size={16}/></button>
      <button className={s.burger} onClick={show} aria-label="Menu" aria-expanded={open}><Menu/></button>
      <nav>{nav}</nav>
      <div className={s.actions}>
        <details className={s.find} onToggle={e=>{if(e.currentTarget.open)e.currentTarget.querySelector("input")?.focus();else setTerm("");}}
          onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open=false;}}
          onKeyDown={e=>{if(e.key==="Escape"){e.currentTarget.open=false;e.currentTarget.querySelector("summary")?.focus();}}}>
          <summary aria-label={t.search}><Search size={21}/></summary>
          <div>
            <input type="search" value={term} onChange={e=>setTerm(e.target.value)} placeholder={t.search} aria-label={t.search}/>
            {results.map(item=><a key={item.href} href={item.href.startsWith("https:")?item.href:base+item.href}>{item.name}</a>)}
            {!results.length && <p role="status">{{"pt-br":"Nenhum resultado","en-us":"No results","es-es":"Sin resultados"}[locale]}</p>}
          </div>
        </details>
        {selector}
        <a className={s.cta} href={base+"/launcher"}>{t.download}</a>
        <details ref={account} className={s.account}
          onBlur={e=>{if(e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open=false;}}
          onKeyDown={e=>{if(e.key==="Escape"){e.currentTarget.open=false;e.currentTarget.querySelector("summary")?.focus();}}}>
          <summary aria-label={user?.username || t.login+" / "+t.register}>
            {user ? <><ProfileMedia value={user.avatar} className={s.avatar}/><span>{user.username}<small>#{user.tag}</small></span></> : <User size={38} strokeWidth={1.65}/>}
          </summary>
          <div>
            {user ? <><a href="/settings">{t.settings}</a><button onClick={()=>{if(account.current) account.current.open=false;logout();}}>{t.exit}</button></> :
              <><a href="/auth/login">{t.login}</a><a href="/auth/register">{t.register}</a></>}
            <details>
              <summary>{help[0]}<ChevronDown size={24}/></summary>
              <a href="mailto:support@duckzrstudios.com">support@duckzrstudios.com</a><a href="/legal/terms">{help[1]}</a><a href="/legal/privacy">{help[2]}</a><a href="/legal/cookies">Cookies</a>
            </details>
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
          {user ? <button className={s.cta} onClick={()=>{logout();close();}}>{t.exit}</button> : <><a className={s.cta} href="/auth/login">{t.login}</a><a href="/auth/register">{t.register}</a></>}
        </div>
      </div>
    </dialog>
  </>;
}



