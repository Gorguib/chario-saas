// ============================================
// CHARIO SAAS - Free Money / Expresso Integration
// Sénégal
// ============================================

import type { FreeMoneyPayload } from "@/types";
import * as crypto from "crypto";

const FREE_MONEY_BASE_URL = "https://api.free.sn/payment/v1";

// ---- Generate Free Money Signature ----
function generateSignature(data: Record<string, string | number>, secretKey: string): string {
  const sortedKeys   = Object.keys(data).sort();
  const queryString  = sortedKeys.map((k) => `${k}=${data[k]}`).join("&");
  return crypto
    .createHmac("sha256", secretKey)
    .update(queryString)
    .digest("hex");
}

// ---- Initiate Free Money Payment ----
export async function initiateFreeMoneyPayment(opts: {
  amount:      number;
  phone:       string;
  orderId:     string;
  callbackUrl: string;
  description?: string;
}): Promise<{ transaction_id: string; status: string; redirect_url?: string }> {
  const payload: FreeMoneyPayload = {
    amount:      opts.amount,
    phone:       opts.phone,
    reference:   opts.orderId,
    callback_url: opts.callbackUrl,
    description: opts.description || "Achat Chario",
  };

  const signatureData: Record<string, string | number> = {
    merchant_id: process.env.FREE_MONEY_MERCHANT_ID!,
    amount:      opts.amount,
    reference:   opts.orderId,
  };
  const signature = generateSignature(signatureData, process.env.FREE_MONEY_SECRET_KEY!);

  const response = await fetch(`${FREE_MONEY_BASE_URL}/initiate`, {
    method: "POST",
    headers: {
      "Content-Type":  "application/json",
      "X-Api-Key":     process.env.FREE_MONEY_API_KEY!,
      "X-Merchant-Id": process.env.FREE_MONEY_MERCHANT_ID!,
      "X-Signature":   signature,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(`Free Money Error: ${JSON.stringify(err)}`);
  }

  return response.json();
}

// ---- Check Free Money Transaction Status ----
export async function checkFreeMoneyStatus(transactionId: string): Promise<{
  status:    string;
  reference: string;
  amount:    number;
  phone:     string;
}> {
  const response = await fetch(
    `${FREE_MONEY_BASE_URL}/status/${transactionId}`,
    {
      headers: {
        "X-Api-Key":     process.env.FREE_MONEY_API_KEY!,
        "X-Merchant-Id": process.env.FREE_MONEY_MERCHANT_ID!,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Impossible de vérifier le statut Free Money");
  }

  return response.json();
}

// ---- Verify Free Money Webhook ----
export function verifyFreeMoneyWebhook(
  payload:   Record<string, string | number>,
  receivedSignature: string
): boolean {
  const expected = generateSignature(payload, process.env.FREE_MONEY_SECRET_KEY!);
  return expected === receivedSignature;
}

// ---- Free Money Supported Countries ----
export const FREE_MONEY_COUNTRIES = [
  { code: "SN", name: "Sénégal", currency: "XOF", prefix: "+221" },
];

// ---- Format Senegalese Phone Number ----
export function formatSenegalPhone(phone: string): string {
  const cleaned = phone.replace(/\D/g, "");
  if (cleaned.startsWith("221")) return `+${cleaned}`;
  if (cleaned.length === 9)     return `+221${cleaned}`;
  return phone;
}
