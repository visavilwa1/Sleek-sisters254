"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/lib/store/cart";
import { formatPrice } from "@/lib/utils";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { MpesaPayment } from "./MpesaPayment";
import { ChevronRight, ChevronLeft, User, MapPin, CreditCard } from "lucide-react";
import { cn } from "@/lib/utils";

// ─── Step types ───────────────────────────────────────────────────────────────

interface CustomerDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

interface DeliveryDetails {
  address: string;
  apartment: string;
  city: string;
  county: string;
  notes: string;
}

type Step = "customer" | "delivery" | "payment";

const STEPS: { id: Step; label: string; icon: React.ReactNode }[] = [
  { id: "customer", label: "Your Details", icon: <User size={14} /> },
  { id: "delivery", label: "Delivery", icon: <MapPin size={14} /> },
  { id: "payment", label: "Payment", icon: <CreditCard size={14} /> },
];

const KENYA_COUNTIES = [
  "Nairobi","Mombasa","Kisumu","Nakuru","Eldoret","Thika","Malindi","Kitale",
  "Garissa","Kakamega","Machakos","Nyeri","Meru","Embu","Kisii",
];

// ─── Step indicators ──────────────────────────────────────────────────────────

function StepIndicator({ current }: { current: Step }) {
  const currentIdx = STEPS.findIndex((s) => s.id === current);
  return (
    <div className="flex items-center gap-1 mb-8">
      {STEPS.map((step, i) => {
        const done = i < currentIdx;
        const active = i === currentIdx;
        return (
          <div key={step.id} className="flex items-center gap-1 flex-1 last:flex-none">
            <div
              className={cn(
                "flex items-center justify-center h-8 w-8 rounded-full text-xs font-medium flex-shrink-0 transition-all",
                done
                  ? "bg-green-500 text-white"
                  : active
                    ? "bg-[var(--color-primary)] text-white"
                    : "bg-[var(--color-ivory-200)] text-[var(--color-muted)]",
              )}
            >
              {done ? "✓" : step.icon}
            </div>
            <span
              className={cn(
                "text-xs font-medium hidden sm:block",
                active ? "text-[var(--color-primary)]" : done ? "text-green-600" : "text-[var(--color-muted)]",
              )}
            >
              {step.label}
            </span>
            {i < STEPS.length - 1 && (
              <div className={cn("flex-1 h-px mx-2", done ? "bg-green-400" : "bg-[var(--color-border)]")} />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── Main Form ────────────────────────────────────────────────────────────────

export function CheckoutForm() {
  const router = useRouter();
  const clearCart = useCartStore((s) => s.clearCart);
  const subtotal = useCartStore((s) => s.subtotal);
  const shipping = subtotal >= 3000 ? 0 : 350;
  const total = subtotal + shipping;

  const [step, setStep] = useState<Step>("customer");
  const [customer, setCustomer] = useState<CustomerDetails>({
    firstName: "", lastName: "", email: "", phone: "",
  });
  const [delivery, setDelivery] = useState<DeliveryDetails>({
    address: "", apartment: "", city: "", county: "Nairobi", notes: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validateCustomer() {
    const e: Record<string, string> = {};
    if (!customer.firstName.trim()) e.firstName = "Required";
    if (!customer.lastName.trim()) e.lastName = "Required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) e.email = "Enter a valid email";
    if (!/^(?:\+?254|0)[17]\d{8}$/.test(customer.phone.replace(/\s/g, ""))) e.phone = "Enter a valid Kenyan number";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function validateDelivery() {
    const e: Record<string, string> = {};
    if (!delivery.address.trim()) e.address = "Required";
    if (!delivery.city.trim()) e.city = "Required";
    if (!delivery.county) e.county = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleNext() {
    if (step === "customer" && validateCustomer()) setStep("delivery");
    if (step === "delivery" && validateDelivery()) setStep("payment");
  }

  function handlePaymentSuccess() {
    clearCart();
    router.push(
      `/checkout/confirmation?name=${encodeURIComponent(customer.firstName)}`,
    );
  }

  return (
    <div>
      <StepIndicator current={step} />

      {/* ── Step 1: Customer Details ─────────────────────────────────────── */}
      {step === "customer" && (
        <div className="space-y-4 animate-fade-in">
          <h2 className="font-serif text-2xl text-[var(--color-charcoal-900)] mb-5">Your Details</h2>
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="First name"
              value={customer.firstName}
              onChange={(e) => setCustomer({ ...customer, firstName: e.target.value })}
              placeholder="Amara"
              error={errors.firstName}
              autoComplete="given-name"
              required
            />
            <Input
              label="Last name"
              value={customer.lastName}
              onChange={(e) => setCustomer({ ...customer, lastName: e.target.value })}
              placeholder="Wanjiku"
              error={errors.lastName}
              autoComplete="family-name"
              required
            />
          </div>
          <Input
            label="Email address"
            type="email"
            value={customer.email}
            onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
            placeholder="you@example.com"
            error={errors.email}
            autoComplete="email"
            required
          />
          <Input
            label="Phone number"
            type="tel"
            value={customer.phone}
            onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
            placeholder="0712 345 678"
            hint="Used for delivery updates and M-Pesa"
            error={errors.phone}
            autoComplete="tel"
            required
          />
          <Button onClick={handleNext} fullWidth size="lg" className="mt-2">
            Continue to Delivery <ChevronRight size={16} />
          </Button>
        </div>
      )}

      {/* ── Step 2: Delivery Details ─────────────────────────────────────── */}
      {step === "delivery" && (
        <div className="space-y-4 animate-fade-in">
          <h2 className="font-serif text-2xl text-[var(--color-charcoal-900)] mb-5">Delivery Address</h2>
          <Input
            label="Street address"
            value={delivery.address}
            onChange={(e) => setDelivery({ ...delivery, address: e.target.value })}
            placeholder="123 Ngong Road"
            error={errors.address}
            autoComplete="street-address"
            required
          />
          <Input
            label="Apartment / Estate (optional)"
            value={delivery.apartment}
            onChange={(e) => setDelivery({ ...delivery, apartment: e.target.value })}
            placeholder="Westlands, Apt 4B"
            autoComplete="address-line2"
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="City / Town"
              value={delivery.city}
              onChange={(e) => setDelivery({ ...delivery, city: e.target.value })}
              placeholder="Nairobi"
              error={errors.city}
              autoComplete="address-level2"
              required
            />
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-[var(--color-charcoal-700)]">
                County <span className="text-red-400">*</span>
              </label>
              <select
                value={delivery.county}
                onChange={(e) => setDelivery({ ...delivery, county: e.target.value })}
                className="h-10 px-3 text-sm rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
              >
                {KENYA_COUNTIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
              {errors.county && <p className="text-xs text-red-500">{errors.county}</p>}
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="notes" className="text-sm font-medium text-[var(--color-charcoal-700)]">
              Delivery notes (optional)
            </label>
            <textarea
              id="notes"
              value={delivery.notes}
              onChange={(e) => setDelivery({ ...delivery, notes: e.target.value })}
              rows={2}
              placeholder="Gate code, landmark, or special instructions…"
              className="w-full px-3 py-2.5 text-sm rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] resize-none"
            />
          </div>

          <div className="flex gap-3 mt-2">
            <Button variant="outline" onClick={() => setStep("customer")} size="md" className="gap-1">
              <ChevronLeft size={14} /> Back
            </Button>
            <Button onClick={handleNext} fullWidth size="lg">
              Continue to Payment <ChevronRight size={16} />
            </Button>
          </div>
        </div>
      )}

      {/* ── Step 3: Payment ──────────────────────────────────────────────── */}
      {step === "payment" && (
        <div className="space-y-5 animate-fade-in">
          <h2 className="font-serif text-2xl text-[var(--color-charcoal-900)] mb-1">Payment</h2>

          {/* Order recap */}
          <div className="rounded-[var(--radius-lg)] bg-[var(--color-ivory-100)] border border-[var(--color-border)] p-4 text-sm space-y-1">
            <p className="font-medium text-[var(--color-charcoal-900)]">
              Delivering to: {customer.firstName} {customer.lastName}
            </p>
            <p className="text-[var(--color-muted)]">
              {delivery.address}{delivery.apartment ? `, ${delivery.apartment}` : ""}, {delivery.city}, {delivery.county}
            </p>
            <p className="text-[var(--color-charcoal-700)] font-semibold mt-1">
              Total: {formatPrice(total)}
              {shipping === 0 && <span className="text-green-600 font-normal ml-1">(free shipping!)</span>}
            </p>
          </div>

          <MpesaPayment amount={total} onSuccess={handlePaymentSuccess} />

          <button
            onClick={() => setStep("delivery")}
            className="flex items-center gap-1 text-sm text-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors"
          >
            <ChevronLeft size={14} /> Back to Delivery
          </button>
        </div>
      )}
    </div>
  );
}
