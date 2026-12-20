import { motion } from 'framer-motion';
import { useReveal } from './reveal';
const segments = [
  'Comércio e varejo',
  'Padarias e alimentação',
  'Imobiliárias e corretores',
  'Prestadores de serviços',
  'Empresas que atendem pelo WhatsApp',
];

export default function Segments() {
  const reveal = useReveal();
  return (
    <div className="border-b border-slate-200 bg-white">
      <div className="container-custom flex flex-wrap items-center gap-2.5 py-5">
        <span className="mr-1 text-sm font-bold text-slate-500">Quem atendemos:</span>
        {segments.map((segment, index) => (
          <motion.span {...reveal(index)} key={segment} className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700">
            {segment}
          </motion.span>
        ))}
      </div>
    </div>
  );
}
