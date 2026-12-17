import "server-only" // betyder at hvis man bruger den her funktion, SKAL den blive brugt på et server component
import { cookies } from "next/headers"


export async function getAccessToken () {
    const cookieStore = await cookies() // Definere cookieStore så vi kan bruge den
    const accessToken = cookieStore.get("accessToken")?.value // tjek om brugeren har en accessToken, hvis de har så får vi accesstokenen, hvis ikke får vi undefined.

    return accessToken
}