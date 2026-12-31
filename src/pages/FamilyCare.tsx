import { useEffect } from 'react';
import { ArrowRight, BookOpen, CalendarDays, ListChecks, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { familyCare } from '@/data/projects';
import { useReveal } from '@/components/reveal';

const whatsapp = `https://wa.me/5516981699137?text=${encodeURIComponent(
  'Olá! Conheci o FamilyCare no site da J2FX e gostaria de ver uma demonstração com dados fictícios.'
)}`;

const resources = [
  { icon: CalendarDays, title: 'Combine os compromissos', text: 'Coloque a próxima consulta na agenda para que a família saiba o dia e o horário.' },
  { icon: ListChecks, title: 'Divida as tarefas', text: 'Defina quem vai acompanhar a consulta e quem vai buscar os exames. Marque cada tarefa quando terminar.' },
  { icon: BookOpen, title: 'Conte como foi o dia', text: 'Use o diário para deixar observações para o próximo familiar. Consulte também os registros de medicações.' },
];

const questions = [
  ['Para quem é o FamilyCare?', familyCare.audience],
  ['Como posso conhecer o aplicativo?', 'Peça uma demonstração à J2FX pelo WhatsApp. Você pode explorar um exemplo de rotina familiar com dados fictícios.'],
  ['Já posso contratar?', 'O FamilyCare está em desenvolvimento. Fale com a equipe para acompanhar a disponibilidade.'],
  ['Preciso enviar informações de saúde?', 'Para pedir a demonstração, basta dizer que quer conhecer o FamilyCare. Evite enviar exames, receitas ou dados pessoais de familiares pelo WhatsApp.'],
];

export default function FamilyCare() {
  const reveal = useReveal();
  const Logo = familyCare.icon;
  useEffect(() => {
    const previous = document.title;
    document.title = 'FamilyCare | Cuidado compartilhado em família — J2FX';
    return () => { document.title = previous; };
  }, []);

  return (
    <div className="bg-white text-j2fx-ink">
      <header className="border-b border-emerald-900/10">
        <nav aria-label="FamilyCare" className="container-custom flex flex-wrap items-center justify-between gap-3 py-4">
          <a href="/familycare" className="flex items-center gap-2 font-display text-xl font-extrabold text-emerald-900">
            <Logo className="rounded-xl bg-emerald-800 p-2 text-white" size={40} aria-hidden="true" />
            FamilyCare
          </a>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-bold">
            <a href="/#projects" className="inline-flex items-center gap-2 text-emerald-800">
              Projetos J2FX <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href={familyCare.website} className="inline-flex items-center rounded-full bg-emerald-800 px-5 text-white hover:bg-emerald-900">
              Acessar FamilyCare
            </a>
          </div>
        </nav>
      </header>
      <main>
        <section className="bg-gradient-to-br from-emerald-50 via-white to-teal-50">
          <div className="container-custom grid items-center gap-10 py-12 lg:grid-cols-[1.1fr_1fr] lg:py-20">
            <div>
              <p className="mb-5 inline-flex rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-900">{familyCare.stage}</p>
              <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl xl:text-6xl">
                Cuidar em família começa com <span className="text-emerald-800">saber quem faz o quê.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-700">Com o FamilyCare, todos podem acompanhar a agenda, dividir tarefas e consultar o diário de quem recebe os cuidados.</p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a href={whatsapp} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-emerald-800 px-5 py-3 font-bold text-white hover:bg-emerald-900">
                  <MessageCircle size={20} aria-hidden="true" /> Pedir demonstração
                </a>
                <a className="inline-flex items-center gap-2 font-bold text-emerald-900" href="#rotina">Como funciona <ArrowRight size={18} aria-hidden="true" /></a>
              </div>
            </div>
            <figure className="mx-auto w-full max-w-md">
              <div className="rounded-[28px] border border-emerald-900/10 bg-white p-5 shadow-xl sm:p-8">
                <div className="mb-5 flex items-center justify-between">
                  <p className="font-display text-xl font-bold">Hoje em família</p>
                  <CalendarDays aria-hidden="true" className="text-emerald-800" />
                </div>
                <ol className="space-y-3">
                  {[
                    ['Manhã', 'Acompanhar na consulta', 'Tarefa concluída', 'bg-emerald-50'],
                    ['Tarde', 'Buscar os exames', 'Responsável definido', 'bg-amber-50'],
                    ['Diário', 'Passeio no jardim depois do almoço', 'Registro compartilhado', 'bg-sky-50'],
                  ].map(([period, task, status, color], index) => (
                    <motion.li key={period} {...reveal(index)} className={`rounded-[18px] p-4 ${color}`}>
                      <p className="text-sm font-bold text-emerald-800">{period}</p>
                      <p className="my-1 font-bold">{task}</p>
                      <p className="text-sm text-slate-600">{status}</p>
                    </motion.li>
                  ))}
                </ol>
              </div>
              <figcaption className="mt-5 text-center text-sm text-slate-600">Ilustração com dados fictícios</figcaption>
            </figure>
          </div>
        </section>
        <section id="rotina" className="container-custom py-16">
          <h2 className="font-display text-3xl font-extrabold">Uma consulta, três combinados</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {resources.map(({ icon: Icon, title, text }, index) => (
              <motion.article {...reveal(index)} key={title} className="rounded-[18px] border border-emerald-900/15 p-6">
                <Icon className="mb-5 text-emerald-800" size={32} aria-hidden="true" />
                <h3 className="font-display text-xl font-bold">{title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{text}</p>
              </motion.article>
            ))}
          </div>
        </section>
        <section className="bg-slate-50 py-16">
          <div className="container-custom grid gap-8 md:grid-cols-[2fr_3fr]">
            <h2 className="font-display text-3xl font-extrabold">Dúvidas sobre o FamilyCare</h2>
            <div>
              {questions.map(([question, answer]) => (
                <details className="border-b border-slate-300" key={question}>
                  <summary className="cursor-pointer py-4 font-bold">{question}</summary>
                  <p className="pb-5 leading-7 text-slate-700">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section className="bg-emerald-950 px-5 py-16 text-center text-white">
          <h2 className="font-display text-3xl font-bold">Veja uma rotina em família no FamilyCare</h2>
          <p className="my-5 text-emerald-50">{familyCare.note}</p>
          <a href={whatsapp} className="btn-primary bg-j2fx-green">Falar com a J2FX pelo WhatsApp</a>
        </section>
      </main>
      <footer className="container-custom flex flex-wrap justify-between gap-3 py-6 text-sm">
        <a href="/" className="inline-flex items-center font-bold">J2FX Tecnologia · Franca, SP</a>
        <a href="mailto:contato@j2fx.com.br" className="inline-flex items-center">contato@j2fx.com.br</a>
      </footer>
    </div>
  );
}
