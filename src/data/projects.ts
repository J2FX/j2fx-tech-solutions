import { Bot, Building2, HeartHandshake, Monitor, Search, Store, Trophy } from 'lucide-react';

export const panificUrl = 'https://panific.j2fx.com.br/';

export const familyCare = {
  slug: 'familycare',
  website: 'https://familycare.j2fx.com.br/',
  name: 'FamilyCare',
  category: 'Cuidado compartilhado',
  icon: HeartHandshake,
  color: 'bg-emerald-50 text-emerald-900',
  stage: 'Em desenvolvimento',
  image: '/projetos/familycare.svg',
  summary: 'Organize consultas, divida tarefas e compartilhe o dia a dia de quem recebe cuidados na família.',
  problem: 'Quando os combinados ficam espalhados em mensagens, é difícil saber quem vai acompanhar uma consulta ou o que já foi feito.',
  solution: 'Uma agenda compartilhada reúne compromissos, responsáveis e registros da rotina.',
  features: ['Agenda da família', 'Tarefas com responsáveis', 'Diário e registro de medicações'],
  audience: 'Famílias que dividem o cuidado de pais idosos ou de outros familiares.',
  note: 'A demonstração usa dados fictícios.',
  landing: '/familycare',
};

export const projects = [
  { slug: 'mural-digital', website: 'https://tv.j2fx.com.br/', name: 'Mural Digital', category: 'Comunicação corporativa', icon: Monitor, color: 'bg-cyan-50 text-cyan-900', stage: 'Em desenvolvimento', image: '/projetos/mural-digital.svg', summary: 'Conteúdo organizado para TVs e monitores da empresa.', problem: 'Atualizar comunicados em diferentes telas exige organização de conteúdo, locais e horários.', solution: 'Uma plataforma web para gerenciar mídias, playlists e programação de exibição por tela ou grupo.', features: ['Biblioteca de imagens e vídeos', 'Playlists e agenda de exibição', 'Organização por empresas, unidades e setores', 'Ativação de telas por código ou QR Code', 'Monitoramento e relatórios de exibição'], audience: 'Empresas que usam TVs e monitores para comunicação com equipes ou visitantes.', note: 'Fontes externas e notícias por RSS seguem no planejamento.' },
  { slug: 'panific', website: panificUrl, name: 'Panific', category: 'Vendas e gestão', icon: Store, color: 'bg-amber-50 text-amber-900', stage: 'Disponível', image: '/projetos/panific.svg', summary: 'Controle e feche o caixa sem mudar o jeito de atender. R$ 49,90/mês por estabelecimento.', problem: 'Vendas anotadas no papel dificultam a consulta do histórico e a conferência do caixa.', solution: 'Um sistema web para registrar vendas, organizar produtos e acompanhar os resultados pelo celular ou computador.', features: ['PDV e registro de vendas', 'Produtos e categorias', 'Usuários com acesso por PIN', 'Abertura e fechamento de caixa', 'Histórico e relatórios'], audience: 'Pequenos e médios negócios de diferentes segmentos que vendem produtos.', note: 'As vendas precisam de internet. Estoque, emissão fiscal e novas vendas offline não fazem parte da oferta atual.', landing: '/panific' },
  { slug: 'corretor-360', website: 'https://corretor.j2fx.com.br/login', name: 'Corretor-360', category: 'Gestão imobiliária', icon: Building2, color: 'bg-indigo-50 text-indigo-900', stage: 'Em desenvolvimento', image: '/projetos/corretor-360.svg', summary: 'Clientes, imóveis e negociações em uma operação organizada.', problem: 'Contatos, visitas e informações financeiras espalhados dificultam o acompanhamento de uma negociação.', solution: 'Um CRM web pensado para o celular, com carteira de imóveis, clientes, agenda e visão comercial e financeira.', features: ['Gestão de clientes e imóveis com imagens', 'Agenda de visitas e compromissos', 'Funil de negociações', 'Comissões e parcerias', 'Dashboard financeiro e operacional'], audience: 'Corretores imobiliários e pequenas imobiliárias.', note: 'Condições de acesso e demonstração são confirmadas pelo atendimento.' },
  { slug: 'perfect-teams', website: 'https://futmatch.j2fx.com.br/', name: 'Perfect Teams', category: 'Organização esportiva', icon: Trophy, color: 'bg-emerald-50 text-emerald-900', stage: 'Acesso pelo site', image: '/projetos/perfect-teams.svg', summary: 'Da confirmação de presença ao apito final.', problem: 'Organizar a turma, montar times e acompanhar mensalidades em conversas dispersas toma tempo do organizador.', solution: 'Um gestor de turmas de futebol com presença, sorteio de times e ferramentas para conduzir o dia do jogo.', features: ['Turmas e convites por link ou código', 'Confirmação de presença e ordem de chegada', 'Sorteio de times com critérios de equilíbrio', 'Cronômetro, placar e substituições', 'Mensalidades e histórico financeiro'], audience: 'Organizadores e participantes de turmas de futebol.', note: 'O foco atual é futebol. Outros esportes e novas ferramentas de cobrança seguem no planejamento.' },
  { slug: 'chat-bot', name: 'Chat Bot', category: 'Automação de atendimento', icon: Bot, color: 'bg-sky-50 text-sky-900', stage: 'Sob demanda', image: '/projetos/chat-bot.svg', summary: 'Um primeiro atendimento com perguntas e próximos passos claros.', problem: 'Perguntas repetidas e contatos sem contexto ocupam o tempo de quem precisa atender e vender.', solution: 'Fluxos de atendimento por WhatsApp para coletar informações iniciais e encaminhar a conversa para uma pessoa.', features: ['Respostas a perguntas frequentes', 'Coleta de informações do interessado', 'Qualificação inicial de contatos', 'Encaminhamento para atendimento humano'], audience: 'Negócios que precisam organizar o primeiro contato. A solução imobiliária tem uma apresentação própria.', note: 'O fluxo e os recursos são definidos conforme o projeto.', landing: '/bot-imobiliario-franca' },
  familyCare,
  {
    slug: 'smart-leads',
    name: 'J2FX Smart Leads',
    website: 'https://lead.j2fx.com.br/',
    category: 'Prospecção comercial',
    icon: Search,
    color: 'bg-blue-50 text-blue-950',
    stage: 'Uso interno',
    image: '/projetos/smart-leads.svg',
    summary: 'A J2FX identifica empresas locais que podem se beneficiar de um site ou de uma presença digital mais forte.',
    problem: 'Pesquisar empresas, avaliar a presença digital de cada uma e acompanhar as conversas em ferramentas separadas dificulta a escolha dos próximos contatos.',
    solution: 'O Smart Leads reúne pesquisa, análise com IA e acompanhamento comercial. A equipe pode preparar uma abordagem personalizada e acompanhar cada oportunidade até o fechamento.',
    features: [
      'Busca por cidade, categoria e presença digital',
      'Análise de oportunidades com IA',
      'CRM para acompanhar as negociações',
      'Geração de briefings e mensagens personalizadas',
    ],
    audience: 'Equipes comerciais que prospectam negócios locais para serviços digitais.',
    note: 'A J2FX usa esta ferramenta internamente. Fale conosco para avaliar uma solução de prospecção para sua empresa.',
  },
];

export function selectProjectInterest(interest: string) {
  window.sessionStorage.setItem('j2fx-selected-interest', interest);
  window.dispatchEvent(new Event('j2fx-interest-selected'));
}
