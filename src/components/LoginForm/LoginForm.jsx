"use client"

import handleLogin from "./LoginFormAction"
import { useActionState } from "react"

    const formInfo = {
        email: "",
        password: "",
        errors: undefined,
    }

export default function LoginForm() {
    const [state, action, pending] = useActionState(handleLogin, formInfo )

    return (
        <>
            <form action={action}>
                <label htmlFor="email">Email</label>
                <input type="email" name="email" placeholder="Email" defaultValue={state.email}/> {/* I videoen på teams er det umiddelbart name, på figmaen siger den email, jeg holder den til email for nu... */}
                {state.errors?.email ? (state.errors.email) : ("")}
                <label htmlFor="password">Password</label>
                <input type="password" placeholder="Password" name="password" />
                {state.errors?.password ? (state.errors.password) : ("")}
                <button disabled={pending} type="submit">Log ind</button>
            </form>
        </>
    )
}