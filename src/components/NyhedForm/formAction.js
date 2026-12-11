"use server"
import { redirect } from "next/navigation"
import zod from "zod"

export async function handleNewsletter(previousState, formData) {
    console.log(previousState)
    const name = formData.get("name")
    const email = formData.get("email")

    console.log(name, email)

    const formSchema = zod.object({ // lav et nyt zod object som tjekker vores name og email const.
        name: zod.string().trim().min(2, "Du skal have mindst 2 bogstaver i dit navn.").max(50, "Dit navn er for langt, sorry!"),
        email: zod.email("Du skal indtaste en gyldig e-mail addresse.").trim(),
    })

    const result = formSchema.safeParse({ name, email, }) // lav en const som er result som parser zods form objects info

    if (!result.success) { // hvis formen ikke var en success (formen slog fejl)
        const errors = zod.flattenError(result.error)
        return ({
            name: name,
            email: email,
            errors: errors.fieldErrors
        })
    } else {
        const response = await fetch("http://localhost:4000/api/v1/subscribers", {
            headers: {
                "Content-Type": "application/json"
            },
            method: "POST",
            body: JSON.stringify({
                "name": name,
                "email": email
            })
        })
        const data = await response.json()
        redirect("/thankyou") // evt send searchparams med som har navnet på brugeren til at sige TAK BRUGER!
    }


}