import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { AuthForm } from "@/components/auth/AuthForm";
import { pageMeta } from "@/lib/pageMeta";
export const Route = createFileRoute("/reset-password")({
  head: () =>
    pageMeta(
      "Reset-password — Video Speed Reader",
      "Access your Video Speed Reader account securely.",
    ),
  component: Page,
});
function Page() {
  return (
    <>
      <SiteHeader />
      <AuthForm mode="reset" />
    </>
  );
}
