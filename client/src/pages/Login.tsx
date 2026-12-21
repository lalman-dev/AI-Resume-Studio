import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import api from "../configs/api";
import { useDispatch } from "react-redux";
import { login } from "../app/features/authSlice";
import toast from "react-hot-toast";
interface FormData {
  name: string;
  email: string;
  password: string;
}
const Login = () => {
  const dispatch = useDispatch();
  const query = new URLSearchParams(window.location.search);
  const [state, setState] = useState<"login" | "register">(
    query.get("state") === "register" ? "register" : "login",
  );
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    password: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const { data } = await api.post(`/api/users/${state}`, formData);
      dispatch(login(data));
      localStorage.setItem("token", data.token);
      toast.success(data.message);
    } catch (err: unknown) {
      if (err && typeof err === "object" && "response" in err) {
        const e = err as { response?: { data?: { message?: string } } };
        toast.error(e.response?.data?.message || "Something went wrong");
      } else
        toast.error(err instanceof Error ? err.message : "Unexpected error");
    } finally {
      setSubmitting(false);
    }
  };
  const change = (e: React.ChangeEvent<HTMLInputElement>) =>
    setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));
  return (
    <div className="auth-shell">
      <aside className="auth-story">
        <Link to="/" className="brand-lockup" style={{ color: "#f8f6ee" }}>
          <span
            className="brand-mark"
            style={{ background: "#c8ad7d", color: "#56392d" }}
          >
            R.
          </span>
          <span>
            resume studio
            <span
              className="brand-sub"
              style={{ color: "rgba(248,246,238,.5)" }}
            >
              career, composed
            </span>
          </span>
        </Link>
        <div>
          <div className="eyebrow" style={{ color: "var(--lime)" }}>
            Your next chapter starts here
          </div>
          <h1>
            Make your experience{" "}
            <em style={{ color: "var(--lime)" }}>impossible to overlook.</em>
          </h1>
          <p>
            A considered space to shape your story, refine the details and
            create a resume that feels ready for what comes next.
          </p>
        </div>
        <div className="auth-quote">
          “Clarity is a quiet kind of confidence.”
        </div>
      </aside>
      <section className="auth-panel">
        <motion.form
          className="auth-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="eyebrow">The studio workspace</div>
          <h2>
            {state === "login" ? "Welcome back." : "A good move begins here."}
          </h2>
          <p>
            {state === "login"
              ? "Sign in to continue shaping your professional story."
              : "Create your account and give your experience a better introduction."}
          </p>
          {state === "register" && (
            <label className="auth-field">
              <span>Your name</span>
              <input
                name="name"
                value={formData.name}
                onChange={change}
                placeholder="Alex Morgan"
                autoComplete="name"
                required
              />
            </label>
          )}
          <label className="auth-field">
            <span>Email address</span>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={change}
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
          </label>
          <label className="auth-field">
            <span>Password</span>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={change}
              placeholder="Enter your password"
              autoComplete={
                state === "login" ? "current-password" : "new-password"
              }
              required
              minLength={6}
            />
          </label>
          <button className="auth-submit" type="submit" disabled={submitting}>
            {submitting
              ? "Please wait…"
              : state === "login"
                ? "Sign in to your workspace"
                : "Create your account"}
          </button>
          <p className="auth-switch">
            {state === "login"
              ? "New to the studio?"
              : "Already have an account?"}{" "}
            <button
              type="button"
              onClick={() =>
                setState((s) => (s === "login" ? "register" : "login"))
              }
            >
              {state === "login" ? "Create an account" : "Sign in"}
            </button>
          </p>
          <p style={{ textAlign: "center", fontSize: 10, marginTop: 30 }}>
            <Link to="/" style={{ color: "#85857a" }}>
              ← Back to the studio
            </Link>
          </p>
        </motion.form>
      </section>
    </div>
  );
};
export default Login;
