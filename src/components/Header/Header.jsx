import Image from "next/image";
import Logo from "@content/logo.png"
import Link from "next/link";
import NavLink from "../NavLink/NavLink";

export default function Header() {
    return (
        <>
            <header>
                <div>
                    <Image alt="Logo" src={Logo}></Image>
                    <p>Foreningen for Dyrevelfærd</p>
                </div>
                <nav>
                    <ul>
                        <NavLink destination={"/"} text={"Hjem"} />

                        <NavLink destination={"/Volunteer"} text={"Bliv frivillig"} />

                        <NavLink destination={"/"} text={"Adopter et dyr"} />
                    </ul>
                </nav>
            </header>
        </>
    )
}