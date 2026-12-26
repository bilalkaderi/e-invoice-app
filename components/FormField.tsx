type FormFieldProps = {
    label: string;
    name: string;
    type?: string;
    placeholder?: string;
    autoComplete?: string;
    defaultValue?: string;
    error?: string;
};

export default function FormField({label, name, type = "text", placeholder, autoComplete, defaultValue, error}: FormFieldProps){
    const errorId = `${name}-error`;

    return (
        <div className="grid content-start gap-1">
            <label htmlFor={name} className="font-medium">{label}</label>
            <input
                id={name}
                name={name}
                type={type}
                placeholder={placeholder}
                autoComplete={autoComplete}
                defaultValue={defaultValue}
                required
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? errorId : undefined}
                className={`w-full rounded border p-2 ${error ? "border-red-600 bg-red-50 text-black dark:border-red-400" : "border-gray-400"}`}
            />
            {error && (
                <p id={errorId} className="text-sm text-red-600 dark:text-red-400">{error}</p>
            )}
        </div>
    );
}
