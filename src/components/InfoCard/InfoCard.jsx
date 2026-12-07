export default function InfoCard ({title, content, key}) {
    return (
        <>
        <li className="information__list__item" key={key}>
            <h2>{title}</h2>
            <p>{content}</p>
        </li>
        </>
    )
}