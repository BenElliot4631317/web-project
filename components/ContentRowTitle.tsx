
interface ContentRowTitle {
    title: string;
}

export default function ContentRowTitle({title}: ContentRowTitle) {
    return (
        <h3 className="font-light mb-[10px] select-none">
            {title}
        </h3>
    )
}
