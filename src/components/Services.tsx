import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useReveal } from './reveal';
import { useState } from 'react';
import {
  ArrowRight,
  CloudCog,
  DatabaseBackup,
  Gauge,
  Globe,
  Headphones,
  Network,
  ShieldCheck,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { selectProjectInterest } from '@/data/projects';

type ServiceCategory = 'presenca' | 'infra' | 'seguranca';

type ServiceCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  category: ServiceCategory;
  resolve: string;
};

const services: ServiceCardProps[] = [
  { icon: Globe, title: 'Desenvolvimento de sites', description: 'Sites institucionais e landing pages adaptados ao celular para apresentar sua empresa, divulgar produtos e facilitar pedidos de orçamento.', category: 'presenca', resolve: 'cliente que pesquisa, não encontra sua empresa — ou encontra e não confia.' },
  {
    icon: Network,
    title: 'Consultoria de infraestrutura',
    description: 'Mapeamento de gargalos, riscos e prioridades para criar uma base técnica mais estável e preparada para crescimento.',
    category: 'infra',
    resolve: 'base técnica instável, sem saber onde está o gargalo.',
  },
  {
    icon: CloudCog,
    title: 'Cloud e ambientes híbridos',
    description: 'Planejamento de migração, organização de serviços e implantação com foco em segurança, custo e continuidade.',
    category: 'infra',
    resolve: 'serviços espalhados, custo sem previsibilidade e migração sempre adiada.',
  },
  {
    icon: ShieldCheck,
    title: 'Segurança de dados',
    description: 'Boas práticas de acesso, proteção, segmentação e revisão de pontos críticos para reduzir exposição operacional.',
    category: 'seguranca',
    resolve: 'acessos sem controle e pontos críticos sem revisão.',
  },
  {
    icon: Headphones,
    title: 'Suporte gerenciado',
    description: 'Acompanhamento técnico para manter usuários, estações, rede e sistemas funcionando com atendimento claro.',
    category: 'seguranca',
    resolve: 'usuário parado esperando atendimento e sistema sem acompanhamento.',
  },
  {
    icon: DatabaseBackup,
    title: 'Backup e recuperação',
    description: 'Rotinas de cópia, restauração e contingência para reduzir impacto em falhas, perdas ou incidentes.',
    category: 'seguranca',
    resolve: 'falha ou perda de dados sem plano de recuperação.',
  },
  {
    icon: Gauge,
    title: 'Performance e custos',
    description: 'Análise de recursos, contratos e consumo para melhorar velocidade, previsibilidade e eficiência do ambiente.',
    category: 'infra',
    resolve: 'ambiente lento e contratos pagos sem retorno claro.',
  },
];

const filters: { key: 'all' | ServiceCategory; label: string }[] = [
  { key: 'all', label: 'Todos' },
  { key: 'presenca', label: 'Presença digital' },
  { key: 'infra', label: 'Infraestrutura e cloud' },
  { key: 'seguranca', label: 'Segurança e suporte' },
];

const ServiceCard = ({ icon: Icon, title, description, resolve }: ServiceCardProps) => {
  return (
    <article className="h-full rounded-[18px] border border-slate-200 bg-white p-6 shadow-[0_10px_30px_rgba(10,31,68,0.10)]">
      <div className="mb-4 flex h-[52px] w-[52px] items-center justify-center rounded-[14px] bg-j2fx-ink text-j2fx-accent">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mb-2 text-lg font-extrabold text-j2fx-ink">{title}</h3>
      <p className="leading-7 text-slate-600">{description}</p>
      <div className="mt-4 rounded-xl bg-slate-50 p-3 text-sm leading-6">
        <strong className="text-j2fx-ink">Resolve:</strong> <span className="text-slate-600">{resolve}</span>
      </div>
      <a href="#contact" onClick={() => selectProjectInterest(title === 'Desenvolvimento de sites' ? 'Site ou landing page' : 'Infraestrutura, cloud e suporte')} className="mt-5 min-h-11 inline-flex items-center gap-2 font-semibold text-j2fx-medium hover:text-j2fx-ink">
        Explorar solução
        <ArrowRight className="h-4 w-4" />
      </a>
      <a className="ml-3 inline-flex min-h-11 items-center font-semibold text-green-800" href={`https://wa.me/5516981699137?text=${encodeURIComponent('Olá! Quero conversar sobre ' + title)}`}>WhatsApp</a>
    </article>
  );
};

const Services = () => {
  const [filter, setFilter] = useState<'all' | ServiceCategory>('all');
  const visibleServices = filter === 'all' ? services : services.filter((service) => service.category === filter);

  const reduced = useReducedMotion();
  const reveal = useReveal();
  return (
    <section id="services" className="section-padding">
      <div className="container-custom">
        <div className="mb-8 max-w-3xl">
          <p className="mb-3 font-display text-sm font-bold uppercase tracking-[0.16em] text-[#0077A8]">Serviços</p>
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-j2fx-ink md:text-4xl">
            O que a J2FX faz pela sua empresa
          </h2>
          <p className="text-lg leading-8 text-slate-600">
            Sete frentes que se combinam: você pode começar por uma e evoluir conforme a operação pede.
          </p>
        </div>

        <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filtrar serviços por área">
          {filters.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              aria-pressed={filter === key}
              className={`min-h-11 rounded-full border px-4 py-2.5 text-sm font-bold transition-colors ${
                filter === key
                  ? 'border-j2fx-ink bg-j2fx-ink text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-j2fx-ink'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap relative gap-6">
          <AnimatePresence mode="popLayout">
            {visibleServices.map((service, index) => (
              <motion.div
                key={service.title}
                className="flex-[1_1_19rem]"
                layout={reduced ? false : 'position'}
                {...reveal(index)}
                exit={{ opacity: 0, transition: { duration: reduced ? 0 : 0.15 } }}
              >
                <ServiceCard {...service} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Services;
