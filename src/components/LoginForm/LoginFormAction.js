"use server"
import zod from "zod"
import { redirect } from "next/navigation"
import { cookies } from "next/headers"

const formSchema = zod.object({
        username: zod.string().min(2, "Dit navn er for kort."),
        password: zod.string().min(2, "Din adgangskode er for kort.")
    })

export default async function handleLogin (previousState, formData) {
    const username = formData.get("username")
    const password = formData.get("password")

    const validated = formSchema.safeParse({username, password})

    if (!validated.success) {

        return {
            username,
            password,
            errors: zod.flattenError(validated.error).fieldErrors
        }
    }

    console.log(validated.success)
    console.log(validated.data)

    const result = await fetch("http://localhost:4000/auth/token", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(validated.data)
    })

    if (!result.ok) {
        return {
            username,
            password,
            errors: {
                formError: "Brugernavn eller adgangskode er ikke korrekt."
            }
        }
    }



    const data = await result.json()

    const cookieStore = await cookies()

    cookieStore.set("accessToken", data.token, {
        maxAge: 60 * 60,
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict"
    })


    redirect("/Admin")
}