import auth from "@/lib/auth"


export default async function AdminPage () {
    let user = await auth()

    return (
        <>
         <h1>Super hemmelig hjemmeside...</h1>
        </>
    )
}