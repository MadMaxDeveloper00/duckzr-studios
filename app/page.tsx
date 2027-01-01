import {getCatalog} from "@/lib/catalog";
import {headers} from "next/headers";
import Header from "@/components/layout/Header";
import HeroCarousel from "@/components/home/HeroCarousel";
import Games from "@/components/sections/Games";
import Careers from "@/components/sections/Careers";
import News from "@/components/sections/News";
import Launcher from "@/components/sections/Launcher";
import Footer from "@/components/layout/Footer";
import {isLocale} from "@/lib/locales";
import {getHero} from "@/lib/hero";

export default async function Home() {
  const code = (await headers()).get("x-ds-locale") ?? "";
  const [slides,catalog] = await Promise.all([getHero(isLocale(code) ? code : "en-us"),getCatalog()]);
  return (
    <main>
      <Header />
      <HeroCarousel slides={slides}/>
      <Games catalog={catalog}/>
      <Careers />
      <News />
      <Launcher />
      <Footer />
    </main>
  );
}
