"use server"
import zod from "zod"

export default async function handleLogin (currentState, formData) {
    const email = formData.get("email")
    const password = formData.get("password")

    const formSchema = zod.object({
        email: zod.string().trim().email("Din E-mail er forkert."),
        password: zod.string().min(2, "Din adgangskode er for kort.")
    })
    
    
}