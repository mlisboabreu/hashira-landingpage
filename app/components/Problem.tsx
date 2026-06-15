import Reveal from "./Reveal";

const pains = [
  "Esquece de enviar orçamentos e perde o cliente.",
  "Não lembra o que já fez para cada cliente.",
  "Anotações espalhadas em papéis e conversas.",
  "Não sabe quanto está ganhando no mês.",
];

export default function Problem() {
  return (
    <section id="problema" className="bg-[#f7f7f5] px-6 py-24 md:py-28">
      <div className="max-w-5xl mx-auto">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-[#111] leading-snug">
            Você ainda anota tudo no caderno e no WhatsApp?
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pains.map((text, i) => (
            <Reveal key={text} delay={i * 100}>
              <div className="card-hover bg-white border border-[#e5e5e5] rounded-xl p-8 flex gap-4 items-start h-full">
                <span className="text-[#c0281a] text-xl font-bold shrink-0 leading-relaxed">
                  ✕
                </span>
                <p className="text-[17px] leading-relaxed text-[#111]">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
