import s from "@/components/sections/News.module.css";
export default function Loading(){
 return <div className={s.frame}><div className={s.paper} aria-busy="true"><div className={s.wrap}><div className={s.skeleton}/></div></div></div>;
}
