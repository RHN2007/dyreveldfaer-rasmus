import NyhedForm from "../NyhedForm/NyhedForm";
import './Nyhedsbrev.css'

export default function Nyhedsbrev () {
    return (
        <>
        <aside className="newsletter">
            <div className="newsletter__text">
                <h3>Tilmeld dig vores nyhedsbrev</h3>
                <p>Få inspiration og nyheder om dyrevelfærd og vores arbejde, direkte i din indbakke.</p>
            </div>
            <NyhedForm />
        </aside>
        </>
    )
}