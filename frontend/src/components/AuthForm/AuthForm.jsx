function AuthForm({
  email,
  onEmailChange,
  isValid,
  step,
  onContinue,
  password,
  onPasswordChange,
  showPasswordField,
  onSubmit,
  submitLabel,
}) {
  return (
    <>
      <input
        type="email"
        placeholder="Enter address"
        className="input-email"
        value={email}
        onChange={onEmailChange}
        // disabled={step === 2}
      />
      {step === 1 && (
        <button
          type="button"
          className={`btn-continue ${isValid ? "active" : ""}`}
          disabled={!isValid}
          onClick={onContinue}
        >
          Continue
        </button>
      )}
      {step === 2 && showPasswordField && (
        <>
          <input
            type="password"
            placeholder="Enter password"
            className="input-email"
            value={password}
            onChange={onPasswordChange}
          />
          <button
            type="button"
            className={`btn-continue ${password.length >= 6 ? "active" : ""}`}
            onClick={onSubmit}
          >
            {submitLabel}
          </button>
        </>
      )}
      <div className="or-divider">
        <strong>or</strong>
      </div>

      <button className="btn-google">
        <i className="fa-brands fa-google"></i>
        Continue with Google
      </button>
      <button className="btn-apple">
        <i className="fa-brands fa-apple"></i> Continue with Apple
      </button>

      <p className="login-page">
        By creating an account, you are agreeing to our{" "}
        <a href="#">Terms of Service</a> and acknowledging receipt of our{" "}
        <a href="#">Privacy Policy</a>.
      </p>
    </>
  );
}

export default AuthForm;
