"use client"

import InfoCard from "@/components/InfoCard/InfoCard"
import { useState } from "react"

export default function CardSectionList({data, classname}) {

    const [showAll, setShowAll] = useState(false)
    const filteredData = data.slice(0, 6)
    const shownData = showAll ? (data) : (filteredData)

    return (
        <>
            <ul className={`${classname}__list cardSectionShared__list`}>
                {shownData.map((entry) => {
                    return (
                        <InfoCard classname={classname} key={entry.title ? (entry.title) : (entry.name)} title={entry.title ? (entry.title) : (entry.name)} content={entry.content ? (entry.content) : (entry.description)} id={entry.id} extra={entry.extra} img={entry.asset} age={entry.age} />
                        /* burde muligvis laves om... */
                    )
                })}
            </ul>
            {classname === "adopt" ? (<button className={`${classname}__button`} onClick={() => setShowAll(!showAll)} type="button">{showAll ? ("Vis færre dyr") : ("Vis flere dyr")}</button>) : ("")}
        </>
    )
}