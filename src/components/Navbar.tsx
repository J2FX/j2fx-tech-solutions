import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, MessageSquare, X } from 'lucide-react';

const navLinks = [
  { name: 'Início', href: '#home' },
  { name: 'Projetos', href: '#projects' },
  { name: 'Soluções', href: '#services' },
  { name: 'Processo', href: '#process' },
  { name: 'FAQ', href: '#faq' },
  { name: 'Contato', href: '#contact' },
];

const whatsappUrl = 'https://wa.me/5516981699137?text=Ol%C3%A1!%20Gostaria%20de%20saber%20mais%20sobre%20os%20servi%C3%A7os%20da%20J2FX.';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-j2fx-ink text-white transition-all duration-300 ${
      isScrolled ? 'py-3 shadow-xl' : 'py-4'
    }`}>
      <div className="container-custom flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3" aria-label="J2FX Tecnologia">
          <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-j2fx-accent text-sm font-black text-j2fx-ink">
            J2
          </span>
          <span className="font-display text-xl font-black leading-none text-white">
            J2FX
            <small className="mt-1 block font-sans text-[0.68rem] font-medium uppercase tracking-[0.14em] text-[#9EDFFF]">Tecnologia</small>
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="rounded-full px-3 py-2.5 text-sm font-medium text-slate-200 transition-colors duration-300 hover:bg-white/10 hover:text-white"
            >
              {link.name}
            </a>
          ))}
          <Button asChild className="ml-2 rounded-full bg-[#1FAF54] font-bold text-white hover:bg-[#128C3E]">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageSquare className="mr-2 h-4 w-4" />
              WhatsApp
            </a>
          </Button>
        </div>

        <button
          className="rounded-md p-2 text-white lg:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {isMenuOpen && (
          <div className="absolute left-0 top-full w-full border-t border-white/10 bg-j2fx-ink px-6 py-5 shadow-xl lg:hidden">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="font-semibold text-white transition-colors hover:text-j2fx-accent"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <Button asChild className="self-start rounded-full bg-[#1FAF54] font-bold text-white hover:bg-[#128C3E]">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" onClick={() => setIsMenuOpen(false)}>
                  <MessageSquare className="mr-2 h-4 w-4" />
                  WhatsApp
                </a>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
