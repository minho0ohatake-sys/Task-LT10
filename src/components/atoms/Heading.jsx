export default function Heading({
    level = 2,
    children,
    className = "",
}) {
    const TagName = `h${level}`;

    return <TagName className={className}>{children}</TagName>;
}