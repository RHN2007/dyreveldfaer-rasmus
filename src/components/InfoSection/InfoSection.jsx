import fetchData from "@/hooks/fetchData"
import InfoCard from "../InfoCard/InfoCard"
import './InfoSection.css'

export default async function InfoSection () {
    const data = await fetchData("http://localhost:4000/api/v1/abouts")
    console.log(data)

    return (
        <>
        <section className="information">
            <ul className="information__list">
                {data.map((item) => {
                    return (
                        <InfoCard title={item.title} content={item.content} key={item.title} classname={"information"} />
                    )
                })}
            </ul>
        </section>
        </>
    )
}