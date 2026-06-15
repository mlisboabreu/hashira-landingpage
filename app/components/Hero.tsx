import Logo from "./Logo";

export default function Hero() {
  return (
    <section
      id="hero"
      className="bg-black flex flex-col items-center text-center gap-14 px-6 pt-40 pb-24 md:pt-44 md:pb-28"
    >
      <Logo size="large" />

      <div className="max-w-2xl">
        <h1 className="text-4xl md:text-5xl lg:text-[54px] font-extrabold text-white leading-tight mb-5">
          Organize o seu negócio sem complicação
        </h1>
        <p className="text-lg md:text-xl text-white/65 leading-relaxed max-w-xl mx-auto">
          Clientes, orçamentos e serviços em um só lugar. Simples de usar,
          funciona no celular e começa a funcionar hoje.
        </p>
      </div>

      <div className="flex flex-wrap gap-4 justify-center">
        <a
          href="#cta-final"
          className="bg-[#c0281a] text-white font-semibold text-lg px-9 py-5 rounded-md hover:opacity-85 transition-opacity"
        >
          Testar gratuitamente
        </a>
        <a
          href="#como-funciona"
          className="border-2 border-white/70 text-white font-semibold text-lg px-9 py-5 rounded-md hover:opacity-85 transition-opacity"
        >
          Ver como funciona
        </a>
      </div>
    </section>
  );
}
