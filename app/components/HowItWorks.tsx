import Reveal from "./Reveal";

const steps = [
  { n: 1, text: "Cadastre seus clientes." },
  { n: 2, text: "Crie seus orçamentos." },
  { n: 3, text: "Acompanhe os serviços." },
  { n: 4, text: "Veja seu negócio crescer." },
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="bg-[#f7f7f5] px-6 py-24 md:py-28">
      <div className="max-w-5xl mx-auto">
        <Reveal className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-[#111] leading-snug">
            Comece a usar hoje mesmo
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {steps.map((step, i) => (
            <Reveal
              key={step.n}
              delay={i * 100}
              className="flex flex-col items-center text-center gap-5"
            >
              <div className="w-[76px] h-[76px] rounded-full bg-black text-white text-[28px] font-bold flex items-center justify-center shrink-0">
                {step.n}
              </div>
              <p className="text-lg font-medium text-[#111] leading-snug">
                {step.text}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
