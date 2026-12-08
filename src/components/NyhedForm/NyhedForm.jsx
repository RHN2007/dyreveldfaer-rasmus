"use client"
export default function NyhedForm () {

    function handleSubmit (event) { // TODO: håndtere form data og evt send det til backend og noget form validering.
        event.preventDefault()
    }
    
    return (
        <>
        <form onSubmit={handleSubmit} className="newsletter__form">
            <input type="text" name="name" placeholder="Navn" />
            <input type="text" name="email" placeholder="Email" />
            <button type="submit">Tilmeld</button>
        </form>
        </>
    )
}