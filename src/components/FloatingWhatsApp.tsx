

import { useEffect, useRef } from 'react';

const whatsappUrl = 'https://wa.me/5516981699137?text=Ol%C3%A1!%20Gostaria%20de%20saber%20mais%20sobre%20os%20servi%C3%A7os%20da%20J2FX.';

const FloatingWhatsApp = () => {
  const link = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const button = link.current;
    if (!button) return;
    const checkOverlap = () => {
      const { left, top, width, height } = button.getBoundingClientRect();
      const covered = [4, height - 4].some(y =>
        document.elementsFromPoint(left + width / 2, top + y)
          .some(element => !button.contains(element) && element.closest('a,button,input,select,textarea'))
      );
      button.style.visibility = covered ? 'hidden' : '';
    };
    checkOverlap();
    window.addEventListener('scroll', checkOverlap, { passive: true });
    window.addEventListener('resize', checkOverlap);
    return () => {
      window.removeEventListener('scroll', checkOverlap);
      window.removeEventListener('resize', checkOverlap);
    };
  }, []);

  return (
    <a
      ref={link}
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-3 right-2 z-40 flex h-11 w-11 lg:h-14 lg:w-14 items-center justify-center rounded-full bg-[#10783C] text-white shadow-2xl transition-transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-[#10783C]/30"
      aria-label="Enviar mensagem para a J2FX pelo WhatsApp"
    >
      <img src="/whatsapp.svg" width="26" height="26" alt="" className="invert" />
    </a>
  );
};

export default FloatingWhatsApp;
