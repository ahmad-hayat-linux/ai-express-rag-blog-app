import type { FormEvent } from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import client from "../api/client";
import { login } from "../auth";
import LoadingState from "../components/LoadingState";
import { API_ENDPOINTS, APP_STRINGS, LOGIN_STRINGS, ROUTES } from "../constant";
import type { LoginResponse } from "../types";
import { getErrorMessage } from "../utils/getErrorMessage";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    if (!email || !password) {
      setError(LOGIN_STRINGS.REQUIRED_FIELDS_ERROR);
      return;
    }
    setError("");
    setLoading(true);

    try {
      const res = await client.post<LoginResponse>(API_ENDPOINTS.LOGIN, { email, password });
      const { token, me } = res.data;
      login(token, me);
      navigate(ROUTES.POSTS);
    } catch (err: unknown) {
      setError(getErrorMessage(err, LOGIN_STRINGS.FAILURE_FALLBACK));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      {loading && <LoadingState label={LOGIN_STRINGS.LOADING} />}
      <div className="auth-card">
        <h1 className="auth-brand">{APP_STRINGS.BRAND}</h1>
        <p className="auth-subtitle">{LOGIN_STRINGS.SUBTITLE}</p>

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label>{LOGIN_STRINGS.EMAIL_LABEL}</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={LOGIN_STRINGS.EMAIL_PLACEHOLDER}
              disabled={loading}
            />
          </div>

          <div className="field">
            <label>{LOGIN_STRINGS.PASSWORD_LABEL}</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={LOGIN_STRINGS.PASSWORD_PLACEHOLDER}
              disabled={loading}
            />
          </div>

          {error && <p className="error-text">{error}</p>}

          <button className="btn" type="submit" disabled={loading} aria-busy={loading} style={{ width: "100%" }}>
            {loading ? LOGIN_STRINGS.LOADING : LOGIN_STRINGS.SUBMIT}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;