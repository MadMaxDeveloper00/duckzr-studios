import {notFound} from "next/navigation";
import Header from "@/components/layout/Header";

import {Story} from "@/components/sections/NewsBoard";
import {readArticle,newsLocale} from "@/lib/publicNews";
import s from "@/components/sections/News.module.css";

type Props={params:Promise<{slug:string}>};
export async function generateMetadata({params}:Props){
  const post=await readArticle((await params).slug);
  if(!post)return {robots:{index:false}};
  const title=post.title+" | Duckzr Studios";
  return {title,description:post.description,openGraph:{type:"article",title,description:post.description,
    publishedTime:post.publishedAt,images:post.imageUrl?.startsWith("https://")?[post.imageUrl]:[]}};
}
export default async function Article({params}:Props){
  const [post,locale]=await Promise.all([readArticle((await params).slug),newsLocale()]);
  if(post===null)notFound();
  return <main className={s.frame}><Header/><Story post={post} locale={locale}/></main>;
}

