"use client";

export default function CTAFinal() {
  return (
    <section id="cta-final" className="bg-black px-6 py-28 text-center">
      <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-11 leading-snug max-w-xl mx-auto">
        Comece a organizar o seu negócio hoje
      </h2>
      <form
        onSubmit={(e) => e.preventDefault()}
        className="flex flex-wrap gap-3 justify-center max-w-[520px] mx-auto mb-5"
      >
        <input
          type="email"
          placeholder="Digite o seu e-mail"
          aria-label="Seu e-mail"
          className="flex-1 min-w-[240px] px-5 py-4 text-[17px] rounded-md border-none outline-none text-[#111] bg-white"
        />
        <button
          type="submit"
          className="bg-[#c0281a] text-white font-semibold text-lg px-8 py-4 rounded-md hover:opacity-85 transition-opacity cursor-pointer"
        >
          Quero testar
        </button>
      </form>
      <p className="text-[15px] text-white/40">
        Teste grátis&nbsp;·&nbsp;Sem cartão de crédito&nbsp;·&nbsp;Cancele
        quando quiser
      </p>
    </section>
  );
}
