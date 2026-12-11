"use client"

import { useActionState } from "react"
import { handleNewsletter } from "./formAction"


export default function NyhedForm() {

    const initialState = {
        name: "",
        email: "",
        errors: undefined,
    }

    const [state, formAction, isPending] = useActionState(handleNewsletter, initialState)
    
    console.log(state)

    return (
        <>
            <form action={formAction} noValidate={true} className="newsletter__form">
                
                <label className="sr-only" htmlFor="name">Navn</label>
                <input type="text" name="name" placeholder="Navn" defaultValue={state.name} />
                <label className="sr-only" htmlFor="email">E-mail</label>
                <input type="email" name="email" placeholder="Email" defaultValue={state.email} />
                <button disabled={isPending} type="submit">Tilmeld</button>
            </form>
            <div>
                {state.errors ? (
                    <ul style={{color: "red"}}>
                        {Object.entries(state.errors).map(([error, message], index) => {
                            return (
                                <li key={index}>
                                    <p>{error}: {message}</p>
                                </li>
                            )
                        })}
                    </ul>
                ) : ("")}
            </div>
        </>
    )
}


        // const formSchema = zod.object({ // lav et nyt zod object som tjekker vores name og email const.
        //     name: zod.string().trim().min(2, "Du skal have mindst 2 bogstaver i dit navn."),
        //     email: zod.string().trim().pipe(zod.email("Du skal indtaste en gyldig e-mail addresse.")),
        // })

        // const result = formSchema.safeParse({ name, email, }) // lav en const som er result som parser zods form objects info

        // if (!result.success) { // hvis formen ikke var en success (formen slog fejl)
        //     const errors = zod.flattenError(result.error) 
        //     setErrors(errors.fieldErrors) // set vores errors til at være lig med errors.fieldErrors (returner et object med fejlbeskeder for hver felt)
        // } else {
        //     handleNewsletter(formData)
        // }

/*
{Object.keys(errors).length !== 0 ? (
            <div>
                {Object.entries(errors).map(([field, error], index) => {
                    return (
                        <p key={index}>{`${field}: ${error}`}</p>
                    )
                })}
            </div>
        ) : ("")}
*/