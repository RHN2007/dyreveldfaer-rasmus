import Image from "next/image";

export default function HeroSection({ title, content, imgSrc }) {

    return (
        <>
            <section>
                <div>
                    <h1>{title}</h1>
                    <p>{content}</p>
                </div>
                <figure>
                    <Image src={`${imgSrc.url}`} alt="Hero Image" width={imgSrc.width} height={imgSrc.height}></Image>
                </figure>
            </section>
        </>
    )
}