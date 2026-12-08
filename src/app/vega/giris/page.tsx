import { redirect } from "next/navigation";
import { PANEL_PATHS } from "@/lib/auth/paths";
import { getCurrentAdminSession } from "@/lib/auth/session";
import { Container } from "@/components/ui/Container";
import { LoginForm } from "@/components/admin/LoginForm";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const session = await getCurrentAdminSession();
  if (session) {
    redirect(PANEL_PATHS.root);
  }

  return (
    <section className="py-20 md:py-28">
      <Container className="max-w-md">
        <LoginForm />
      </Container>
    </section>
  );
}
