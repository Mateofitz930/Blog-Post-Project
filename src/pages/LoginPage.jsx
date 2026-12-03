import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";

export default function LoginPage() {
  const { user, login, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || "/posts";

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loginError, setLoginError] = useState("");

  if (user) {
    return (
      <div className="page-container login-page">
        <section className="auth-card auth-card-status">
          <span className="eyebrow">ACCOUNT</span>
          <h1>You're logged in</h1>
          <p>Signed in as <strong>{user.username}</strong>. You can comment on any post.</p>
          <div className="button-row">
            <Link className="button button-primary" to="/posts">Explore Blog</Link>
            <button className="button button-secondary" type="button" onClick={logout}>Log out</button>
          </div>
        </section>
      </div>
    );
  }

  function validate() {
    const found = {};
    if (!username.trim()) {
      found.username = "Please enter your username.";
    } else if (username.trim().length < 3) {
      found.username = "Username must be at least 3 characters.";
    }
    if (!password) {
      found.password = "Please enter your password.";
    } else if (password.length < 6) {
      found.password = "Password must be at least 6 characters.";
    }
    return found;
  }

  function handleSubmit(event) {
    event.preventDefault();
    setLoginError("");

    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const result = login(username, password);
    if (!result.ok) {
      setLoginError(result.error);
      return;
    }
    navigate(redirectTo, { replace: true });
  }

  return (
    <div className="page-container login-page">
      <section className="page-intro">
        <span className="eyebrow">WELCOME BACK</span>
        <h1>Log in</h1>
        <p>Log in to leave comments on blog posts.</p>
      </section>

      <section className="auth-card">
        {location.state?.from && (
          <div className="info-message" role="status">Please log in to continue.</div>
        )}
        {loginError && <div className="error-message" role="alert">{loginError}</div>}

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="login-username">Username</label>
            <input
              id="login-username"
              name="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="Enter your username"
              autoComplete="username"
              aria-invalid={errors.username ? "true" : "false"}
              aria-describedby={errors.username ? "login-username-error" : undefined}
            />
            {errors.username && <p className="field-error" id="login-username-error">{errors.username}</p>}
          </div>
          <div className="field">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              name="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              autoComplete="current-password"
              aria-invalid={errors.password ? "true" : "false"}
              aria-describedby={errors.password ? "login-password-error" : undefined}
            />
            {errors.password && <p className="field-error" id="login-password-error">{errors.password}</p>}
          </div>
          <button className="button button-primary button-block" type="submit">Log in</button>
        </form>

        <div className="demo-box">
          <p className="demo-title">Demo accounts</p>
          <p>Username <code>mateo</code> with password <code>blog1234</code></p>
          <p>Username <code>guest</code> with password <code>guest1234</code></p>
        </div>
      </section>
    </div>
  );
}
