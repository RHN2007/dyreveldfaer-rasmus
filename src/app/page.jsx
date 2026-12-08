import HeroSection from "@/components/HeroSection/HeroSection";
import { cacheLife } from "next/cache";
import fetchData from "@/hooks/fetchData"
import InfoSection from "@/components/InfoSection/InfoSection";
import Nyhedsbrev from "@/components/Nyhedsbrev/Nyhedsbrev";

export default async function HomePage() {

  "use cache"
  cacheLife("minutes")
  const heroData = await fetchData("http://localhost:4000/api/v1/adoptsections/1")
  console.log(heroData)

  return (
    <>
      <main>
        <HeroSection imgSrc={heroData.asset} title={heroData.title} content={heroData.content}/>
        <InfoSection/>
        <Nyhedsbrev />
      </main>
    </>
  )
}