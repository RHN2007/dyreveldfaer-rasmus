import fetchData from "@/hooks/fetchData"
import Image from "next/image"
import './AnimalDetailsSection.css'

export default async function AnimalDetailsSection({ searchParams }) {
    const { id } = await searchParams
    console.log(id)

    const data = await fetchData(`http://localhost:4000/api/v1/animals/${id}`)
    console.log(data)
    return (
        <>
            <section className="animaldetails">
                <h1 className="animaldetails__heading">Lær {data.name} lidt mere at kende.</h1>
                <div className="animaldetails__wrapper">
                    <figure className="animaldetails__figure">
                        <Image src={data.asset.url} alt={data.name} width={data.asset.width} height={data.asset.height}></Image>
                    </figure>
                    <div className="animaldetails__content">
                        <h2>{data.name}</h2>
                        <ul className="animaldetails__content__list">
                            <li>
                                <h2>Beskrivelse</h2>
                                <p>{data.description}</p>
                            </li>
                            <li>
                                <p>{data.name} har været inde på internatet i {data.age} dage.</p>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>
        </>
    )
}