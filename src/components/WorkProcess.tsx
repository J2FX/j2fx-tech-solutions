import { motion } from 'framer-motion';
import { useReveal } from './reveal';
const steps = [
  {
    title: 'Diagnóstico',
    description: 'Conversa para entender a operação, onde o tempo escapa e o que o problema custa hoje.',
  },
  {
    title: 'Proposta clara',
    description: 'Escopo, prazo e investimento definidos antes de começar. Preço e prazo só são compromisso depois desse levantamento.',
  },
  {
    title: 'Desenvolvimento e testes',
    description: 'Construção com validações parciais. Fluxos novos são testados à parte antes de entrar na operação real.',
  },
  {
    title: 'Entrega e suporte',
    description: 'Implantação acompanhada, orientação de uso e suporte contínuo para a solução não parar no meio do caminho.',
  },
];

const WorkProcess = () => {
  const reveal = useReveal();
  return (
    <section id="process" className="section-padding">
      <div className="container-custom">
        <div className="mb-8 max-w-3xl">
          <p className="mb-3 font-display text-sm font-bold uppercase tracking-[0.16em] text-[#0077A8]">
            Como trabalhamos
          </p>
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-j2fx-ink md:text-4xl">
            Do problema à solução, sem enrolação
          </h2>
          <p className="text-lg leading-8 text-slate-600">
            Processo direto, com validação em cada etapa — nada de mexer no que está funcionando sem testar antes.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ title, description }, index) => (
            <motion.article {...reveal(index)} key={title} className="rounded-[18px] border border-slate-200 bg-white p-6 shadow-[0_10px_30px_rgba(10,31,68,0.10)]">
              <div className="mb-4 flex h-[42px] w-[42px] items-center justify-center rounded-full bg-j2fx-accent font-display text-base font-black text-j2fx-ink">
                {index + 1}
              </div>
              <h3 className="mb-2 text-lg font-extrabold text-j2fx-ink">{title}</h3>
              <p className="leading-7 text-slate-600">{description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkProcess;
