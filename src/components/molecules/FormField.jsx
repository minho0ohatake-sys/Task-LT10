import { Input, Textarea } from "../atoms";

export default function FormField({
    label,
    name,
    value,
    onChange,
    error,
    placeholder,
    type = "text",
    as = "input",
}) {
    return (
        <div className="form-field">
            <label htmlFor={name}>{label}</label>

            {as === "textarea" ? (
                <Textarea
                    name={name}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                />
            ) : (
                <Input
                    name={name}
                    type={type}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                />
            )}

            {error && <p className="form-error">{error}</p>}
        </div>
    );
}