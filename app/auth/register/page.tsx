"use client";
// ============================================
// CHARIO SAAS - Register Page
// /app/auth/register/page.tsx
// ============================================

import { useState }  from "react";
import Link           from "next/link";
import { useRouter }  from "next/navigation";
import { signIn }     from "next-auth/react";
import { Eye, EyeOff, Loader2, ShoppingBag, CheckCircle, AlertCircle, User, Store } from "lucide-react";
import { cn } from "@/lib/utils";

export default function RegisterPage() {
  const router = useRouter();

  const [step,       setStep]       = useState<1 | 2>(1);
  const [role,       setRole]       = useState<"BUYER" | "SELLER">("SELLER");
  const [name,       setName]       = useState("");
  const [email,      setEmail]      = useState("");
  const [password,   setPassword]   = useState("");
  const [showPass,   setShowPass]   = useState(false);
  const [loading,    setLoading]    = useState(false);
  const [gLoading,   setGLoading]   = useState(false);
  const [error,      setError]      = useState<string | null>(null);
  const [success,    setSuccess]    = useState(false);

  const passwordStrength = (): { label: string; color: string; width: string } => {
    if (password.length === 0)  return { label: "",       color: "bg-slate-200", width: "0%"   };
    if (password.length < 6)    return { label: "Faible", color: "bg-red-400",   width: "25%"  };
    if (password.length < 10)   return { label: "Moyen",  color: "bg-amber-400", width: "60%"  };
    return                             { label: "Fort",   color: "bg-green-400", width: "100%" };
  };
  const strength = passwordStrength();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) { setStep(2); return; }

    setLoading(true);
    setError(null);

    try {
      const res  = await fetch("/api/auth/register", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ name, email, password, role }),
      });
      const data = await res.json();

      if (!data.success) throw new Error(data.error);

      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de l'inscription");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setGLoading(true);
    await signIn("google", { callbackUrl: "/dashboard" });
  };

  if (success) {
    return (
      <div className="min-h-screen bg-surface-secondary flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-green-500" />
          </div>
          <h1 className="font-display text-2xl font-800 text-slate-900 mb-2">Compte créé ! 🎉</h1>
          <p className="text-slate-500 mb-6">
            Vérifiez votre boîte email pour activer votre compte.
          </p>
          <Link href="/auth/login" className="btn-primary">
            Se connecter
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-secondary flex items-center justify-center px-4 py-12">
      <div className="absolute inset-0 mesh-bg opacity-50 pointer-events-none" />
      <div className="relative w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center shadow-md">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-800 text-2xl text-slate-900">Chario</span>
          </Link>
        </div>

        {/* Card */}
        <div className="glass-card p-8">
          <div className="text-center mb-8">
            <h1 className="font-display text-2xl font-800 text-slate-900 mb-1">Créer un compte</h1>
            <p className="text-slate-500 text-sm">Commencez à vendre vos produits digitaux</p>
          </div>

          {/* Progress */}
          <div className="flex items-center gap-3 mb-8">
            {[1, 2].map((s) => (
              <div key={s} className={cn("flex-1 h-1.5 rounded-full transition-all", step >= s ? "bg-blue-600" : "bg-blue-100")} />
            ))}
          </div>

          {error && (
            <div className="flex items-start gap-3 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 mb-6 text-sm">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              {error}
            </div>
          )}

          {step === 1 ? (
            <>
              {/* Step 1 — Role Selection */}
              <div className="mb-6">
                <p className="text-sm font-700 text-slate-700 mb-3">Je veux…</p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: "SELLER", icon: Store, label: "Vendre",  desc: "Créer ma boutique et vendre des produits" },
                    { value: "BUYER",  icon: User,  label: "Acheter", desc: "Découvrir et acheter des produits digitaux" },
                  ].map(({ value, icon: Icon, label, desc }) => (
                    <button
                      key={value}
                      onClick={() => setRole(value as "BUYER" | "SELLER")}
                      className={cn(
                        "flex flex-col items-center gap-2 p-4 rounded-xl border-2 text-center transition-all",
                        role === value
                          ? "border-blue-500 bg-blue-50 shadow-sm"
                          : "border-blue-100 hover:border-blue-200"
                      )}
                    >
                      <div className={cn("w-9 h-9 rounded-lg flex items-center justify-center", role === value ? "bg-blue-600" : "bg-blue-50")}>
                        <Icon className={cn("w-4.5 h-4.5", role === value ? "text-white" : "text-blue-500")} />
                      </div>
                      <span className="font-display font-700 text-slate-800 text-sm">{label}</span>
                      <span className="text-[11px] text-slate-400 leading-tight">{desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Google */}
              <button onClick={handleGoogle} disabled={gLoading} className="w-full flex items-center justify-center gap-3 py-3 border-2 border-blue-100 rounded-xl text-slate-700 font-600 text-sm hover:border-blue-300 hover:bg-blue-50 transition-all mb-4 disabled:opacity-60">
                {gLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : (
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                )}
                Continuer avec Google
              </button>

              <div className="relative flex items-center gap-3 mb-4">
                <div className="flex-1 h-px bg-blue-100" />
                <span className="text-xs text-slate-400 font-medium">ou par email</span>
                <div className="flex-1 h-px bg-blue-100" />
              </div>

              <button onClick={() => setStep(2)} className="btn-primary w-full justify-center py-3.5">
                Continuer avec l&apos;email →
              </button>
            </>
          ) : (
            /* Step 2 — Email/Password Form */
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-600 text-slate-700 mb-1.5">Nom complet</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Mamadou Diallo" required className="input-base" />
              </div>
              <div>
                <label className="block text-sm font-600 text-slate-700 mb-1.5">Email</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="vous@exemple.com" required className="input-base" />
              </div>
              <div>
                <label className="block text-sm font-600 text-slate-700 mb-1.5">Mot de passe</label>
                <div className="relative">
                  <input type={showPass ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Min. 8 caractères" required minLength={8} className="input-base pr-10" />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {password && (
                  <div className="mt-2">
                    <div className="h-1 bg-blue-100 rounded-full overflow-hidden">
                      <div className={`h-full ${strength.color} rounded-full transition-all`} style={{ width: strength.width }} />
                    </div>
                    <p className="text-xs text-slate-400 mt-1">Sécurité : <span className="font-600">{strength.label}</span></p>
                  </div>
                )}
              </div>
              <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3.5 text-base disabled:opacity-60">
                {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Création…</> : "Créer mon compte"}
              </button>
              <button type="button" onClick={() => setStep(1)} className="w-full text-sm text-slate-400 hover:text-slate-600 transition-colors">
                ← Retour
              </button>
            </form>
          )}

          <p className="text-center text-sm text-slate-500 mt-6">
            Déjà un compte ?{" "}
            <Link href="/auth/login" className="text-blue-600 font-700 hover:text-blue-800">Se connecter</Link>
          </p>
        </div>

        <p className="text-center text-xs text-slate-400 mt-4">
          En créant un compte, vous acceptez nos{" "}
          <Link href="/terms" className="text-blue-500 hover:underline">CGU</Link> et{" "}
          <Link href="/privacy" className="text-blue-500 hover:underline">Politique de confidentialité</Link>.
        </p>
      </div>
    </div>
  );
}
