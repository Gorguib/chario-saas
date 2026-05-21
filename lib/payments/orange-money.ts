// ============================================
// CHARIO SAAS - Orange Money Integration
// Afrique de l'Ouest / Centrale
// ============================================

import type { OrangeMoneyPayload } from "@/types";

const ORANGE_BASE_URL =
  process.env.NEXT_PUBLIC_ORANGE_MONEY_BASE_URL ||
  "https://api.orange.com/orange-money-webpay/dev/v1";

// ---- Get Orange Money OAuth Token ----
async function getOrangeToken(): Promise<string> {
  const credentials = Buffer.from(
    `${process.env.ORANGE_MONEY_CLIENT_ID}:${process.env.ORANGE_MONEY_CLIENT_SECRET}`
  ).toString("base64");

  const response = await fetch("https://api.orange.com/oauth/v3/token", {
    method: "POST",
    headers: {
      "Content-Type":  "application/x-www-form-urlencoded",
      "Authorization": `Basic ${credentials}`,
    },
    body: "grant_type=client_credentials",
  });

  if (!response.ok) {
    throw new Error("Impossible d'obtenir le token Orange Money");
  }

  const data = await response.json();
  return data.access_token as string;
}

// ---- Initiate Orange Money Payment ----
export async function initiateOrangeMoneyPayment(opts: {
  amount:     number;
  currency:   string;
  orderId:    string;
  returnUrl:  string;
  cancelUrl:  string;
  notifUrl:   string;
  reference:  string;
}): Promise<{ payment_url: string; pay_token: string }> {
  const token = await getOrangeToken();

  const payload: OrangeMoneyPayload = {
    merchant_key: process.env.ORANGE_MONEY_MERCHANT_KEY!,
    currency:     opts.currency || "OUV",
    order_id:     opts.orderId,
    amount:       opts.amount,
    return_url:   opts.returnUrl,
    cancel_url:   opts.cancelUrl,
    notif_url:    opts.notifUrl,
    lang:         "fr",
    reference:    opts.reference,
  };

  const response = await fetch(`${ORANGE_BASE_URL}/webpayment`, {
    method: "POST",
    headers: {
      "Content-Type":  "application/json",
      "Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(`Orange Money Error: ${JSON.stringify(err)}`);
  }

  const data = await response.json();
  return {
    payment_url: data.payment_url as string,
    pay_token:   data.pay_token   as string,
  };
}

// ---- Check Orange Money Transaction Status ----
export async function checkOrangeMoneyStatus(payToken: string): Promise<{
  status:   string;
  order_id: string;
  amount:   number;
}> {
  const token = await getOrangeToken();

  const response = await fetch(
    `${ORANGE_BASE_URL}/transactionstatus?order_id=${payToken}`,
    {
      headers: {
        "Authorization": `Bearer ${token}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Impossible de vérifier le statut Orange Money");
  }

  return response.json();
}

// ---- Orange Money Country Codes ----
export const ORANGE_MONEY_COUNTRIES = [
  { code: "SN", name: "Sénégal",         currency: "XOF" },
  { code: "CI", name: "Côte d'Ivoire",   currency: "XOF" },
  { code: "CM", name: "Cameroun",        currency: "XAF" },
  { code: "ML", name: "Mali",            currency: "XOF" },
  { code: "BF", name: "Burkina Faso",    currency: "XOF" },
  { code: "GN", name: "Guinée",          currency: "GNF" },
  { code: "MG", name: "Madagascar",      currency: "MGA" },
];
