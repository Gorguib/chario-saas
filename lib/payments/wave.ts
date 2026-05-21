// ============================================
// CHARIO SAAS - Wave Payment Integration
// Sénégal / Côte d'Ivoire
// ============================================

import type { WavePaymentPayload, WavePaymentResponse } from "@/types";

const WAVE_BASE_URL = "https://api.wave.com/v1";

// ---- Create Wave Checkout Session ----
export async function createWaveCheckout(opts: {
  amount:       number;
  currency:     string;
  orderId:      string;
  successUrl:   string;
  errorUrl:     string;
  webhookUrl:   string;
}): Promise<WavePaymentResponse> {
  const payload: WavePaymentPayload = {
    amount:               opts.amount,
    currency:             opts.currency || "XOF",
    error_url:            opts.errorUrl,
    success_url:          opts.successUrl,
    checkout_status_url:  opts.webhookUrl,
    client_reference:     opts.orderId,
  };

  const response = await fetch(`${WAVE_BASE_URL}/checkout/sessions`, {
    method: "POST",
    headers: {
      "Content-Type":  "application/json",
      "Authorization": `Bearer ${process.env.WAVE_API_KEY}`,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(`Wave API Error: ${err.message || response.statusText}`);
  }

  return response.json() as Promise<WavePaymentResponse>;
}

// ---- Check Wave Session Status ----
export async function getWaveCheckoutStatus(sessionId: string): Promise<{
  status:           string;
  client_reference: string;
  amount:           string;
  currency:         string;
}> {
  const response = await fetch(`${WAVE_BASE_URL}/checkout/sessions/${sessionId}`, {
    headers: {
      "Authorization": `Bearer ${process.env.WAVE_API_KEY}`,
    },
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(`Wave API Error: ${err.message || response.statusText}`);
  }

  return response.json();
}

// ---- Verify Wave Webhook Signature ----
export function verifyWaveWebhook(
  payload:   string,
  signature: string
): boolean {
  const crypto = require("crypto") as typeof import("crypto");
  const expected = crypto
    .createHmac("sha256", process.env.WAVE_WEBHOOK_SECRET!)
    .update(payload)
    .digest("hex");
  return `sha256=${expected}` === signature;
}

// ---- Wave Checkout Status Handler ----
export function isWavePaymentSuccess(status: string): boolean {
  return status === "complete";
}
