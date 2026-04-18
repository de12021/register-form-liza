function Input({ label, type = "text", reg, error }) {
  return (
    <div className="form__box">
      <label className="form__label">{label}</label>

      <input
        type={type}
        className="form__input"
        {...reg}
      />

      {error && <p className="form__error">{error}</p>}
    </div>
  )
}

export default Input