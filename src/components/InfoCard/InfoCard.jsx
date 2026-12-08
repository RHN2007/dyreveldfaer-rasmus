export default function InfoCard ({title, content, keey}) {
    return (
        <>
        <li className="information__list__item" key={keey}> {/* grundet det her er bygget så smart så kan man ikke sende "key" som prop du skal kalde det noget andet... derfor er keey blevet født! */}
            <h2>{title}</h2>
            <p>{content}</p>
        </li>
        </>
    )
}