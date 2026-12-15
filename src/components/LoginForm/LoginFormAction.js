"use server"
import zod from "zod"

const formSchema = zod.object({
        email: zod.string().trim().email("Din E-mail er forkert."),
        password: zod.string().min(2, "Din adgangskode er for kort.")
    })

export default async function handleLogin (previousState, formData) {
    const email = formData.get("email")
    const password = formData.get("password")

    const validated = formSchema.safeParse({email, password})

    if (!validated.success) {
        console.log(zod.flattenError(validated.error).fieldErrors)

        return {
            email,
            password,
            errors: zod.flattenError(validated.error).fieldErrors
        }
    }

    console.log(validated.success)
    console.log(validated.data)

    
    

    
}