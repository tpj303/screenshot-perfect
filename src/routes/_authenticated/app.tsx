import { createFileRoute } from "@tanstack/react-router";
import { AudioLines, Clock3 } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { pageMeta } from "@/lib/pageMeta";
export const Route = createFileRoute("/_authenticated/app")({
  head: () =>
    pageMeta("Dashboard — Video Speed Reader", "Your personal Video Speed Reader workspace."),
  component: Dashboard,
});
function Dashboard() {
  const { user } = Route.useRouteContext();
  return (
    <>
      <SiteHeader dashboard />
      <main className="dashboard animate-enter">
        <p className="section-kicker">YOUR WORKSPACE</p>
        <h1>Hi {user.email}</h1>
        <section className="dashboard-empty">
          <div className="feature-icon">
            <AudioLines size={30} />
          </div>
          <span className="eyebrow">
            <Clock3 size={12} /> Coming soon
          </span>
          <h2>Your dashboard is coming soon.</h2>
          <p>Upload functionality will be added in the next milestone.</p>
        </section>
      </main>
    </>
  );
}
