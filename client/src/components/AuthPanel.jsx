import { Clapperboard, Lock, LogIn, Mail, UserPlus } from "lucide-react";

function AuthPanel({ authMode, authForm, setAuthMode, setAuthForm, loading, error, onSubmit }) {
  const isRegister = authMode === "register";

  const updateField = (field, value) => {
    setAuthForm((current) => ({
      ...current,
      [field]: value
    }));
  };

  return (
    <main className="auth-screen">
      <section className="auth-visual">
        <div className="auth-copy">
          <p className="eyebrow">Private Movie Library</p>
          <h1>Track every movie night with your own account.</h1>
          <p>
            Sign in to save movies to MongoDB, keep your watch status synced, and continue your list from any device.
          </p>
        </div>
      </section>

      <section className="auth-panel">
        <div className="auth-brand">
          <span>
            <Clapperboard size={26} />
          </span>
          <div>
            <strong>Movie Watchlist</strong>
            <small>Secure MERN dashboard</small>
          </div>
        </div>

        <div className="auth-heading">
          <p className="eyebrow">{isRegister ? "Create Account" : "Welcome Back"}</p>
          <h2>{isRegister ? "Start your watchlist" : "Login to continue"}</h2>
        </div>

        <form className="auth-form" onSubmit={onSubmit}>
          {isRegister ? (
            <label>
              Name
              <span className="input-with-icon">
                <UserPlus size={17} />
                <input
                  required
                  value={authForm.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  placeholder="Rahul Patle"
                />
              </span>
            </label>
          ) : null}

          <label>
            Email
            <span className="input-with-icon">
              <Mail size={17} />
              <input
                required
                type="email"
                value={authForm.email}
                onChange={(event) => updateField("email", event.target.value)}
                placeholder="you@example.com"
              />
            </span>
          </label>

          <label>
            Password
            <span className="input-with-icon">
              <Lock size={17} />
              <input
                required
                minLength="6"
                type="password"
                value={authForm.password}
                onChange={(event) => updateField("password", event.target.value)}
                placeholder="Minimum 6 characters"
              />
            </span>
          </label>

          {error ? <p className="error-message">{error}</p> : null}

          <button className="primary-button auth-submit" type="submit" disabled={loading}>
            <LogIn size={18} />
            {loading ? "Please wait..." : isRegister ? "Create Account" : "Login"}
          </button>
        </form>

        <button
          className="auth-switch"
          type="button"
          onClick={() => setAuthMode(isRegister ? "login" : "register")}
        >
          {isRegister ? "Already have an account? Login" : "New here? Create an account"}
        </button>
      </section>
    </main>
  );
}

export default AuthPanel;
