import AnimalDetailsSection from "@/components/AnimalDetailsSection/AnimalDetailsSection"
import { Suspense } from "react"

export default function AnimalDetails({searchParams}) {

    return (
        <>
            <Suspense fallback={<p>Loading animal...</p>}>
                <AnimalDetailsSection searchParams={searchParams} />
            </Suspense>
        </>
    )
}