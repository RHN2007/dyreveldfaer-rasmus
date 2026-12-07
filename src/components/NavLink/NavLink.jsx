import Link from "next/link";

export default function NavLink({destination, text}) {
    return (
        <>
            <li>
                <Link href={destination}>
                    <p>{text}</p>
                </Link>
            </li>
        </>
    )
}