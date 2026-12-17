"use client"

import handleLogin from "./LoginFormAction"
import { useActionState } from "react"

    const formInfo = {
        username: "",
        password: "",
        errors: undefined,
    }

export default function LoginForm() {
    const [state, action, pending] = useActionState( handleLogin, formInfo )

    return (
        <>
            <form action={action}>
                {state.errors?.formError ? (state.errors.formError) : ("")}
                <label htmlFor="username">Brugernavn</label>
                <input type="text" name="username" placeholder="Brugernavn" defaultValue={state.username}/>
                {state.errors?.username ? (state.errors.username) : ("")}
                <label htmlFor="password">Password</label>
                <input type="password" placeholder="Password" name="password" />
                {state.errors?.password ? (state.errors.password) : ("")}
                <button disabled={pending} type="submit">Log ind</button>
            </form>
        </>
    )
}