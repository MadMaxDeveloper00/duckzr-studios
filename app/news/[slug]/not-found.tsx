import Header from "@/components/layout/Header";
import {newsLocale} from "@/lib/publicNews";
import s from "@/components/sections/News.module.css";

export default async function Missing(){
 const locale=await newsLocale();
 const text={"en-us":["Article not found","All news"],"pt-br":["Matéria não encontrada","Todas as notícias"],"es-es":["Artículo no encontrado","Todas las noticias"]}[locale];
 return <main className={s.frame}><Header/><div className={s.paper}><div className={s.empty}><h1>{text[0]}</h1><a className={s.action} href={"/"+locale+"/news"}>{text[1]}</a></div></div></main>;
}
