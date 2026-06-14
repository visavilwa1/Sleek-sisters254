import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your Sleek Sisters account.",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <div className="bg-gradient-brand min-h-[80dvh] flex items-center justify-center py-12">
      <Container size="sm">
        <LoginForm />
      </Container>
    </div>
  );
}
