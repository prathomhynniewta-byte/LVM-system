
function Register({
  name,
  setName,
  registerEmail,
  setRegisterEmail,
  registerPassword,
  setRegisterPassword,
  confirmPassword,
  setConfirmPassword,
  handleRegister,
  loading,
  message,
  onLogin
}) {
  return (
    <section className="login-section">
      <div className="login-box register-box">

        <h1>Create Account</h1>

        <p className="login-subtitle">
          Register as an LVM employee
        </p>

        <form onSubmit={handleRegister}>

          <label>Full Name</label>

          <input
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={registerEmail}
            onChange={(e) => setRegisterEmail(e.target.value)}
            required
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Minimum 8 characters"
            value={registerPassword}
            onChange={(e) => setRegisterPassword(e.target.value)}
            minLength={8}
            required
          />

          <label>Confirm Password</label>

          <input
            type="password"
            placeholder="Confirm your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          {message && (
            <p className="form-message">{message}</p>
          )}

          <button
            type="submit"
            className="login-btn"
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

        </form>

        <p className="switch-page">
          Already have an account?

          <span onClick={onLogin}>
            {" "}Login
          </span>
        </p>

      </div>
    </section>
  );
}

export default Register;
