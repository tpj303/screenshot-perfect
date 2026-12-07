import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, AudioLines, Eye, EyeOff, LoaderCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { useAuthState } from "./AuthProvider";
export function AuthForm({ mode }: { mode: "signin" | "signup" | "forgot" | "reset" }) {
  const navigate = useNavigate();
  const { user, loading } = useAuthState();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [recovery, setRecovery] = useState(false);
  useEffect(() => {
    if (mode === "reset")
      setRecovery(new URLSearchParams(window.location.hash.slice(1)).get("type") === "recovery");
  }, [mode]);
  useEffect(() => {
    if (!loading && user && (mode === "signin" || mode === "signup"))
      void navigate({ to: "/app", replace: true });
  }, [user, loading, mode, navigate]);
  const titles = {
    signin: "Welcome back.",
    signup: "Your next chapter starts here.",
    forgot: "Reset your password.",
    reset: "Choose a new password.",
  };
  const labels = {
    signin: "Sign in / 登入",
    signup: "Create account / 註冊",
    forgot: "Send reset link",
    reset: "Save new password",
  };
  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    try {
      if (mode === "forgot") {
        const { error: err } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (err) throw err;
        setMessage("Check your email for a password reset link.");
      } else if (mode === "reset") {
        if (!recovery || !user)
          throw new Error("Open a valid password reset link from your email.");
        const { error: err } = await supabase.auth.updateUser({ password });
        if (err) throw err;
        setMessage("Your password has been updated.");
      } else {
        const result =
          mode === "signup"
            ? await supabase.auth.signUp({
                email,
                password,
                options: { emailRedirectTo: window.location.origin },
              })
            : await supabase.auth.signInWithPassword({ email, password });
        if (result.error) throw result.error;
        if (result.data.session) await navigate({ to: "/app", replace: true });
        else setMessage("Check your email to confirm your account before signing in.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="auth-layout">
      <section className="auth-panel animate-enter">
        <AudioLines className="text-primary" size={36} />
        <h1>{titles[mode]}</h1>
        <p className="intro">
          {mode === "signup"
            ? "Less time transcribing. More time creating."
            : mode === "signin"
              ? "Good to see you. Let’s get back to creating."
              : "A fresh start for your Video Speed Reader account."}
        </p>
        <form onSubmit={submit} className="auth-form">
          {mode !== "reset" && (
            <div>
              <label htmlFor="email">Email address / 電子郵件</label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          )}
          {mode !== "forgot" && (
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="password">
                  {mode === "reset" ? "New password" : "Password / 密碼"}
                </label>
                {mode === "signin" && (
                  <Button variant="link" size="sm" asChild>
                    <Link to="/forgot-password">Forgot password?</Link>
                  </Button>
                )}
              </div>
              <div className="password-field">
                <input
                  id="password"
                  type={show ? "text" : "password"}
                  minLength={8}
                  required
                  placeholder="At least 8 characters"
                  autoComplete={mode === "signin" ? "current-password" : "new-password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <Button
                  variant="ghost"
                  size="icon"
                  type="button"
                  aria-label={show ? "Hide password" : "Show password"}
                  onClick={() => setShow(!show)}
                >
                  {show ? <EyeOff /> : <Eye />}
                </Button>
              </div>
            </div>
          )}
          {error && (
            <p role="alert" className="form-feedback error">
              {error}
            </p>
          )}
          {message && (
            <p role="status" className="form-feedback">
              {message}
            </p>
          )}
          <Button
            size="lg"
            className="h-12 w-full"
            disabled={busy || (mode === "reset" && (!recovery || !user))}
          >
            {busy ? (
              <LoaderCircle className="animate-spin" />
            ) : (
              <>
                {labels[mode]}
                <ArrowRight />
              </>
            )}
          </Button>
        </form>
        <p className="auth-switch">
          {mode === "signin" ? (
            <>
              New here? <Link to="/signup">Create an account</Link>
            </>
          ) : mode === "signup" ? (
            <>
              Already have an account? <Link to="/auth">Sign in</Link>
            </>
          ) : mode === "reset" && message ? (
            <Link to="/app">Go to dashboard</Link>
          ) : (
            <Link to="/auth">Back to sign in</Link>
          )}
        </p>
        {mode === "reset" && !recovery && (
          <p className="form-feedback error">
            Open this page using the password reset link in your email.
          </p>
        )}
      </section>
    </main>
  );
}
