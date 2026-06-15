import Reveal from "./Reveal";

const inicialFeatures = [
  "Até 100 clientes",
  "Orçamentos ilimitados",
  "Ordens de Serviço",
  "Controle financeiro",
  "Envio pelo WhatsApp",
];

const proFeatures = [
  "Clientes ilimitados",
  "Tudo do plano Inicial",
  "Relatórios completos",
  "Fotos antes e depois",
  "Assinatura digital",
  "Campanhas de retorno",
];

export default function Plans() {
  return (
    <section id="planos" className="bg-white px-6 py-24 md:py-28">
      <div className="max-w-5xl mx-auto">
        <Reveal className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-[#111] leading-snug">
            Planos simples, sem surpresas
          </h2>
        </Reveal>

        <div className="max-w-[820px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Inicial */}
            <Reveal>
              <div className="card-hover border-2 border-[#e5e5e5] rounded-xl p-12 flex flex-col gap-6 h-full">
                <p className="text-[22px] font-bold text-[#111]">Inicial</p>
                <div className="flex items-baseline gap-0.5">
                  <span className="text-[17px] font-semibold text-[#666]">
                    R$&thinsp;
                  </span>
                  <span className="text-[52px] font-extrabold leading-none text-[#111]">
                    29
                  </span>
                  <span className="text-[17px] text-[#666]">,90/mês</span>
                </div>
                <ul className="flex flex-col gap-3 flex-1">
                  {inicialFeatures.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[16px]"
                    >
                      <span className="text-[#c0281a] font-bold shrink-0 mt-0.5">
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href="#cta-final"
                  className="block text-center border-2 border-black text-black font-semibold text-[17px] py-4 rounded-md hover:opacity-85 transition-opacity"
                >
                  Começar agora
                </a>
              </div>
            </Reveal>

            {/* Profissional */}
            <Reveal delay={120}>
              <div className="card-hover border-2 border-black rounded-xl p-12 flex flex-col gap-6 relative h-full">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-black text-white text-[13px] font-semibold px-5 py-1.5 rounded-full whitespace-nowrap tracking-wide">
                  Mais escolhido
                </div>
                <p className="text-[22px] font-bold text-[#111]">
                  Profissional
                </p>
                <div className="flex items-baseline gap-0.5">
                  <span className="text-[17px] font-semibold text-[#666]">
                    R$&thinsp;
                  </span>
                  <span className="text-[52px] font-extrabold leading-none text-[#111]">
                    59
                  </span>
                  <span className="text-[17px] text-[#666]">,90/mês</span>
                </div>
                <ul className="flex flex-col gap-3 flex-1">
                  {proFeatures.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[16px]"
                    >
                      <span className="text-[#c0281a] font-bold shrink-0 mt-0.5">
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href="#cta-final"
                  className="block text-center bg-[#c0281a] text-white font-semibold text-[17px] py-4 rounded-md hover:opacity-85 transition-opacity"
                >
                  Começar agora
                </a>
              </div>
            </Reveal>
          </div>

          <p className="text-center text-[15px] text-[#666] mt-8">
            Sem fidelidade. Cancele quando quiser.
          </p>
        </div>
      </div>
    </section>
  );
}
