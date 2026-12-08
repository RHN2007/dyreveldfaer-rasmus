import { cacheLife } from "next/cache"

export default async function fetchData(url) {
    "use cache"
    cacheLife("minutes")
    const res = await fetch(url)
    const data = await res.json()

    return data
}