import { Link, useNavigate } from "@tanstack/react-router";
import { AudioLines, ArrowUpRight, LogOut } from "lucide-react";
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { useAuthState } from "@/components/auth/AuthProvider";
import { clearAndSignOut } from "@/lib/authActions";
export function SiteHeader({ dashboard = false }: { dashboard?: boolean }) {
  const { user } = useAuthState();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function signOut() {
    setBusy(true);
    setError("");
    try {
      await clearAndSignOut(queryClient);
      await navigate({ to: "/auth", replace: true });
    } catch {
      setError("Could not sign out. Please try again.");
      setBusy(false);
    }
  }
  return (
    <>
      <header className="site-header">
        <Link to="/" className="brand">
          <span className="brand-mark">
            <AudioLines size={30} strokeWidth={2.3} />
          </span>
          Video Speed Reader
        </Link>
        <div className="flex items-center gap-3">
          {user && !dashboard && (
            <Button variant="ghost" asChild>
              <Link to="/app">
                Dashboard <ArrowUpRight />
              </Link>
            </Button>
          )}
          {user ? (
            <Button variant="outline" disabled={busy} onClick={signOut}>
              <LogOut />
              {busy ? "Signing out…" : "Sign Out"}
            </Button>
          ) : (
            <Button variant="outline" asChild>
              <Link to="/auth">
                Sign in / 登入 <ArrowUpRight />
              </Link>
            </Button>
          )}
        </div>
      </header>
      {error && (
        <p role="alert" className="text-center text-sm text-destructive">
          {error}
        </p>
      )}
    </>
  );
}
