import { SiteHeader } from "@/components/SiteHeader";
import { AuthForm } from "@/components/auth/AuthForm";
import { usePageMeta } from "@/lib/pageMeta";
export default function SignInPage() {
  usePageMeta("Sign-in — Video Speed Reader", "Access your Video Speed Reader account securely.");
  return (
    <>
      <SiteHeader />
      <AuthForm mode="signin" />
    </>
  );
}
