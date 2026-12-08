import Banner from "@/components/Banner/Banner";
import Nyhedsbrev from "@/components/Nyhedsbrev/Nyhedsbrev";

export default async function VolunteerPage() {
    return (
        <>
        <main className="main">
            <Banner index={2} level={"1"}/>
            <Nyhedsbrev />
            <Banner index={3} level={"4"}/>
        </main>
        </>
    )
}