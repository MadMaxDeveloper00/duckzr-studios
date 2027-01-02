import {existsSync} from "node:fs";
import {join} from "node:path";
import Header from "@/components/layout/Header";
import {getCatalog} from "@/lib/catalog";
import GameShelf from "./GameShelf";

export default async function Projects(){
  const videos = ["veyra","ashen","apexis-racing","mobile"].map(slug=>{
    const file = "games/videos/"+slug+".mp4";
    return existsSync(join(process.cwd(),"public",file)) ? "/"+file : null;
  });
  return <main><Header/><GameShelf catalog={await getCatalog()} videos={videos}/></main>;
}
