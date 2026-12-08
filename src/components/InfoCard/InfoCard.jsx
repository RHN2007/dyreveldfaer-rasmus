import Image from "next/image";

export default function InfoCard({ title, content, img, extra, classname }) {
    return (
        <>
            <li className={`${classname}__list__item cardSectionShared__list__item`}> {/* grundet det her er bygget så smart så kan man ikke sende "key" som prop du skal kalde det noget andet... derfor er keey blevet født! */}
                {img ? (
                    <figure>
                        <Image src={img.url} alt={title} width={img.width} height={img.height}></Image>
                    </figure>
                ) : ("")}
                <h2>{title}</h2>
                <p>{content}</p>
                {extra ? (
                    <div>
                        <p>{extra}</p>
                    </div>
                ) : ("")}
            </li>
        </>
    )
}