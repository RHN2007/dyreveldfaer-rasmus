import Banner from "@/components/Banner/Banner";
import CardSection from "@/components/CardSection/CardSection";
import Nyhedsbrev from "@/components/Nyhedsbrev/Nyhedsbrev";
import fetchData from "@/hooks/fetchData";

export const metadata = {
    title: "Bliv frivillig"
}

export default async function VolunteerPage() {

    const data = await fetchData("http://localhost:4000/api/v1/volunteers")
    console.log(data)

    return (
        <>
        <main className="main">
            <Banner index={2} level={"1"}/>
            <CardSection classname={"volunteer"} level={"2"} data={data} sectionHeading={"Bliv frivillig"}  />
            <Nyhedsbrev />
            <Banner index={3} level={"4"}/>
        </main>
        </>
    )
}