import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { RegisterForm } from "./RegisterForm";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Join the Sleek Sisters community and enjoy exclusive member benefits.",
  robots: { index: false, follow: false },
};

export default function RegisterPage() {
  return (
    <div className="bg-gradient-brand min-h-[80dvh] flex items-center justify-center py-12">
      <Container size="sm">
        <RegisterForm />
      </Container>
    </div>
  );
}
