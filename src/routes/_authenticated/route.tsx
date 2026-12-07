import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { verifiedUser } from "@/lib/authActions";
export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    const user = await verifiedUser();
    if (!user) throw redirect({ to: "/auth" });
    return { user };
  },
  component: () => <Outlet />,
});
