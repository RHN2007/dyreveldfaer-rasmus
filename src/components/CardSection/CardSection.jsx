
import './CardSection.css'
import CardSectionList from "./CardSectionList/CardSectionList"

export default function CardSection({ level, sectionHeading, data, classname }) {
    const Heading = `h${level}`

    return (
        <>
            <section className={`${classname} cardSectionShared`}>
                <div className={`${classname}__heading`}>
                    <Heading>{sectionHeading}</Heading>
                    {classname === "adopt" ? (<p>I øjeblikket {data.length} dyr</p>) : ("")}
                </div>

                <CardSectionList classname={classname} data={data} />

            </section>
        </>
    )
}