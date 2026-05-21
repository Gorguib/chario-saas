// ============================================
// CHARIO SAAS - Email Service (Nodemailer)
// ============================================

import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host:   process.env.SMTP_HOST,
  port:   Number(process.env.SMTP_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME || "Chario";
const APP_URL  = process.env.NEXT_PUBLIC_APP_URL  || "http://localhost:3000";
const FROM     = process.env.EMAIL_FROM            || "noreply@chario.com";

// ---- Base Email Template ----
function baseTemplate(content: string): string {
  return `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>${APP_NAME}</title>
</head>
<body style="margin:0;padding:0;background:#f8faff;font-family:'Helvetica Neue',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f8faff;padding:40px 0;">
    <tr>
      <td align="center">
        <table width="560" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(37,99,235,0.08);">
          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,#2563eb 0%,#3b82f6 100%);padding:32px 40px;text-align:center;">
              <h1 style="margin:0;color:#ffffff;font-size:28px;font-weight:700;letter-spacing:-0.5px;">${APP_NAME}</h1>
              <p style="margin:4px 0 0;color:rgba(255,255,255,0.8);font-size:13px;">Plateforme de vente digitale</p>
            </td>
          </tr>
          <!-- Content -->
          <tr>
            <td style="padding:40px;">
              ${content}
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="background:#eff6ff;padding:24px 40px;text-align:center;border-top:1px solid #dbeafe;">
              <p style="margin:0;color:#93c5fd;font-size:12px;">© ${new Date().getFullYear()} ${APP_NAME}. Tous droits réservés.</p>
              <p style="margin:8px 0 0;color:#bfdbfe;font-size:11px;">
                <a href="${APP_URL}" style="color:#3b82f6;text-decoration:none;">${APP_URL}</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

// ---- Send Order Confirmation + Download Link ----
export async function sendOrderConfirmation(opts: {
  to:           string;
  buyerName:    string;
  productTitle: string;
  downloadUrl:  string;
  orderId:      string;
  amount:       string;
}) {
  const content = `
    <h2 style="margin:0 0 8px;color:#1e40af;font-size:22px;">Merci pour votre achat ! 🎉</h2>
    <p style="color:#64748b;margin:0 0 24px;">Bonjour <strong>${opts.buyerName}</strong>, votre commande a été confirmée.</p>
    <div style="background:#eff6ff;border-radius:12px;padding:24px;margin:0 0 24px;">
      <p style="margin:0 0 8px;font-size:13px;color:#93c5fd;text-transform:uppercase;letter-spacing:1px;">Produit acheté</p>
      <p style="margin:0;font-size:18px;font-weight:600;color:#1e40af;">${opts.productTitle}</p>
      <p style="margin:8px 0 0;color:#3b82f6;font-size:16px;font-weight:700;">${opts.amount}</p>
    </div>
    <p style="color:#64748b;margin:0 0 16px;">Téléchargez votre produit en cliquant sur le bouton ci-dessous. Ce lien est valable 48h et limité à 3 téléchargements.</p>
    <div style="text-align:center;margin:32px 0;">
      <a href="${opts.downloadUrl}" style="background:linear-gradient(135deg,#2563eb,#3b82f6);color:#ffffff;text-decoration:none;padding:14px 36px;border-radius:10px;font-weight:600;font-size:15px;display:inline-block;">
        ⬇️ Télécharger maintenant
      </a>
    </div>
    <p style="color:#94a3b8;font-size:12px;margin:0;">Référence commande : <code style="background:#f1f5f9;padding:2px 6px;border-radius:4px;">${opts.orderId}</code></p>
  `;
  await transporter.sendMail({
    from:    `${APP_NAME} <${FROM}>`,
    to:      opts.to,
    subject: `✅ Votre achat : ${opts.productTitle}`,
    html:    baseTemplate(content),
  });
}

// ---- Send Email Verification ----
export async function sendEmailVerification(opts: {
  to:    string;
  name:  string;
  token: string;
}) {
  const verifyUrl = `${APP_URL}/auth/verify?token=${opts.token}`;
  const content   = `
    <h2 style="margin:0 0 8px;color:#1e40af;">Vérifiez votre email ✉️</h2>
    <p style="color:#64748b;margin:0 0 24px;">Bonjour <strong>${opts.name}</strong>, cliquez sur le bouton ci-dessous pour activer votre compte.</p>
    <div style="text-align:center;margin:32px 0;">
      <a href="${verifyUrl}" style="background:linear-gradient(135deg,#2563eb,#3b82f6);color:#ffffff;text-decoration:none;padding:14px 36px;border-radius:10px;font-weight:600;font-size:15px;display:inline-block;">
        Vérifier mon email
      </a>
    </div>
    <p style="color:#94a3b8;font-size:12px;">Ce lien expire dans 24h. Si vous n'avez pas créé de compte, ignorez cet email.</p>
  `;
  await transporter.sendMail({
    from:    `${APP_NAME} <${FROM}>`,
    to:      opts.to,
    subject: `Vérifiez votre compte ${APP_NAME}`,
    html:    baseTemplate(content),
  });
}

// ---- Send Password Reset ----
export async function sendPasswordReset(opts: {
  to:    string;
  name:  string;
  token: string;
}) {
  const resetUrl = `${APP_URL}/auth/reset-password?token=${opts.token}`;
  const content  = `
    <h2 style="margin:0 0 8px;color:#1e40af;">Réinitialisation du mot de passe 🔐</h2>
    <p style="color:#64748b;margin:0 0 24px;">Bonjour <strong>${opts.name}</strong>, vous avez demandé à réinitialiser votre mot de passe.</p>
    <div style="text-align:center;margin:32px 0;">
      <a href="${resetUrl}" style="background:linear-gradient(135deg,#2563eb,#3b82f6);color:#ffffff;text-decoration:none;padding:14px 36px;border-radius:10px;font-weight:600;font-size:15px;display:inline-block;">
        Réinitialiser mon mot de passe
      </a>
    </div>
    <p style="color:#94a3b8;font-size:12px;">Ce lien expire dans 1h. Si vous n'avez pas fait cette demande, ignorez cet email.</p>
  `;
  await transporter.sendMail({
    from:    `${APP_NAME} <${FROM}>`,
    to:      opts.to,
    subject: `Réinitialisation de votre mot de passe ${APP_NAME}`,
    html:    baseTemplate(content),
  });
}

// ---- Send Welcome Email ----
export async function sendWelcomeEmail(opts: { to: string; name: string }) {
  const content = `
    <h2 style="margin:0 0 8px;color:#1e40af;">Bienvenue sur ${APP_NAME} ! 🚀</h2>
    <p style="color:#64748b;margin:0 0 24px;">Bonjour <strong>${opts.name}</strong>, votre compte est maintenant actif.</p>
    <p style="color:#64748b;margin:0 0 16px;">Commencez dès maintenant à vendre vos produits digitaux et atteindre vos clients partout en Afrique et dans le monde.</p>
    <div style="text-align:center;margin:32px 0;">
      <a href="${APP_URL}/dashboard" style="background:linear-gradient(135deg,#2563eb,#3b82f6);color:#ffffff;text-decoration:none;padding:14px 36px;border-radius:10px;font-weight:600;font-size:15px;display:inline-block;">
        Accéder à mon dashboard
      </a>
    </div>
  `;
  await transporter.sendMail({
    from:    `${APP_NAME} <${FROM}>`,
    to:      opts.to,
    subject: `Bienvenue sur ${APP_NAME} 🎉`,
    html:    baseTemplate(content),
  });
}
