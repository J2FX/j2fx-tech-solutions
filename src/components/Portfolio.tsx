import { motion } from 'framer-motion';
import { useReveal } from './reveal';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { projects } from '@/data/projects';

const stageStyles: Record<string, string> = {
  'Disponível': 'bg-green-100 text-green-900',
  'Em desenvolvimento': 'bg-[#DDF3FF] text-[#005B7A]',
  'Escopo proposto': 'bg-[#E9E2FF] text-[#4B2E9E]',
};

export default function Portfolio() {
  const reveal = useReveal();
  return <section id="projects" className="section-padding bg-j2fx-ink text-white">
    <div className="container-custom">
      <div className="mb-8 max-w-3xl">
        <p className="mb-3 font-display text-sm font-bold uppercase tracking-[0.16em] text-j2fx-accent">Produtos próprios</p>
        <h2 className="mb-4 text-3xl font-extrabold tracking-tight md:text-4xl">Software da J2FX, feito para problemas reais</h2>
        <p className="text-lg leading-8 text-slate-300">Além dos serviços sob encomenda, a J2FX desenvolve produtos próprios. O estágio de cada um está indicado com transparência — sem promessa além do que já existe.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map(({ slug, name, stage, image, summary, features, audience, landing, website }, index) => <motion.article {...reveal(index)} key={slug} className="flex flex-col overflow-hidden rounded-[20px] bg-white text-slate-800 shadow-xl">
          <div className="aspect-[16/10] overflow-hidden bg-j2fx-dark"><img src={image} alt={`Ilustração do projeto ${name}`} loading="lazy" className="h-full w-full object-cover" /></div>
          <div className="flex flex-1 flex-col gap-3 p-6">
            {stage && <span className={`inline-flex self-start rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${stageStyles[stage] ?? 'bg-slate-100 text-slate-600'}`}>{stage}</span>}
            <h3 className="font-display text-xl font-extrabold text-j2fx-ink">{name}</h3>
            <p className="leading-7 text-slate-600">{summary}</p>
            <ul className="grid gap-2">
              {features.slice(0, 3).map((feature) => <li key={feature} className="relative pl-5 text-sm leading-6 text-slate-700"><span className="absolute left-0 top-2 h-2 w-2 rounded-full bg-[#2E7D1F]" />{feature}</li>)}
            </ul>
            <p className="mt-auto border-t border-dashed border-slate-200 pt-3 text-sm leading-6 text-slate-500"><strong className="text-slate-800">Ideal para:</strong> {audience}</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2"><a href={slug === "familycare" ? landing : `/projetos/${slug}`} className="inline-flex min-h-12 items-center gap-2 font-semibold text-j2fx-medium">Conhecer projeto <ArrowRight size={18} aria-hidden="true" /></a>{website && <a href={website} target="_blank" rel="noopener noreferrer" aria-label={`Acessar ${name} (abre em nova aba)`} className="inline-flex min-h-12 items-center gap-2 font-semibold text-j2fx-medium">Acessar projeto <ExternalLink size={16} aria-hidden="true" /></a>}</div>
          </div>
        </motion.article>)}
        <motion.div {...reveal(projects.length)} className="flex flex-col items-start justify-center gap-6 rounded-[20px] border border-j2fx-accent/60 bg-j2fx-dark p-8 lg:col-span-2 lg:items-center lg:text-center">
          <h3 className="font-display text-3xl font-bold">Tem um problema parecido?</h3>
          <a href="https://wa.me/5516981699137?text=Ol%C3%A1!%20Vi%20os%20produtos%20da%20J2FX%20e%20tenho%20um%20problema%20parecido." className="btn-primary">Fale com a J2FX <ArrowRight aria-hidden="true" /></a>
        </motion.div>
      </div>
    </div>
  </section>;
}
