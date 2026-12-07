"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLink({destination, text}) {
    return (
        <>
            <li className="navigation__list__item">
                <Link className={usePathname() === destination ? "active" : ""} href={destination}> {/*UsePathname giver os navnet på den side vi er inde på (f.eks /Volunteer), ud fra det kan vi tjekke om det er sandt og tilføj en active class ligesom i react router https://medium.com/@raiyanmemon/active-links-in-nextjs-83889b7e07bd */}
                    <p>{text}</p>
                </Link>
            </li>
        </>
    )
}