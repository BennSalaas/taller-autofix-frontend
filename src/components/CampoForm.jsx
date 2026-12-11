export default function CampoForm({ id, label, error, as: Tag = 'input', ...props }) {
    return (
        <div className="mb-3">
            <label htmlFor={id} className="form-label">{label}</label>
            <Tag
                id={id}
                name={id}
                className={`form-control${error ? ' is-invalid' : ''}`}
                aria-invalid={Boolean(error)}
                {...props}
            />
            {error && <div className="text-danger small">{error}</div>}
        </div>
    );
}