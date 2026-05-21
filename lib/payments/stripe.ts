// ============================================
// CHARIO SAAS - Stripe Payment Integration
// ============================================

import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-06-20",
  typescript:  true,
});

// ---- Create Stripe Checkout Session ----
export async function createStripeCheckout(opts: {
  productId:     string;
  productTitle:  string;
  productCover:  string | null;
  price:         number;
  currency:      string;
  buyerEmail:    string;
  orderId:       string;
  successUrl:    string;
  cancelUrl:     string;
  affiliateCode?: string;
}): Promise<Stripe.Checkout.Session> {
  const stripeCurrency = opts.currency === "XOF" || opts.currency === "XAF"
    ? "eur"
    : opts.currency.toLowerCase();

  // Convert XOF/XAF to EUR for Stripe (approx rate)
  let unitAmount = Math.round(opts.price * 100);
  if (opts.currency === "XOF" || opts.currency === "XAF") {
    unitAmount = Math.round((opts.price / 655.96) * 100);
  }

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: [
      {
        price_data: {
          currency:     stripeCurrency,
          unit_amount:  unitAmount,
          product_data: {
            name:   opts.productTitle,
            images: opts.productCover ? [opts.productCover] : [],
          },
        },
        quantity: 1,
      },
    ],
    mode:          "payment",
    success_url:   opts.successUrl,
    cancel_url:    opts.cancelUrl,
    customer_email: opts.buyerEmail,
    metadata: {
      orderId:       opts.orderId,
      productId:     opts.productId,
      affiliateCode: opts.affiliateCode || "",
    },
  });

  return session;
}

// ---- Construct Stripe Webhook Event ----
export function constructStripeEvent(
  payload:   string | Buffer,
  signature: string
): Stripe.Event {
  return stripe.webhooks.constructEvent(
    payload,
    signature,
    process.env.STRIPE_WEBHOOK_SECRET!
  );
}

// ---- Create Stripe Connect Account (for seller payouts) ----
export async function createStripeConnectAccount(email: string): Promise<string> {
  const account = await stripe.accounts.create({
    type:  "express",
    email,
    capabilities: {
      card_payments: { requested: true },
      transfers:     { requested: true },
    },
  });
  return account.id;
}

// ---- Create Stripe Account Link for Onboarding ----
export async function createStripeAccountLink(
  accountId:  string,
  refreshUrl: string,
  returnUrl:  string
): Promise<string> {
  const link = await stripe.accountLinks.create({
    account:     accountId,
    refresh_url: refreshUrl,
    return_url:  returnUrl,
    type:        "account_onboarding",
  });
  return link.url;
}
