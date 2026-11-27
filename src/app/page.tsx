import Image from "next/image";
import HomeHero from "@/components/Home/HomeHero";
import PracticeArea from "@/components/Home/PracticeArea";
import HomeTeam from "@/components/Home/HomeTeam";
import InfiniteCarousel from "@/components/utils/InfiniteCarousel";
export default function Home() {
  return (
    <main>
      <HomeHero/>
      <InfiniteCarousel/>
      <PracticeArea/>
      <HomeTeam/>
    </main>
  );
}
