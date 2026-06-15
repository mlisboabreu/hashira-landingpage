"use client";

import { useState } from "react";
import Reveal from "./Reveal";

const items = [
  {
    q: "Funciona no celular?",
    a: "Sim. O Hashira funciona no celular, no tablet e no computador. Você acessa pelo navegador, sem precisar instalar nada.",
  },
  {
    q: "É difícil de usar?",
    a: "Não. O sistema foi criado para ser simples. Se você usa WhatsApp, você consegue usar o Hashira. E se tiver dúvida, nossa equipe te ajuda.",
  },
  {
    q: "Posso testar antes de pagar?",
    a: "Sim. Você tem 14 dias grátis para testar tudo, sem precisar informar cartão de crédito.",
  },
  {
    q: "Posso cancelar quando quiser?",
    a: "Sim. Não há fidelidade nem multa. Você cancela quando quiser, direto pelo sistema, em menos de um minuto.",
  },
  {
    q: "Meus dados ficam seguros?",
    a: "Sim. Seus dados ficam protegidos em servidores seguros e você pode exportar tudo a qualquer momento. Seguimos as regras da LGPD.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-[#f7f7f5] px-6 py-24 md:py-28">
      <div className="max-w-[720px] mx-auto">
        <Reveal className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-[#111] leading-snug">
            Perguntas frequentes
          </h2>
        </Reveal>

        <div className="flex flex-col gap-1.5">
          {items.map((item, i) => (
            <Reveal key={i} delay={i * 80}>
              <div className="bg-white border border-[#e5e5e5] rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  aria-expanded={open === i}
                  className="w-full flex justify-between items-center gap-4 px-7 py-6 text-left font-semibold text-[18px] text-[#111] cursor-pointer"
                >
                  <span>{item.q}</span>
                  <svg
                    className={`shrink-0 w-5 h-5 text-[#666] transition-transform duration-200 ${
                      open === i ? "rotate-180" : ""
                    }`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
                {open === i && (
                  <div className="px-7 pb-6 text-[17px] text-[#666] leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
