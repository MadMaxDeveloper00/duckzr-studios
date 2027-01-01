import Header from "@/components/layout/Header";
import Games from "@/components/sections/Games";
import {getCatalog} from "@/lib/catalog";

export default async function Projects(){
  return <main><Header/><Games catalog={await getCatalog()} library/></main>;
}
