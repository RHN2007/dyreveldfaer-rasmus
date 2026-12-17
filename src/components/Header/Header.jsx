import Image from "next/image";
import Logo from "@content/logo.png"
import NavLink from "../NavLink/NavLink";
import './Header.css'


export default function Header() {
    return (
        <>
            <header className="header">
                <div className="header__logo">
                    <Image className="logo__img" alt="Logo" src={Logo}></Image>
                    <p>Foreningen for Dyrevelfærd</p>
                </div>
                <nav className="header__navigation">
                    <ul className="navigation__list">
                        <NavLink destination={"/"} text={"Hjem"} />

                        <NavLink destination={"/Volunteer"} text={"Bliv frivillig"} />

                        <NavLink destination={"/Adopt"} text={"Adopter et dyr"} />

                        <NavLink destination={"/Login"} text={"Login"} />
                    </ul>
                </nav>
            </header>
        </>
    )
}