"use client";

import { useState } from "react";
import { Smartphone, CheckCircle, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface MpesaPaymentProps {
  amount: number;
  onSuccess: () => void;
}

type PaymentState = "idle" | "initiating" | "waiting" | "success" | "error";

export function MpesaPayment({ amount, onSuccess }: MpesaPaymentProps) {
  const [phone, setPhone] = useState("");
  const [state, setState] = useState<PaymentState>("idle");
  const [error, setError] = useState("");

  function validatePhone(p: string) {
    const cleaned = p.replace(/\D/g, "");
    return /^(?:254|0)?[17]\d{8}$/.test(cleaned);
  }

  async function initiatePayment() {
    if (!validatePhone(phone)) {
      setError("Enter a valid Safaricom number (e.g. 0712 345 678)");
      return;
    }
    setError("");
    setState("initiating");

    // Simulate STK push delay
    await new Promise((r) => setTimeout(r, 1500));
    setState("waiting");

    // Simulate customer approving on phone
    await new Promise((r) => setTimeout(r, 3000));
    setState("success");

    await new Promise((r) => setTimeout(r, 800));
    onSuccess();
  }

  if (state === "success") {
    return (
      <div className="text-center py-8 space-y-3">
        <CheckCircle className="mx-auto text-green-500" size={48} />
        <p className="font-serif text-xl text-[var(--color-charcoal-900)]">Payment Confirmed!</p>
        <p className="text-sm text-[var(--color-muted)]">Redirecting you to your order confirmation…</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* M-Pesa branding */}
      <div className="flex items-center gap-3 p-4 rounded-[var(--radius-lg)] bg-[#00A550]/10 border border-[#00A550]/30">
        <div className="h-10 w-10 rounded-full bg-[#00A550] flex items-center justify-center flex-shrink-0">
          <Smartphone size={20} className="text-white" />
        </div>
        <div>
          <p className="font-semibold text-[var(--color-charcoal-900)] text-sm">Lipa na M-Pesa</p>
          <p className="text-xs text-[var(--color-muted)]">
            Pay securely via Safaricom M-Pesa STK Push
          </p>
        </div>
        <span className="ml-auto text-xs font-bold text-[#00A550] bg-[#00A550]/10 rounded-full px-2 py-0.5">
          SAFE
        </span>
      </div>

      {/* Phone input */}
      <div className="space-y-1.5">
        <label className="text-sm font-medium text-[var(--color-charcoal-700)]">
          M-Pesa Phone Number
        </label>
        <div className="flex gap-2">
          <div className="flex items-center gap-2 h-11 px-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-ivory-100)] text-sm text-[var(--color-charcoal-600)] flex-shrink-0">
            🇰🇪 +254
          </div>
          <input
            type="tel"
            value={phone}
            onChange={(e) => { setPhone(e.target.value); setError(""); }}
            placeholder="0712 345 678"
            maxLength={13}
            disabled={state !== "idle"}
            className={cn(
              "flex-1 h-11 px-4 text-sm rounded-[var(--radius-md)]",
              "border border-[var(--color-border)] bg-[var(--color-surface)]",
              "focus:outline-none focus:ring-2 focus:ring-[#00A550] focus:border-[#00A550]",
              "disabled:opacity-60",
              error && "border-red-400",
            )}
          />
        </div>
        {error && <p className="text-xs text-red-500">{error}</p>}
      </div>

      {/* Status messages */}
      {state === "initiating" && (
        <div className="flex items-center gap-2 text-sm text-[var(--color-charcoal-600)] p-3 bg-blue-50 rounded-[var(--radius-md)]">
          <Loader2 size={16} className="animate-spin text-blue-500" />
          Sending STK push to your phone…
        </div>
      )}
      {state === "waiting" && (
        <div className="p-4 bg-[#00A550]/5 border border-[#00A550]/30 rounded-[var(--radius-lg)] text-center space-y-2">
          <Loader2 size={24} className="mx-auto animate-spin text-[#00A550]" />
          <p className="text-sm font-medium text-[var(--color-charcoal-900)]">
            Check your phone!
          </p>
          <p className="text-xs text-[var(--color-muted)]">
            A payment prompt has been sent to {phone}. Enter your M-Pesa PIN to complete.
          </p>
        </div>
      )}

      {/* Pay button */}
      {state === "idle" && (
        <button
          onClick={initiatePayment}
          className="w-full h-12 rounded-[var(--radius-md)] bg-[#00A550] text-white font-semibold text-base hover:bg-[#008040] transition-colors"
        >
          Pay KES {amount.toLocaleString("en-KE")} via M-Pesa
        </button>
      )}

      <p className="text-center text-xs text-[var(--color-muted)]">
        🔒 256-bit encrypted · No card data stored · Powered by Safaricom
      </p>
    </div>
  );
}
