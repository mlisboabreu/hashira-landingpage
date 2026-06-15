import Logo from "./Logo";

export default function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black flex items-center justify-between px-8 py-4 md:px-10">
      <a href="#hero">
        <Logo size="small" />
      </a>
      <a
        href="#cta-final"
        className="bg-[#c0281a] text-white text-base font-semibold px-6 py-3 rounded-md hover:opacity-85 transition-opacity"
      >
        Quero testar
      </a>
    </nav>
  );
}
