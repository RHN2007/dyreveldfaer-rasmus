import Image from "next/image";
import Link from "next/link";

export default function InfoCard({ title, content, img, extra, classname, age, id }) {

    const cardContent = (
        <>
            {img ? (
                <figure className={`${classname}__list__item__figure cardSectionShared__list__item__figure`}>
                    <Image src={img.url} alt={title} width={img.width} height={img.height}></Image>
                </figure>
            ) : ("")}

            <div className={`${classname}__list__item__content`}>
                <h2>{title}</h2>
                <p>{content}</p>

                {extra ? (
                    <div className={`${classname}__list__item__extra`}>
                        <p>{extra}</p>
                    </div>
                ) : ("")}
                {age ? (
                    <p>Været på internet i {age} dage.</p>
                ) : ("")}
            </div>
        </>
    )

    return (
        <>
            <li className={`${classname}__list__item cardSectionShared__list__item`}>
                {classname == "adopt" ? ( // hvis vi er på adopt siden, så smid et link rundt om vores cards, det er til at komme ind på details siden.
                    <Link href={`/AnimalDetails/${title}?id=${id}`}>
                        {cardContent}
                    </Link>
                ) : (cardContent)}
            </li>
        </>
    )
}