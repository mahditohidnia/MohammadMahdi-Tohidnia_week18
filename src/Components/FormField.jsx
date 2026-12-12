
function FormField({
  id,
  label,
  error,
  ...inputProps
}) {
  return (
    <div className="form-group">
      <label htmlFor={id}>{label}</label>

      <input
        id={id}
        {...inputProps}
      />

      {error && (
        <small className="error">
          {error}
        </small>
      )}
    </div>
  );
}

export default FormField;
