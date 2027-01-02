import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Careers from "@/components/sections/Careers";

export default async function CareersPage({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){
  const params=await searchParams;
  const pick=(key:string)=>typeof params[key]==="string"?params[key]:"";
  const filters=[pick("game"),pick("team"),pick("skill")];
  return <main><Header/><Careers filters={filters}/><Footer/></main>;
}
