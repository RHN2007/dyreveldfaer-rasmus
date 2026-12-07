import Image from "next/image";
import './HeroSection.css'

export default function HeroSection({ title, content, imgSrc }) {

    return (
        <>
            <section className="hero">
                <div className="hero__content">
                    <h1>{title}</h1>
                    <p>{content}</p>
                </div>
                <figure className="hero__figure">
                    <Image  src={`${imgSrc.url}`} alt="Hero Image" width={imgSrc.width} height={imgSrc.height}></Image>
                </figure>
            </section>
        </>
    )
}