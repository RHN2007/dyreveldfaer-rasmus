import HeroSection from "@/components/HeroSection/HeroSection";
import { cacheLife } from "next/cache";
import fetchData from "@/hooks/fetchData"
import InfoSection from "@/components/InfoSection/InfoSection";
import Nyhedsbrev from "@/components/Nyhedsbrev/Nyhedsbrev";
import Banner from "@/components/Banner/Banner";

export default async function HomePage() {

  "use cache"
  cacheLife("minutes")
  const heroData = await fetchData("http://localhost:4000/api/v1/adoptsections/1")

  return (
    <>
      <main className="main">
        <HeroSection imgSrc={heroData.asset} title={heroData.title} content={heroData.content}/>
        <InfoSection/>
        <Nyhedsbrev />
        <Banner index={"2"} level={"4"}/>
      </main>
    </>
  )
}