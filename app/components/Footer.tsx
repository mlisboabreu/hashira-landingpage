import Logo from "./Logo";

const links = ["Contato", "Política de Privacidade", "Termos de Uso"];

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/[0.07] px-6 pt-20 pb-12 flex flex-col items-center gap-11 text-center">
      <Logo size="large" />
      <div className="flex flex-wrap gap-8 justify-center">
        {links.map((link) => (
          <a
            key={link}
            href="#"
            className="text-white/40 text-[15px] hover:text-white transition-colors"
          >
            {link}
          </a>
        ))}
      </div>
      <p className="text-[14px] text-white/20">
        © 2026 Hashira. Todos os direitos reservados.
      </p>
    </footer>
  );
}
