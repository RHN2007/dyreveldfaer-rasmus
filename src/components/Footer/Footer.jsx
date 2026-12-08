import './Footer.css'

export default function Footer() {
    return (
        <>
            <footer className='footer'>
                <div className='footer__wrapper'>
                    <div className='footer__contact'>
                        <h6>Kontakt</h6>
                        <address>
                            Torvesøvej 22, 1<br />
                            1131 København K<br />
                            CVR: 22446187
                        </address>
                        <p>Husk at du kan få fradrag for donationer op til 16.600 kr.</p>
                    </div>
                    <div className='footer__partners'>
                        <h6>Partnere</h6>
                        <ul>
                            <li>
                                <p>Anima</p>
                            </li>
                            <li>
                                <p>World Animal Protection</p>
                            </li>
                            <li>
                                <p>Fødevarestyrelsen</p>
                            </li>
                            <li>
                                <p>Faktalink</p>
                            </li>
                        </ul>
                    </div>
                </div>
                <small className='footer__copyright'>© 2024 - Foreningen for Dyrevelfærd</small>
            </footer>
        </>
    )
}