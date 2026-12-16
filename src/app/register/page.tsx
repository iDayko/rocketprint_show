"use client";

import { useState } from "react";
import Link from "next/link";
import { UserPlus } from "lucide-react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");


  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password.length < 6) {
      setMessage("Le mot de passe doit contenir au moins 6 caractères.");
      return;
    }

    const raw = localStorage.getItem("rocketprint-accounts");
    const accounts = raw ? JSON.parse(raw) : [];
    if (accounts.some((account: { email: string }) => account.email.toLowerCase() === email.toLowerCase())) {
      setMessage("Un compte existe déjà avec cette adresse e-mail.");
      return;
    }

    accounts.push({ name, email: email.toLowerCase(), password, role: "USER" });
    localStorage.setItem("rocketprint-accounts", JSON.stringify(accounts));
    localStorage.setItem("rocketprint-session", JSON.stringify({ name, email: email.toLowerCase(), role: "USER" }));
    localStorage.setItem("rocketprint-profile", JSON.stringify({ name, email: email.toLowerCase() }));
    setMessage("Compte créé. Vous pouvez accéder à votre profil.");
  }

  return (
    <div className="container mx-auto px-4 py-14 md:py-20">
      <div className="mx-auto max-w-md rounded-lg border border-card-border bg-card-bg p-6 shadow-2xl md:p-8">
        <span className="lesson-icon"><UserPlus size={22} /></span>
        <p className="section-kicker mt-6">Nouvel utilisateur</p>
        <h1 className="text-3xl font-black">Créer mon compte</h1>
        <form onSubmit={submit} className="mt-6 space-y-5">
          <label className="auth-label">Nom complet<input className="auth-input" value={name} onChange={(event) => setName(event.target.value)} required /></label>
          <label className="auth-label">Adresse e-mail<input className="auth-input" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
          <label className="auth-label">Mot de passe<input className="auth-input" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required /></label>
          {message && <p className="text-sm font-bold text-orange-400">{message}</p>}
          <button type="submit" className="primary-button w-full justify-center">Créer mon compte</button>
        </form>
        <p className="mt-6 text-center text-sm text-foreground/55">Déjà un compte ? <Link href="/login" className="font-bold text-orange-400">Se connecter</Link></p>
      </div>
    </div>
  );
}
