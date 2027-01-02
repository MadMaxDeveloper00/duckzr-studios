import {Suspense} from "react";
import {readNews,newsLocale} from "@/lib/publicNews";
import {NewsBoard} from "./NewsBoard";
import s from "./News.module.css";

async function Feed(){
  const [rows,locale]=await Promise.all([readNews(),newsLocale()]);
  return <NewsBoard rows={rows} locale={locale}/>;
}
export default function News(){
  return <Suspense fallback={<div className={s.skeleton} aria-busy="true"/>}><Feed/></Suspense>;
}
