import { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation, useOutletContext } from "react-router";
import type { User } from "@supabase/supabase-js";
import { verifiedUser } from "@/lib/authActions";
import { useAuthState } from "./AuthProvider";

type AuthCheck = { status: "loading" } | { status: "ready"; user: User | null };

/** Client-only guard for signed-in pages: verifies the session with Auth before rendering. */
export function RequireAuth() {
  const { user: sessionUser } = useAuthState();
  const location = useLocation();
  const [check, setCheck] = useState<AuthCheck>({ status: "loading" });

  useEffect(() => {
    let active = true;
    void verifiedUser().then((user) => {
      if (active) setCheck({ status: "ready", user });
    });
    return () => {
      active = false;
    };
  }, [sessionUser?.id, location.pathname]);

  if (check.status === "loading") return null;
  if (!check.user) return <Navigate to="/auth" replace />;
  return <Outlet context={{ user: check.user }} />;
}

export function useAuthenticatedUser() {
  return useOutletContext<{ user: User }>().user;
}
