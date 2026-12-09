import Image from "next/image";

export default function InfoCard({ title, content, img, extra, classname, age }) {
    return (
        <>
            <li className={`${classname}__list__item cardSectionShared__list__item`}>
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
            </li>
        </>
    )
}