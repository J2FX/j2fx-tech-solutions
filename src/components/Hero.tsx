import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useEffect, useState } from 'react';
import { ArrowRight, Bot, CheckCheck } from 'lucide-react';

const whatsappUrl = 'https://wa.me/5516981699137?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20J2FX%20e%20quero%20conversar%20sobre%20uma%20solu%C3%A7%C3%A3o%20para%20minha%20empresa.';

const messages = [
  'Olá! Quero pedir um orçamento.',
  'Claro! Qual serviço você procura?',
  'Preciso de um site para minha loja.',
  'Já vou chamar a equipe de sites para conversar com você.',
];

export default function Hero() {
  const reduced = useReducedMotion();
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const query = matchMedia('(pointer: fine)');
    const update = () => setFine(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  const { scrollY } = useScroll();
  const offset = useSpring(useTransform(scrollY, [0, 700], [0, 36]), { stiffness: 100, damping: 24 });

  return <section id="home" className="relative overflow-hidden bg-j2fx-ink pb-12 pt-28 text-white lg:pb-20 lg:pt-36">
    <div className="container-custom relative grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
      <div>
        <p className="mb-4 text-sm font-bold tracking-wide text-j2fx-green">Franca, SP · Atendimento em todo o Brasil</p>
        <h1 className="font-display text-4xl font-black leading-tight tracking-tight sm:text-5xl xl:text-6xl">Menos tarefas repetitivas. <span className="text-j2fx-accent">Mais tempo para vender.</span></h1>
        <p className="mt-5 max-w-xl text-lg leading-7 text-slate-200">A J2FX cria sites, sistemas sob medida, chatbots de WhatsApp e automações com IA para pequenas e médias empresas.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#10783C] px-6 py-3 font-bold text-white transition-colors hover:bg-[#09582D]">Falar no WhatsApp</a>
          <a href="#projects" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/30 px-6 py-3 font-semibold text-white transition-colors hover:border-white">Ver produtos próprios <ArrowRight size={18} aria-hidden="true" /></a>
        </div>
      </div>
      <motion.figure style={{ y: fine && !reduced ? offset : 0 }} className="mx-auto w-full max-w-[320px]">
        <div className="rounded-[42px] border-4 border-slate-500 bg-slate-950 p-2 shadow-2xl">
          <div className="overflow-hidden rounded-[31px] bg-slate-100 text-j2fx-ink">
            <div className="flex items-center gap-3 bg-emerald-900 p-5 font-bold text-white">
              <Bot className="rounded-full bg-j2fx-green p-2 text-j2fx-ink" size={40} /> Atendimento virtual
            </div>
            <div className="grid gap-4 px-4 py-7 text-sm">
              {messages.map((message, i) => (
                <motion.p key={message}
                  initial={reduced || typeof window === 'undefined' ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: reduced ? 0 : i * 0.28, duration: reduced ? 0 : 0.32 }} className="max-w-[85%] rounded-2xl bg-white p-3 shadow-sm odd:justify-self-end odd:rounded-tr-none odd:bg-green-100 even:rounded-tl-none">
                  {message}
                  {i % 2 === 0 && <CheckCheck className="ml-auto text-sky-700" size={16} aria-hidden="true" />}
                </motion.p>
              ))}
            </div>
            <div className="mx-auto mb-3 h-1 w-24 rounded-full bg-slate-400" />
          </div>
        </div>
        <figcaption className="mt-4 text-center text-sm text-slate-200">Ilustração de atendimento pelo WhatsApp</figcaption>
      </motion.figure>
    </div>
  </section>;
}
