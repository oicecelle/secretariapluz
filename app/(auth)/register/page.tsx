"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Zap, Mail, Lock, User, Building2 } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const supabase = createClient();

  const [name, setName] = useState("");
  const [clinicName, setClinicName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      // 1. Criar usuário no Supabase Auth
      const { data, error: signUpErr } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name,
          },
        },
      });

      if (signUpErr) {
        throw signUpErr;
      }

      if (data.user) {
        // 2. Chamar a API ou criar clínica e clinic_user via triggers/procedures do banco
        // Para simplificar a inicialização nesta Fase 1:
        // Cadastramos a clínica e associamos o usuário na tabela clinic_users
        const { data: clinicData, error: clinicErr } = await supabase
          .from("clinics")
          .insert([
            {
              name: clinicName,
              slug: clinicName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, ""),
            },
          ])
          .select()
          .single();

        if (clinicErr) {
          throw clinicErr;
        }

        const { error: cUserErr } = await supabase.from("clinic_users").insert([
          {
            clinic_id: clinicData.id,
            user_id: data.user.id,
            role: "owner",
            name: name,
            email: email,
          },
        ]);

        if (cUserErr) {
          throw cUserErr;
        }

        setSuccess("Conta criada com sucesso! Redirecionando...");
        setTimeout(() => {
          router.push("/app/agenda");
          router.refresh();
        }, 1500);
      }
    } catch (err: any) {
      setError(err.message || "Erro ao realizar o cadastro. Tente novamente.");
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
          Crie a sua conta e comece a gerenciar a sua clínica
        </p>
      </div>

      {/* Formulário */}
      <form onSubmit={handleRegister} className="space-y-4">
        <Input
          label="Nome Completo"
          type="text"
          required
          placeholder="Seu nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
          icon={<User className="w-4 h-4" />}
        />

        <Input
          label="Nome da Clínica"
          type="text"
          required
          placeholder="Ex: Clínica Pluz"
          value={clinicName}
          onChange={(e) => setClinicName(e.target.value)}
          icon={<Building2 className="w-4 h-4" />}
        />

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
          placeholder="Mínimo 6 caracteres"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          icon={<Lock className="w-4 h-4" />}
        />

        {error && (
          <div className="text-xs text-[#DC2626] font-medium bg-red-50 border border-red-100 rounded-[6px] p-2.5">
            {error}
          </div>
        )}

        {success && (
          <div className="text-xs text-[#16A34A] font-medium bg-green-50 border border-green-100 rounded-[6px] p-2.5">
            {success}
          </div>
        )}

        <Button
          type="submit"
          variant="primary"
          className="w-full text-xs py-2.5"
          isLoading={loading}
        >
          Criar Minha Conta
        </Button>
      </form>

      {/* Rodapé / Login */}
      <div className="text-center text-xs text-[#6B6B6B] border-t border-[#E8E8E5] pt-4">
        <span>Já possui uma conta? </span>
        <Link href="/login" className="text-[#2B6CB0] font-semibold hover:underline">
          Faça login
        </Link>
      </div>
    </div>
  );
}
