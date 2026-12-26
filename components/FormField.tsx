type FormFieldProps = {
    label: string;
    name: string;
    type?: string;
    placeholder?: string;
    autoComplete?: string;
    defaultValue?: string;
    minLength?: number;
    error?: string;
};

export default function FormField({label, name, type = "text", placeholder, autoComplete, defaultValue, minLength, error}: FormFieldProps){
    const errorId = `${name}-error`;

    return (
        <div className="grid content-start gap-1.5">
            <label htmlFor={name} className="label">{label}</label>
            <input
                id={name}
                name={name}
                type={type}
                placeholder={placeholder}
                autoComplete={autoComplete}
                defaultValue={defaultValue}
                minLength={minLength}
                required
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? errorId : undefined}
                className="field"
            />
            {error && (
                <p id={errorId} className="text-[0.9375rem] font-medium text-wrong">{error}</p>
            )}
        </div>
    );
}
