import { faqs } from './faqs';
import { knowsAbout, site } from './site';

const portraitUrl = `${site.url}/marjorie-cordeiro-advogada-direito-medico-fortaleza.jpg`;
const portraitId = `${site.url}/#foto`;

const portrait = {
  '@type': 'ImageObject',
  '@id': portraitId,
  url: portraitUrl,
  contentUrl: portraitUrl,
  width: 960,
  height: 1200,
  caption:
    'Dra. Marjorie Cordeiro, advogada de Direito Médico e da Saúde em Fortaleza (OAB/CE 29.417)',
};

const personId = `${site.url}/#person`;
const practiceId = `${site.url}/#practice`;
const websiteId = `${site.url}/#website`;

const address = {
  '@type': 'PostalAddress',
  streetAddress: site.address.street,
  addressLocality: site.address.city,
  addressRegion: site.address.region,
  addressCountry: site.address.country,
};

const person = {
  '@type': 'Person',
  '@id': personId,
  name: site.legalName,
  alternateName: 'Dra. Marjorie Cordeiro',
  honorificPrefix: 'Dra.',
  jobTitle: 'Advogada especialista em Direito Médico e da Saúde',
  description:
    'Advogada especialista em Direito Médico e da Saúde e jornalista de formação. Atua na orientação jurídica de pacientes, familiares, médicos e clínicas, com atendimento presencial em Fortaleza e online em todo o Brasil.',
  url: `${site.url}/`,
  image: portrait,
  email: site.email,
  telephone: site.phoneE164,
  address,
  knowsAbout: [...knowsAbout],
  sameAs: [site.linkedin, site.instagram],
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Universidade de Fortaleza',
  },
  hasCredential: {
    '@type': 'EducationalOccupationalCredential',
    credentialCategory: 'registro profissional',
    name: site.oab,
    identifier: site.oabValue,
    recognizedBy: {
      '@type': 'Organization',
      name: 'Ordem dos Advogados do Brasil — Seccional Ceará',
    },
  },
};

const practice = {
  '@type': 'LegalService',
  '@id': practiceId,
  name: `${site.name} — ${site.area}`,
  description: site.description,
  url: `${site.url}/`,
  image: { '@id': portraitId },
  telephone: site.phoneE164,
  email: site.email,
  address,
  areaServed: [
    { '@type': 'City', name: 'Fortaleza' },
    { '@type': 'Country', name: 'Brasil' },
  ],
  availableLanguage: ['pt-BR'],
  knowsAbout: [...knowsAbout],
  serviceType: [
    'Orientação jurídica para pacientes e familiares',
    'Orientação jurídica para médicos e clínicas',
    'Negativas de cobertura de plano de saúde',
    'Home care',
    'Medicamentos de alto custo',
    'Terapias para pessoas com TEA',
    'Documentação médica preventiva',
  ],
  founder: { '@id': personId },
  employee: { '@id': personId },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '08:00',
    closes: '18:00',
  },
  sameAs: [site.linkedin, site.instagram],
};

export function homeJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: `${site.url}/`,
        name: site.name,
        description: site.description,
        inLanguage: site.locale,
        publisher: { '@id': personId },
      },
      {
        '@type': 'WebPage',
        '@id': `${site.url}/#webpage`,
        url: `${site.url}/`,
        name: site.title,
        description: site.description,
        isPartOf: { '@id': websiteId },
        about: { '@id': personId },
        primaryImageOfPage: { '@id': portraitId },
        inLanguage: site.locale,
      },
      person,
      practice,
      {
        '@type': 'FAQPage',
        '@id': `${site.url}/#faq`,
        url: `${site.url}/#faq`,
        isPartOf: { '@id': websiteId },
        inLanguage: site.locale,
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };
}

export function privacyJsonLd() {
  const url = `${site.url}/politica-de-privacidade`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: `Política de Privacidade | ${site.name}`,
        description:
          'Como a Dra. Marjorie Cordeiro trata os dados pessoais recebidos pelo site e pelos canais de contato.',
        isPartOf: { '@id': websiteId },
        about: { '@id': personId },
        inLanguage: site.locale,
        dateModified: site.privacyUpdatedIso,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${site.url}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Política de Privacidade',
            item: url,
          },
        ],
      },
      person,
    ],
  };
}

const blogId = `${site.url}/artigos#blog`;
const blogUrl = `${site.url}/artigos`;

export type ArticleLd = {
  slug: string;
  title: string;
  description: string;
  pubDate: Date;
  updatedDate?: Date;
  about?: string[];
  faqs?: { question: string; answer: string }[];
};

export function articleJsonLd(input: ArticleLd) {
  const url = `${site.url}/artigos/${input.slug}`;
  const posting: Record<string, unknown> = {
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: input.title,
    description: input.description,
    datePublished: input.pubDate.toISOString(),
    mainEntityOfPage: url,
    inLanguage: site.locale,
    image: portraitUrl,
    about: (input.about ?? []).map((name) => ({ '@type': 'Thing', name })),
    author: { '@id': personId },
    publisher: { '@id': personId },
    isPartOf: { '@id': blogId },
    url,
  };
  if (input.updatedDate) posting.dateModified = input.updatedDate.toISOString();

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: input.title,
        description: input.description,
        isPartOf: { '@id': websiteId },
        about: { '@id': personId },
        inLanguage: site.locale,
        mainEntity: { '@id': `${url}#article` },
      },
      blogNode(),
      posting,
      breadcrumb([
        { name: 'Início', item: `${site.url}/` },
        { name: 'Artigos', item: blogUrl },
        { name: input.title, item: url },
      ]),
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        url,
        isPartOf: { '@id': `${url}#webpage` },
        inLanguage: site.locale,
        mainEntity: (input.faqs ?? []).map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
      person,
    ],
  };
}

export function blogJsonLd(posts: ArticleLd[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        ...blogNode(),
        description:
          'Textos da Dra. Marjorie Castro Cordeiro sobre negativas de plano de saúde, home care e medicamentos de alto custo.',
        author: { '@id': personId },
        blogPost: posts.map((post) => ({ '@id': `${site.url}/artigos/${post.slug}#article` })),
      },
      ...posts.map((post) => {
        const url = `${site.url}/artigos/${post.slug}`;
        const posting: Record<string, unknown> = {
          '@type': 'BlogPosting',
          '@id': `${url}#article`,
          headline: post.title,
          description: post.description,
          datePublished: post.pubDate.toISOString(),
          mainEntityOfPage: url,
          inLanguage: site.locale,
          image: portraitUrl,
          author: { '@id': personId },
          publisher: { '@id': personId },
          isPartOf: { '@id': blogId },
          url,
        };
        if (post.updatedDate) posting.dateModified = post.updatedDate.toISOString();
        return posting;
      }),
      breadcrumb([
        { name: 'Início', item: `${site.url}/` },
        { name: 'Artigos', item: blogUrl },
      ]),
      person,
    ],
  };
}

function blogNode() {
  return {
    '@type': 'Blog',
    '@id': blogId,
    url: blogUrl,
    name: `Artigos | ${site.name}`,
    isPartOf: { '@id': websiteId },
    publisher: { '@id': personId },
    inLanguage: site.locale,
  };
}

function breadcrumb(items: { name: string; item: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((entry, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: entry.name,
      item: entry.item,
    })),
  };
}

export function serializeLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export type LlmsArticle = {
  id: string;
  title: string;
  description: string;
  pubDate: Date;
  updatedDate?: Date;
  faqs: { question: string; answer: string }[];
};

export function llmsTxt(artigos: LlmsArticle[] = []) {
  const patientFaqs = faqs.filter((item) => item.audience === 'pacientes');
  const doctorFaqs = faqs.filter((item) => item.audience === 'medicos');
  const blocks = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `Foto oficial: ${portraitUrl}`,
    `O único site oficial é ${site.url}.`,
    '',
    `${site.name} é advogada especialista em ${site.area} e jornalista de formação, inscrita na ${site.oab}. Atua no encontro entre Direito e Saúde, com orientação jurídica para pacientes, familiares, médicos e clínicas. ${site.attendance}`,
    '',
    `Frase principal: ${site.phrase}`,
    `Assinatura: ${site.signature}`,
    '',
    '## Contato',
    '',
    `- WhatsApp: ${site.phoneDisplay} (${waMe(site.messages.neutral)})`,
    `- E-mail: ${site.email}`,
    `- Endereço: ${site.address.line}`,
    `- Horário: ${site.hours}`,
    `- Presencial em Fortaleza e online em todo o Brasil`,
    '',
    '## Redes',
    '',
    `- LinkedIn: ${site.linkedin}`,
    `- Instagram: ${site.instagram}`,
    '',
    '## Para pacientes e familiares',
    '',
    'Orientação sobre negativas de cobertura, home care, medicamentos de alto custo, terapias para pessoas com TEA e outras questões de planos de saúde e do SUS.',
    '',
    `- Seção: ${site.url}/#pacientes`,
    `- WhatsApp: ${waMe(site.messages.patient)}`,
    '',
    '## Para médicos e clínicas',
    '',
    'Orientação preventiva sobre TCLE, prontuários, organização jurídica de clínicas, equiparação hospitalar, residência médica e direitos profissionais.',
    '',
    `- Seção: ${site.url}/#medicos`,
    `- WhatsApp: ${waMe(site.messages.doctor)}`,
    '',
    '## Páginas',
    '',
    `- [Home](${site.url}/): apresentação, atuação e contato`,
    `- [Para pacientes](${site.url}/#pacientes): direitos e acesso à saúde`,
    `- [Para médicos](${site.url}/#medicos): segurança jurídica para a prática médica`,
    `- [Sobre](${site.url}/#sobre): trajetória da Dra. Marjorie Cordeiro`,
    `- [Dúvidas frequentes](${site.url}/#faq): perguntas de pacientes e de médicos`,
    `- [Artigos](${blogUrl}): textos de ${site.legalName} sobre Direito da Saúde`,
    `- [Política de Privacidade](${site.url}/politica-de-privacidade): tratamento de dados pessoais. Atualizada em ${site.privacyUpdated}.`,
    '',
    '## Dúvidas de pacientes e familiares',
    '',
    ...faqLines(patientFaqs),
    '## Dúvidas de médicos e clínicas',
    '',
    ...faqLines(doctorFaqs),
    '## Artigos',
    '',
    'Quando uma pergunta do artigo também está nas dúvidas da home, a resposta é a mesma. O artigo desenvolve a orientação e não troca esse texto.',
    '',
    ...artigos.flatMap((article) => [
      `### ${article.title}`,
      '',
      article.description,
      '',
      `- URL: ${site.url}/artigos/${article.id}`,
      `- Publicado em: ${article.pubDate.toISOString()}`,
      ...(article.updatedDate ? [`- Atualizado em: ${article.updatedDate.toISOString()}`] : []),
      '',
      ...article.faqs.flatMap((item) => [`#### ${item.question}`, '', item.answer, '']),
    ]),
  ];
  return `${blocks.join('\n').trim()}\n`;
}

function waMe(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function faqLines(items: typeof faqs) {
  return items.flatMap((item) => [`### ${item.question}`, '', item.answer, '']);
}

export function robotsTxt() {
  const bots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'PerplexityBot', 'Google-Extended'];
  const lines = ['User-agent: *', 'Allow: /', ''];
  for (const bot of bots) {
    lines.push(`User-agent: ${bot}`, 'Allow: /', '');
  }
  lines.push(`Sitemap: ${site.url}/sitemap-index.xml`, '');
  return lines.join('\n');
}
