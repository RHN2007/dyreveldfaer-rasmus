"use client"

import { redirect } from "next/navigation"
import { useState } from "react"
import zod from "zod"

export default function NyhedForm() {

    const [errors, setErrors] = useState({})

    function handleSubmit(event) {
        event.preventDefault()

        const form = event.target
        const formData = new FormData(form)

        const name = formData.get("name")
        const email = formData.get("email")

        const formSchema = zod.object({ // lav et nyt zod object som tjekker vores name og email const.
            name: zod.string().trim().min(2, "Du skal have mindst 2 bogstaver i dit navn."),
            email: zod.string().trim().pipe(zod.email("Du skal indtaste en gyldig e-mail addresse.")),
        })

        const result = formSchema.safeParse({ name, email, }) // lav en const som er result som parser zods form objects info

        if (!result.success) { // hvis formen ikke var en success (formen slog fejl)
            const errors = zod.flattenError(result.error) 
            setErrors(errors.fieldErrors) // set vores errors til at være lig med errors.fieldErrors (returner et object med fejlbeskeder for hver felt)
        } else {
            redirect("/success", "replace") // sender brugeren videre til en success side hvis de har udfyldt formen korrekt.
        }
    }

    return (
        <>
            <form onSubmit={handleSubmit} className="newsletter__form">
                <input type="text" name="name" placeholder="Navn" />
                <input type="text" name="email" placeholder="Email" />
                <button type="submit">Tilmeld</button>
            </form>
            {Object.keys(errors).length !== 0 ? (
            <div>
                {Object.entries(errors).map(([field, error], index) => {
                    return (
                        <p key={index}>{`${field}: ${error}`}</p>
                    )
                })}
            </div>
        ) : ("")}
        </>
    )
}