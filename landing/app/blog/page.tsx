"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArrowRight, Calendar, User, Clock } from "lucide-react";
import Link from "next/link";

export default function BlogPage() {
  const posts = [
    {
      title: "Como reduzir faltas de pacientes em clínicas de estética em até 38%",
      desc: "Descubra como o envio estratégico de lembretes e confirmações via WhatsApp pode encher sua agenda e reduzir a ociosidade da equipe.",
      date: "02 Jun 2026",
      author: "Beatriz M.",
      readTime: "5 min",
      imageText: "Agenda Cheia",
    },
    {
      title: "5 estratégias de conversão de leads no WhatsApp para clínicas",
      desc: "Entenda a jornada do lead comercial desde o primeiro clique no anúncio do Instagram até o agendamento do procedimento estético.",
      date: "28 Mai 2026",
      author: "Ricardo A.",
      readTime: "7 min",
      imageText: "WhatsApp CRM",
    },
    {
      title: "Prontuário de papel vs digital: O que diz a LGPD e o CFM?",
      desc: "Saiba quais são as exigências legais para armazenamento de prontuários eletrônicos e assinatura digital de fichas e termos.",
      date: "15 Mai 2026",
      author: "Dra. Mariana R.",
      readTime: "9 min",
      imageText: "LGPD Médica",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white text-[#1A1A1A]">
      <Navbar />

      <main className="flex-grow pt-24 pb-20">
        {/* Cabeçalho */}
        <section className="bg-[#F8F8F6] border-b border-[#E5E7EB] py-16 text-center">
          <div className="max-w-4xl mx-auto px-6 space-y-4">
            <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/5 px-3 py-1 rounded-full border border-accent/10">
              Blog da Pluz Tech
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
              Conteúdo e Dicas de Gestão Clínica
            </h1>
            <p className="text-sm text-text-muted max-w-xl mx-auto leading-relaxed">
              Artigos, estratégias e guias práticos sobre conversão de leads, automações e produtividade para a área de saúde e estética.
            </p>
          </div>
        </section>

        {/* Listagem de Posts */}
        <section className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {posts.map((post, idx) => (
              <article
                key={idx}
                className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all hover:border-[#D1D5DB] flex flex-col justify-between"
              >
                <div>
                  {/* Placeholder de imagem com visual Notion */}
                  <div className="bg-[#1A1A2E] text-white/40 h-48 flex items-center justify-center font-bold text-xs select-none">
                    [ {post.imageText} ]
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="flex items-center space-x-4 text-[10px] text-text-muted font-semibold uppercase">
                      <span className="flex items-center space-x-1">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{post.date}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{post.readTime}</span>
                      </span>
                    </div>

                    <h3 className="text-sm md:text-base font-extrabold text-[#1A1A1A] hover:text-accent transition-colors leading-tight">
                      <Link href={`/blog/${idx}`}>{post.title}</Link>
                    </h3>
                    <p className="text-xs text-text-muted leading-relaxed">
                      {post.desc}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-[#E5E7EB] flex items-center justify-between text-xs">
                  <span className="text-text-muted flex items-center space-x-1">
                    <User className="w-3.5 h-3.5" />
                    <span>Por {post.author}</span>
                  </span>
                  <Link href={`/blog/${idx}`} className="text-[#0F3460] hover:text-accent font-bold flex items-center space-x-0.5">
                    <span>Ler Artigo</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Newsletter Box */}
        <section className="max-w-4xl mx-auto px-6 py-12 bg-[#F8F8F6] border border-[#E5E7EB] rounded-2xl text-center space-y-6">
          <h3 className="text-lg font-bold">Fique por dentro das novidades</h3>
          <p className="text-xs text-text-muted max-w-md mx-auto leading-relaxed">
            Receba mensalmente nossos melhores conteúdos, atualizações da plataforma e hacks de conversão comercial. Sem spam.
          </p>
          <div className="flex flex-col sm:flex-row max-w-md mx-auto gap-2">
            <input
              type="email"
              placeholder="Digite seu melhor e-mail"
              className="flex-1 px-4 py-2 border border-[#E5E7EB] rounded-lg text-xs bg-white focus:outline-none focus:border-accent"
              required
            />
            <button className="bg-primary hover:bg-primary/95 text-white font-bold px-6 py-2 rounded-lg text-xs transition-colors cursor-pointer">
              Inscrever
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
