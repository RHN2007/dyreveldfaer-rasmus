import fetchData from "@/hooks/fetchData"
import Image from "next/image"
import './Banner.css'

export default async function Banner ({index, level}) {
    const Heading = `h${level}`

    const data = await fetchData(`http://localhost:4000/api/v1/adoptsections/${index}`)

    return (
        <>
        <aside className="banner">
            <div className="banner__text">
                <Heading>{data.title}</Heading>
                <p>{data.content}</p>
            </div>
            <figure className="banner__image">
                <Image width={data.asset.width} height={data.asset.height} src={data.asset.url} alt={data.title}></Image>
            </figure>
        </aside>
        </>
    )
}