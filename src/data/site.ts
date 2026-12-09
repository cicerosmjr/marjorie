export const site = {
  name: 'Dra. Marjorie Cordeiro',
  givenName: 'Marjorie Cordeiro',
  legalName: 'Marjorie Castro Cordeiro',
  url: 'https://marjoriecordeiro.adv.br',
  title: 'Advogada de Direito Médico e da Saúde | Dra. Marjorie Cordeiro',
  description:
    'Orientação jurídica para pacientes e médicos em Direito Médico e da Saúde. Negativas de plano, home care e medicamentos. Fortaleza e online em todo o Brasil.',
  locale: 'pt-BR',
  area: 'Direito Médico e da Saúde',
  signature: 'Clareza para decidir. Segurança para agir.',
  phrase: 'Clareza jurídica para decisões importantes em saúde.',
  line: 'Atuação para pacientes e profissionais médicos.',
  oab: 'OAB/CE nº 29.417',
  oabValue: '29417',
  email: 'marjoriecordeiro@gmail.com',
  phoneDisplay: '(85) 98119-1112',
  phoneE164: '+5585981191112',
  whatsappNumber: '5585981191112',
  hours: 'segunda a sexta, 08h às 18h',
  address: {
    street: 'Rua Dr. Gilberto Studart, 55, salas 417 e 418, torre Sul, Duets Office Tower',
    city: 'Fortaleza',
    region: 'CE',
    country: 'BR',
    line: 'Rua Dr. Gilberto Studart, 55, salas 417 e 418, torre Sul, Duets Office Tower, Fortaleza-CE',
  },
  attendance: 'Atendimento presencial em Fortaleza e online em todo o Brasil.',
  linkedin: 'https://www.linkedin.com/in/marjorie-cordeiro-491b8422/',
  instagram: 'https://www.instagram.com/marjoriecordeiro_/',
  privacyUpdated: '26 de outubro de 2026',
  privacyUpdatedIso: '2026-10-26',
  messages: {
    neutral: 'Olá, Dra. Marjorie. Gostaria de orientação.',
    patient: 'Olá, Dra. Marjorie. Sou paciente ou familiar e gostaria de orientação.',
    doctor: 'Olá, Dra. Marjorie. Sou médico(a) e gostaria de orientação.',
  },
} as const;

export const authorByline = `Dra. ${site.legalName} · ${site.oab}`;

export function waLink(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const patientTeasers = [
  {
    title: 'Negativas de cobertura',
    text: 'Exames, tratamentos e cirurgias com cobertura negada pelo plano de saúde.',
  },
  {
    title: 'Home care',
    text: 'Negativas ou dificuldades na assistência domiciliar indicada pelo médico.',
  },
  {
    title: 'Medicamentos de alto custo',
    text: 'Acesso e cobertura de medicamentos prescritos.',
  },
  {
    title: 'Terapias para pessoas com TEA',
    text: 'Cobertura e acesso às terapias indicadas.',
  },
] as const;

export const patientFronts = [
  {
    icon: 'document',
    title: 'Negativas de cobertura',
    text: 'O plano negou um exame, tratamento ou cirurgia indicado pelo médico? A análise considera o motivo da negativa, os documentos médicos e o contrato.',
  },
  {
    icon: 'home',
    title: 'Home care',
    text: 'O plano negou ou dificultou a assistência domiciliar indicada? A análise considera a indicação médica, a situação do paciente e as regras de cobertura.',
  },
  {
    icon: 'bottle',
    title: 'Medicamentos de alto custo',
    text: 'O acesso a um medicamento prescrito foi negado ou está difícil? A análise considera a prescrição, a cobertura e a forma de fornecimento.',
  },
  {
    icon: 'hands',
    title: 'Terapias para pessoas com TEA',
    text: 'A família encontrou dificuldades na cobertura das terapias indicadas? A análise considera a indicação, a continuidade do tratamento e as regras aplicáveis.',
  },
] as const;

export const patientTags = [
  'tratamentos oncológicos',
  'doenças raras',
  'cobertura fora do rol da ANS',
  'reajustes de plano de saúde',
  'cancelamento ou rescisão de plano',
  'carência e portabilidade',
  'reembolso',
  'tratamentos e medicamentos pelo SUS',
  'responsabilidade civil de hospitais e clínicas',
] as const;

export const doctorTags = [
  'TCLE e termos de consentimento',
  'prontuários e documentação',
  'relação médico-paciente',
  'organização jurídica da prática e de clínicas',
  'direitos profissionais',
  'atualizações jurídicas e regulatórias',
] as const;

export const doctorFronts = [
  {
    icon: 'signature',
    title: 'TCLE e termos de consentimento',
    text: 'Seu termo de consentimento descreve os riscos do procedimento que você realiza? A orientação revisa e estrutura os termos para que reflitam a sua prática.',
  },
  {
    icon: 'folder',
    title: 'Prontuários e documentação',
    text: 'Seus registros de atendimento estão organizados e completos? A orientação ajuda a estruturar prontuários e documentos que dão segurança à prática médica.',
  },
  {
    icon: 'building',
    title: 'Clínicas e equiparação hospitalar',
    text: 'Sua clínica realiza procedimentos que podem permitir um tratamento tributário diferenciado? A orientação analisa a organização jurídica da clínica e a possibilidade de equiparação hospitalar.',
  },
  {
    icon: 'badge',
    title: 'Residência médica e direitos profissionais',
    text: 'Você é médico residente e não sabe quais direitos tem durante a residência? A orientação esclarece temas como auxílio-moradia e outros direitos profissionais.',
  },
] as const;

export const methodSteps = [
  {
    title: 'Ouvir',
    text: 'Conhecer a situação e o contexto de quem procura orientação.',
  },
  {
    title: 'Entender',
    text: 'Identificar as questões jurídicas envolvidas.',
  },
  {
    title: 'Analisar',
    text: 'Avaliar documentos, informações e particularidades do caso.',
  },
  {
    title: 'Orientar',
    text: 'Explicar com clareza os caminhos possíveis.',
  },
  {
    title: 'Agir',
    text: 'Conduzir os próximos passos jurídicos, quando necessário.',
  },
] as const;

export const contactSteps = [
  {
    title: 'Conte sua situação',
    text: 'Envie uma mensagem pelo WhatsApp com um breve resumo do que está acontecendo.',
  },
  {
    title: 'Reúna os documentos',
    text: 'Tenha em mãos o que estiver disponível, como relatório médico indicando o tratamento, negativa do plano de saúde, dados do contrato do plano de saúde e documento de identificação.',
  },
  {
    title: 'Receba o retorno',
    text: 'O retorno é feito em até 24 horas para agendar a orientação, online ou presencial.',
  },
] as const;

export const credentials = [
  'Direito pela Universidade de Fortaleza, 2014',
  'Pós-graduação em processo penal e penal',
  'Mestranda na Universidade Católica Portuguesa — UCP Porto',
  'Especialização em Direito Médico e da Saúde',
  'Jornalista de formação',
] as const;

export type { FaqAudience, FaqItem } from './faqs';
export { faqs } from './faqs';

export const formProfiles = ['Paciente', 'Familiar', 'Médico', 'Clínica', 'Outro'] as const;

export const formSubjects = [
  'Negativa de cobertura',
  'Home care',
  'Medicamento de alto custo',
  'Terapias para TEA',
  'Plano de saúde',
  'Questão relacionada ao SUS',
  'Direito Médico para médicos',
  'Documentação / TCLE / prontuário',
  'Clínica / prática médica',
  'Outro',
] as const;

export const privacySections = [
  {
    title: '1. Quem cuida dos seus dados',
    paragraphs: [
      'A Dra. Marjorie Cordeiro, inscrita na OAB/CE nº 29.417, é responsável pelos dados pessoais recebidos por meio deste site e dos canais de contato utilizados no atendimento.',
    ],
  },
  {
    title: '2. Quais dados podem ser recebidos',
    paragraphs: ['Podem ser recebidos dados como:'],
    items: [
      'nome',
      'telefone',
      'e-mail',
      'informações enviadas por você no contato',
      'documentos necessários para compreender a situação apresentada',
      'quando necessário, informações de saúde relacionadas ao caso',
    ],
    after: [
      'Também podem ser coletados dados de navegação, como páginas acessadas, dispositivo utilizado e origem da visita, por meio de ferramentas de análise do site.',
    ],
  },
  {
    title: '3. Como esses dados são utilizados',
    paragraphs: ['Os dados podem ser utilizados para:'],
    items: [
      'responder ao seu contato',
      'agendar atendimento',
      'compreender e analisar a situação apresentada',
      'prestar os serviços jurídicos contratados',
      'cumprir obrigações legais e profissionais',
      'melhorar o funcionamento e o conteúdo do site',
    ],
    after: ['Os dados não são vendidos nem compartilhados para fins comerciais.'],
  },
  {
    title: '4. Compartilhamento e segurança',
    paragraphs: [
      'As informações podem ser compartilhadas apenas quando isso for necessário para o atendimento, para o funcionamento dos serviços utilizados ou para o cumprimento de obrigação legal.',
      'Podem estar envolvidos, por exemplo, serviços de hospedagem, e-mail, WhatsApp, armazenamento e outras ferramentas necessárias ao atendimento.',
      'As informações compartilhadas no contexto da atuação jurídica também estão sujeitas ao sigilo profissional da advocacia.',
    ],
  },
  {
    title: '5. Cookies e dados de navegação',
    paragraphs: [
      'O site pode utilizar cookies e ferramentas de análise para entender como a página é utilizada e melhorar sua experiência.',
      'Quando houver cookies que dependam de autorização, você poderá aceitar, rejeitar ou ajustar suas preferências no aviso apresentado pelo site.',
    ],
  },
  {
    title: '6. Seus direitos',
    paragraphs: ['Você pode solicitar informações sobre seus dados pessoais, inclusive:'],
    items: [
      'confirmação sobre o uso dos seus dados',
      'acesso às informações',
      'correção de dados incorretos ou desatualizados',
      'informações sobre compartilhamentos',
      'outras solicitações previstas na legislação aplicável',
    ],
    after: [
      'Alguns dados podem precisar ser mantidos pelo período necessário para cumprimento de obrigações legais ou para o exercício regular de direitos.',
    ],
  },
  {
    title: '7. Contato',
    paragraphs: [
      'Para dúvidas ou solicitações relacionadas aos seus dados pessoais, entre em contato pelo e-mail: marjoriecordeiro@gmail.com',
    ],
  },
  {
    title: '8. Atualizações',
    paragraphs: [
      'Esta Política de Privacidade pode ser atualizada sempre que necessário. A versão mais recente estará disponível nesta página.',
    ],
  },
] as const;

export const knowsAbout = [
  'Direito Médico e da Saúde',
  'Negativas de cobertura de plano de saúde',
  'Home care',
  'Medicamentos de alto custo',
  'Terapias para pessoas com TEA',
  'Planos de saúde',
  'Sistema Único de Saúde',
  'TCLE e prontuário médico',
  'Direitos de médicos residentes',
  'Equiparação hospitalar',
] as const;
