import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Mail, Phone, MapPin } from "lucide-react";
import { InstagramIcon } from "@/components/ui/SocialIcons";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the Sleek Sisters team. We'd love to hear from you.",
};

const CONTACT_DETAILS = [
  { icon: Mail, label: "Email", value: "hello@sleeksisters.co.ke" },
  { icon: Phone, label: "WhatsApp", value: "+254 700 000 000" },
  { icon: MapPin, label: "Location", value: "Nairobi, Kenya" },
  { icon: InstagramIcon, label: "Instagram", value: "@sleeksisters254" },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-hero py-16 text-center">
        <Container size="md">
          <p className="text-[var(--color-gold-500)] text-xs uppercase tracking-[0.3em] mb-2">
            Get in Touch
          </p>
          <h1 className="font-serif text-4xl text-[var(--color-charcoal-900)]">
            We&apos;d love to hear from you
          </h1>
        </Container>
      </section>

      {/* Content */}
      <section aria-label="Contact form and details" className="py-16 md:py-20">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form (client component) */}
            <ContactForm />

            {/* Contact details */}
            <div className="space-y-8 py-4">
              <div>
                <h2 className="font-serif text-2xl text-[var(--color-charcoal-900)] mb-4">
                  Other ways to reach us
                </h2>
                <ul className="space-y-4">
                  {CONTACT_DETAILS.map(({ icon: Icon, label, value }) => (
                    <li key={label} className="flex items-start gap-4">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-blush-50)] text-[var(--color-primary)]">
                        <Icon size={18} />
                      </span>
                      <div>
                        <p className="text-xs uppercase tracking-widest text-[var(--color-muted)] mb-0.5">
                          {label}
                        </p>
                        <p className="text-sm text-[var(--color-charcoal-700)] font-medium">
                          {value}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[var(--radius-lg)] bg-[var(--color-gold-50)] border border-[var(--color-gold-200)] p-5">
                <p className="text-xs uppercase tracking-widest text-[var(--color-gold-600)] mb-1">
                  Response time
                </p>
                <p className="text-sm text-[var(--color-charcoal-700)]">
                  We reply to all messages within <strong>24 hours</strong>,
                  Monday – Saturday.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
