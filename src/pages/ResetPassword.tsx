import { SiteHeader } from "@/components/SiteHeader";
import { AuthForm } from "@/components/auth/AuthForm";
import { usePageMeta } from "@/lib/pageMeta";
export default function ResetPasswordPage() {
  usePageMeta(
    "Reset-password — Video Speed Reader",
    "Access your Video Speed Reader account securely.",
  );
  return (
    <>
      <SiteHeader />
      <AuthForm mode="reset" />
    </>
  );
}
