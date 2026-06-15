import Reveal from "./Reveal";

const features = [
  {
    numeral: "一",
    title: "Clientes",
    description:
      "Guarde os dados e o histórico completo de cada cliente. Encontre qualquer informação em segundos.",
  },
  {
    numeral: "二",
    title: "Orçamentos",
    description:
      "Crie em segundos e envie pelo WhatsApp. O cliente recebe na hora, você fecha mais rápido.",
  },
  {
    numeral: "三",
    title: "Ordens de Serviço",
    description:
      "Registre com fotos e assinatura na tela. Tudo documentado, sem papel.",
  },
  {
    numeral: "四",
    title: "Financeiro",
    description:
      "Veja quanto entra, sai e sobra. Simples assim, sem precisar de planilha.",
  },
];

export default function Solution() {
  return (
    <section id="solucao" className="bg-white px-6 py-24 md:py-28">
      <div className="max-w-5xl mx-auto">
        <Reveal className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-[#111] leading-snug">
            Tudo o que você precisa, em um só lugar
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 100}>
              <div className="card-hover border border-[#e5e5e5] rounded-xl p-9 h-full">
                <span className="font-noto-jp text-[60px] text-[#c0281a] leading-none block mb-5">
                  {f.numeral}
                </span>
                <h3 className="text-xl font-bold text-[#111] mb-2.5">
                  {f.title}
                </h3>
                <p className="text-[16px] text-[#666] leading-relaxed">
                  {f.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
