"use client";

import { useState } from "react";
import Link from "next/link";
import { LogIn } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const raw = localStorage.getItem("rocketprint-accounts");
    const accounts = raw ? JSON.parse(raw) : [];
    const account = accounts.find((item: { email: string; password: string }) => item.email === email.toLowerCase() && item.password === password);

    if (!account) {
      setMessage("Adresse e-mail ou mot de passe incorrect.");
      return;
    }

    localStorage.setItem("rocketprint-session", JSON.stringify({ name: account.name, email: account.email, role: account.role }));
    localStorage.setItem("rocketprint-profile", JSON.stringify({ name: account.name, email: account.email }));
    setMessage("Connexion réussie. Vous pouvez ouvrir votre profil.");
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
        <p className="mt-6 text-center text-sm text-foreground/55">Pas encore de compte ? <Link href="/register" className="font-bold text-orange-400">Créer un compte</Link></p>
      </div>
    </div>
  );
}
