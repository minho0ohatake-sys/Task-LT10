export default function Textarea({
    value,
    onChange,
    placeholder = "",
    name,
    rows = 5,
}) {
    return (
        <textarea
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            rows={rows}
        />
    );
}