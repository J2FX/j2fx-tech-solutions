import { ArrowRight } from 'lucide-react';

const whatsappUrl = 'https://wa.me/5516981699137?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20J2FX%20e%20quero%20conversar%20sobre%20uma%20solu%C3%A7%C3%A3o%20para%20minha%20empresa.';

const facts = [
  'Franca/SP — base',
  'Atendimento em todo o Brasil',
  'Atendimento 24 horas',
  'Foco em PMEs',
];

export default function Hero() {
  return <section id="home" className="relative overflow-hidden bg-j2fx-ink pb-16 pt-36 text-white md:pb-24 md:pt-44">
    <div className="container-custom grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
      <div>
        <h1 className="max-w-3xl font-display text-4xl font-black leading-tight tracking-tight md:text-5xl lg:text-6xl">Tecnologia que tira o trabalho repetitivo da sua empresa — <span className="text-j2fx-accent">e devolve tempo para vender.</span></h1>
        <p className="mb-8 mt-6 max-w-2xl text-lg leading-8 text-slate-300">A J2FX desenvolve sites, sistemas sob medida, chatbots de WhatsApp e automações com IA para pequenas e médias empresas. Soluções práticas, feitas para o problema real da sua operação — não tecnologia pela tecnologia.</p>
        <div className="flex flex-wrap gap-2">
          {facts.map((fact) => (
            <span key={fact} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-2 text-sm font-medium text-slate-100">
              <span className="h-2 w-2 flex-none rounded-full bg-j2fx-green" />
              {fact}
            </span>
          ))}
        </div>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#1FAF54] px-6 py-3 font-bold text-white transition-colors hover:bg-[#128C3E]">Falar no WhatsApp</a>
          <a href="#projects" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/30 px-6 py-3 font-semibold text-white transition-colors hover:border-white">Ver produtos próprios <ArrowRight size={18} aria-hidden="true" /></a>
        </div>
        <p className="mt-4 text-sm text-slate-400">Sem compromisso: conte o problema, e a gente diz com franqueza se — e como — dá para resolver.</p>
      </div>
      <div className="overflow-hidden rounded-[22px] border border-white/15 shadow-2xl">
        <img src="/hero.svg" alt="Ilustração de profissional acompanhando painel com gráficos, mensagens e fluxos de automação em um monitor" className="h-full w-full object-cover" />
      </div>
    </div>
  </section>;
}
