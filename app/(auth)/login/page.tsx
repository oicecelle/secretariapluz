"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Zap, Mail, Lock } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const supabase = createClient();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { data, error: signInErr } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInErr) {
        throw signInErr;
      }

      if (data.session) {
        router.push("/app/agenda");
        router.refresh();
      }
    } catch (err: any) {
      setError(err.message || "E-mail ou senha incorretos.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white border border-[#E8E8E5] rounded-[8px] p-8 shadow-sm space-y-6">
      {/* Logo e Título */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center space-x-1.5 font-sans">
          <Zap className="w-5 h-5 text-[#2B6CB0] fill-[#2B6CB0]/15" />
          <span className="text-base font-bold tracking-tight text-[#1A1A1A]">
            Secretária <span className="text-[#2B6CB0]">Pluz</span>
          </span>
        </div>
        <p className="text-xs text-[#6B6B6B]">
          Entre com as suas credenciais para gerenciar a clínica
        </p>
      </div>

      {/* Formulário */}
      <form onSubmit={handleLogin} className="space-y-4">
        <Input
          label="E-mail"
          type="email"
          required
          placeholder="seu@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          icon={<Mail className="w-4 h-4" />}
        />

        <Input
          label="Senha"
          type="password"
          required
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          icon={<Lock className="w-4 h-4" />}
        />

        {error && (
          <div className="text-xs text-[#DC2626] font-medium bg-red-50 border border-red-100 rounded-[6px] p-2.5">
            {error}
          </div>
        )}

        <Button
          type="submit"
          variant="primary"
          className="w-full text-xs py-2.5"
          isLoading={loading}
        >
          Entrar na Plataforma
        </Button>
      </form>

      {/* Rodapé / Registro */}
      <div className="text-center text-xs text-[#6B6B6B] border-t border-[#E8E8E5] pt-4">
        <span>Não tem uma conta? </span>
        <Link href="/register" className="text-[#2B6CB0] font-semibold hover:underline">
          Cadastre-se
        </Link>
      </div>
    </div>
  );
}
