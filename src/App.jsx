import React, { useState } from "react";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const emailValid = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);
  const passwordValid = password.length >= 8;
  const confirmPasswordValid = confirmPassword.length > 0 && confirmPassword === password;

  const showEmailError = (email.length > 0 || submitted) && !emailValid;
  const showPasswordError = (password.length > 0 || submitted) && !passwordValid;
  const showConfirmError = (confirmPassword.length > 0 || submitted) && !confirmPasswordValid;

  const inputClass = (value, valid, showError) => {
    if (showError) return "input invalid";
    if (value.length > 0 && valid) return "input valid";
    return "input";
  };

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    if (emailValid && passwordValid && confirmPasswordValid) {
      alert("Form submitted successfully");
    } else {
      alert("Can't submit the form");
    }
  }

  return (
    <main className="page">
      <form className="signup-form" onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label htmlFor="email">Email:</label>
          <input id="email" type="text" value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={inputClass(email, emailValid, showEmailError)} autoComplete="email" />
          {showEmailError && <small className="error">Invalid email format</small>}
        </div>
        <div className="form-field">
          <label htmlFor="password">Password:</label>
          <input id="password" type="password" value={password}
            onChange={(event) => setPassword(event.target.value)}
            className={inputClass(password, passwordValid, showPasswordError)} autoComplete="new-password" />
          {showPasswordError && <small className="error">Password must be at least 8 characters</small>}
        </div>
        <div className="form-field">
          <label htmlFor="confirmPassword">Confirm Password:</label>
          <input id="confirmPassword" type="password" value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            className={inputClass(confirmPassword, confirmPasswordValid, showConfirmError)} autoComplete="new-password" />
          {showConfirmError && <small className="error">Passwords do not match</small>}
        </div>
        <button type="submit">Sign Up</button>
      </form>
    </main>
  );
}
export default App;