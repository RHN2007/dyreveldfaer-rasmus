import Banner from "@/components/Banner/Banner";
import CardSection from "@/components/CardSection/CardSection";
import Nyhedsbrev from "@/components/Nyhedsbrev/Nyhedsbrev";
import fetchData from "@/hooks/fetchData";

export const metadata = {
    title: "Adopter et dyr"
}

export default async function AdoptPage() {
    const data = await fetchData("http://localhost:4000/api/v1/animals")
    return (
        <>
            <main className="main">
                <Banner index={"3"} level={"1"} />
                <CardSection classname={"adopt"} data={data} level={"2"} sectionHeading={"Dyr hos os"} />
                <Nyhedsbrev />
                <Banner index={"2"} level={"4"} />
            </main>
        </>
    )
}