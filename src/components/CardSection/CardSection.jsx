import InfoCard from "../InfoCard/InfoCard"
import './CardSection.css'

export default function CardSection ({level, sectionHeading, data, classname}) {
    const Heading = `h${level}`
    return (
        <>
        <section className={`${classname} cardSectionShared`}>
            <Heading>{sectionHeading}</Heading>
            <ul className={`${classname}__list cardSectionShared__list`}>
                {data.map((entry) => {
                    return (
                        <InfoCard classname={classname} key={entry.title} title={entry.title} content={entry.content} extra={entry.extra} img={entry.asset}/>
                    )
                })}
            </ul>
        </section>
        </>
    )
}