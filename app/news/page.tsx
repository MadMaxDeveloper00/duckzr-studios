import Header from "@/components/layout/Header";

import {NewsBoard} from "@/components/sections/NewsBoard";
import {newsLocale,readNews} from "@/lib/publicNews";
import s from "@/components/sections/News.module.css";

export async function generateMetadata(){
  const locale=await newsLocale();
  return {title:({"en-us":"News","es-es":"Noticias","pt-br":"Notícias"}[locale])+" | Duckzr Studios"};
}
export default async function Archive({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){
  const [locale,rows,params]=await Promise.all([newsLocale(),readNews(),searchParams]);
  const initial=["q","author","game","category"].map(k=>typeof params[k]==="string"?params[k]:"");
  return <main className={s.frame}><Header/><NewsBoard rows={rows} locale={locale} initial={initial} key={JSON.stringify(initial)}/></main>;
}

