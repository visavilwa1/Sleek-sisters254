import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "My Account",
  description: "Manage your Sleek Sisters account, orders, and profile.",
  robots: { index: false, follow: false },
};

/**
 * Account dashboard (protected route — middleware redirects unauthenticated users).
 * TODO: Build sections: Profile, Orders, Addresses, Wishlist.
 */
export default async function AccountPage() {
  const supabase = await createClient();

  // Supabase not yet configured or user not authenticated
  if (!supabase) redirect("/login");

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  return (
    <section aria-labelledby="account-heading" className="py-12 md:py-16">
      <Container>
        <h1
          id="account-heading"
          className="font-serif text-3xl text-[var(--color-charcoal-900)] mb-2"
        >
          My Account
        </h1>
        <p className="text-sm text-[var(--color-muted)] mb-8">{user.email}</p>

        {/* Account sections placeholder */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {["Orders", "Profile", "Addresses", "Wishlist", "Loyalty Points", "Settings"].map(
            (section) => (
              <div
                key={section}
                className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-soft hover-lift cursor-pointer"
              >
                <h2 className="font-serif text-lg text-[var(--color-charcoal-900)] mb-1">
                  {section}
                </h2>
                <p className="text-xs text-[var(--color-muted)]">Coming soon</p>
              </div>
            ),
          )}
        </div>
      </Container>
    </section>
  );
}
