
function Login({
  email,
  setEmail,
  password,
  setPassword,
  handleLogin,
  loading,
  message,
  onRegister
}) {
  return (
    <section className="login-section">
      <div className="login-box">

        <h1>Welcome Back!</h1>

        <p className="login-subtitle">
          Login to your LVM account
        </p>

        <form onSubmit={handleLogin}>

          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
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
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <p className="switch-page">
          Don't have an account?

          <span onClick={onRegister}>
            {" "}Register
          </span>
        </p>

      </div>
    </section>
  );
}

export default Login;
