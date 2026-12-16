"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LogIn } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const raw = localStorage.getItem("rocketprint-accounts");
    const accounts = raw ? JSON.parse(raw) : [];
    const testAccounts = [
      { name: "Administrateur Test", email: "admin@rocketprint.fr", password: "Admin123!", role: "ADMIN" },
      { name: "Client Test", email: "client@rocketprint.fr", password: "Client123!", role: "USER" },
    ];

    testAccounts.forEach((testAccount) => {
      if (!accounts.some((account: { email: string }) => account.email === testAccount.email)) accounts.push(testAccount);
    });
    localStorage.setItem("rocketprint-accounts", JSON.stringify(accounts));
  }, []);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const attempts = Number(sessionStorage.getItem("rocketprint-login-attempts") || "0");
    if (attempts >= 5) {
      setMessage("Compte temporairement verrouillé après plusieurs échecs.");
      return;
    }

    const raw = localStorage.getItem("rocketprint-accounts");
    const accounts = raw ? JSON.parse(raw) : [];
    const account = accounts.find((item: { email: string; password: string }) => item.email === email.toLowerCase() && item.password === password);

    if (!account) {
      sessionStorage.setItem("rocketprint-login-attempts", String(attempts + 1));
      setMessage("Adresse e-mail ou mot de passe incorrect.");
      return;
    }

    sessionStorage.removeItem("rocketprint-login-attempts");
    localStorage.setItem("rocketprint-session", JSON.stringify({ name: account.name, email: account.email, role: account.role }));
    localStorage.setItem("rocketprint-profile", JSON.stringify({ name: account.name, email: account.email }));
    setMessage("Connexion réussie.");
    router.push(account.role === "ADMIN" ? "/admin" : "/profil");
  }

  return (
    <div className="container mx-auto px-4 py-14 md:py-20">
      <div className="mx-auto max-w-md rounded-lg border border-card-border bg-card-bg p-6 shadow-2xl md:p-8">
        <span className="lesson-icon"><LogIn size={22} /></span>
        <p className="section-kicker mt-6">Espace membre</p>
        <h1 className="text-3xl font-black">Connexion</h1>
        <form onSubmit={submit} className="mt-6 space-y-5">
          <label className="auth-label">Adresse e-mail<input className="auth-input" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
          <label className="auth-label">Mot de passe<input className="auth-input" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required /></label>
          {message && <p className="text-sm font-bold text-orange-400">{message}</p>}
          <button type="submit" className="primary-button w-full justify-center">Se connecter</button>
        </form>
        <div className="mt-6 rounded-lg border border-card-border bg-surface-accent p-4 text-xs text-foreground/60">
          <p className="font-black uppercase tracking-wider text-foreground/80">Comptes de démonstration</p>
          <p className="mt-2">Admin : <strong>admin@rocketprint.fr</strong> / <strong>Admin123!</strong></p>
          <p className="mt-1">Client : <strong>client@rocketprint.fr</strong> / <strong>Client123!</strong></p>
        </div>
        <p className="mt-6 text-center text-sm text-foreground/55">Pas encore de compte ? <Link href="/register" className="font-bold text-orange-400">Créer un compte</Link></p>
      </div>
    </div>
  );
}
