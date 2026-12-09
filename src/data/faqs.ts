// Fonte única das perguntas do site. Artigos reutilizam o id; não reescreva a resposta.

export type FaqAudience = 'pacientes' | 'medicos';

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  audience: FaqAudience;
  priority?: boolean;
}

export const faqs: FaqItem[] = [
  {
    audience: 'pacientes',
    priority: true,
    id: 'plano-negar-tratamento',
    question: 'O plano de saúde pode negar um tratamento indicado pelo médico?',
    answer:
      'Pode haver negativa, mas ela precisa ser analisada conforme o motivo apresentado, o contrato, a indicação médica e as regras aplicáveis. A recusa da operadora não significa, por si só, que a cobertura não seja devida.',
  },
  {
    audience: 'pacientes',
    priority: true,
    id: 'plano-negar-cirurgia',
    question: 'O plano de saúde pode negar uma cirurgia indicada pelo médico?',
    answer:
      'Depende da justificativa da operadora e das circunstâncias do caso. Questões como cobertura contratual, carência, indicação médica e regras da ANS precisam ser consideradas.',
  },
  {
    audience: 'pacientes',
    priority: true,
    id: 'plano-negar-exame',
    question: 'O plano de saúde pode negar um exame solicitado pelo médico?',
    answer:
      'A operadora pode apresentar motivos para a recusa, mas a negativa deve ser justificada. É importante analisar qual exame foi prescrito, a razão clínica e o fundamento utilizado pelo plano.',
  },
  {
    audience: 'pacientes',
    priority: true,
    id: 'plano-negar-fora-do-rol',
    question: 'O plano de saúde pode negar tratamento porque ele não está no rol da ANS?',
    answer:
      'A ausência no rol não encerra automaticamente a análise. Existem situações em que tratamentos não previstos expressamente podem ser discutidos à luz da legislação e dos critérios aplicáveis.',
  },
  {
    audience: 'pacientes',
    priority: true,
    id: 'plano-negar-medicamento',
    question: 'O plano de saúde pode negar medicamento de alto custo?',
    answer:
      'A resposta depende do medicamento, da indicação médica, da forma de uso, do contrato e das normas aplicáveis. Uma negativa deve ser analisada individualmente.',
  },
  {
    audience: 'pacientes',
    priority: true,
    id: 'medicamento-alto-custo-sus',
    question: 'Como conseguir medicamento de alto custo pelo SUS?',
    answer:
      'O caminho depende do medicamento, da indicação clínica e da forma como ele é disponibilizado pelo sistema público. Prescrição, relatório médico e documentos do paciente costumam ser importantes para a análise.',
  },
  {
    audience: 'pacientes',
    priority: true,
    id: 'plano-negar-home-care',
    question: 'O plano de saúde pode negar home care mesmo com indicação médica?',
    answer:
      'A indicação médica é um elemento relevante. Também é necessário avaliar se o atendimento domiciliar substitui uma internação hospitalar, quais cuidados foram prescritos e qual foi a justificativa da operadora.',
  },
  {
    audience: 'pacientes',
    priority: true,
    id: 'home-care-reduzir-interromper',
    question: 'O plano pode reduzir ou interromper um home care que já estava sendo fornecido?',
    answer:
      'Uma redução ou interrupção deve ser analisada com atenção, principalmente quando contraria a indicação médica ou pode comprometer a continuidade do cuidado.',
  },
  {
    audience: 'pacientes',
    priority: true,
    id: 'tea-limite-sessoes',
    question: 'O plano de saúde pode limitar o número de sessões de terapia para uma pessoa com TEA?',
    answer:
      'Há regras e entendimentos específicos sobre terapias multidisciplinares para pessoas com TEA, e limitações impostas pela operadora podem precisar de análise.',
  },
  {
    audience: 'pacientes',
    priority: true,
    id: 'tea-negar-aba',
    question: 'O plano de saúde pode negar terapia ABA para uma pessoa com autismo?',
    answer:
      'A indicação profissional, a necessidade clínica, a estrutura da rede credenciada e a justificativa da operadora precisam ser avaliadas.',
  },
  {
    audience: 'pacientes',
    id: 'plano-cancelar-contrato',
    question: 'O plano de saúde pode cancelar o contrato durante um tratamento?',
    answer:
      'Existem situações em que a continuidade do tratamento precisa ser considerada antes da interrupção da cobertura. O tipo de contrato e o motivo do cancelamento são fundamentais para a análise.',
  },
  {
    audience: 'pacientes',
    id: 'reajuste-abusivo',
    question: 'Como saber se o reajuste do plano de saúde é abusivo?',
    answer:
      'Um reajuste elevado não é automaticamente ilegal. É necessário verificar o tipo de plano, o índice aplicado, a justificativa apresentada e as regras correspondentes ao contrato.',
  },
  {
    audience: 'pacientes',
    id: 'reembolso-fora-da-rede',
    question: 'O plano deve reembolsar atendimento fora da rede credenciada quando não há profissional disponível?',
    answer:
      'Em determinadas situações, como inexistência de rede apta ou circunstâncias excepcionais, pode haver discussão sobre reembolso. O caso depende da situação concreta e das regras do plano.',
  },
  {
    audience: 'pacientes',
    id: 'entrar-na-justica',
    question: 'Preciso entrar na Justiça para resolver uma negativa do plano?',
    answer:
      'Nem sempre. Dependendo da situação, existem medidas que podem ser avaliadas antes de uma ação judicial. A análise do caso indica qual caminho faz sentido.',
  },
  {
    audience: 'pacientes',
    id: 'negativa-encerra-possibilidades',
    question: 'Uma negativa do plano encerra as possibilidades?',
    answer:
      'Não necessariamente. A negativa deve ser analisada junto com a prescrição médica, o contrato e as regras aplicáveis ao caso.',
  },
  {
    audience: 'pacientes',
    id: 'documentos-primeiro-contato',
    question: 'Quais documentos devo reunir antes do primeiro contato?',
    answer:
      'Em geral, relatório ou prescrição médica indicando o tratamento ou medicação, a negativa do plano, preferencialmente por escrito, e os dados do contrato. Se algum documento estiver faltando, isso não impede o primeiro contato.',
  },
  {
    audience: 'pacientes',
    id: 'atendimento-online',
    question: 'Como funciona o atendimento online?',
    answer:
      'A orientação é feita por videochamada ou presencial, com envio dos documentos em formato digital, para clientes de todo o Brasil.',
  },
  {
    audience: 'pacientes',
    id: 'familiar-pode-buscar',
    question: 'Sou familiar, e não o paciente. Posso buscar orientação?',
    answer:
      'Sim. Muitas vezes é um familiar quem dá o primeiro passo. Dependendo do caso, documentos ou autorização do paciente podem ser necessários, e isso é explicado no atendimento.',
  },
  {
    audience: 'pacientes',
    id: 'plano-nao-respondeu',
    question: 'O plano de saúde não respondeu meu pedido. O que devo fazer?',
    answer:
      'Vale guardar o número de protocolo, a data do pedido e os documentos enviados. A falta de resposta também pode ser analisada na orientação.',
  },
  {
    audience: 'pacientes',
    id: 'depois-da-analise',
    question: 'O que acontece depois da análise inicial?',
    answer:
      'A Dra. Marjorie Cordeiro explica o que foi identificado e quais caminhos podem ser considerados. A decisão sobre como seguir é sempre sua.',
  },
  {
    audience: 'medicos',
    id: 'tcle-obrigatorio',
    question: 'O TCLE é obrigatório em todo procedimento médico?',
    answer:
      'O dever de informar e obter consentimento é central na prática médica, mas a forma de documentá-lo pode variar conforme o procedimento e o contexto. Em situações que envolvem maior risco ou complexidade, a formalização escrita ganha especial importância.',
  },
  {
    audience: 'medicos',
    id: 'tcle-modelo-generico',
    question: 'Um modelo genérico de TCLE serve para todos os procedimentos?',
    answer:
      'Não é recomendável tratar procedimentos diferentes como se tivessem os mesmos riscos, alternativas e particularidades. O documento deve refletir adequadamente a realidade do atendimento e utilizar linguagem compreensível ao paciente.',
  },
  {
    audience: 'medicos',
    id: 'copia-prontuario',
    question: 'O paciente pode pedir uma cópia do prontuário médico?',
    answer:
      'Sim. O acesso do paciente ao próprio prontuário é protegido pelas normas éticas médicas, respeitados os critérios de sigilo e as situações previstas na regulamentação.',
  },
  {
    audience: 'medicos',
    id: 'guarda-prontuario',
    question: 'Por quanto tempo uma clínica deve guardar o prontuário médico?',
    answer:
      'Existem regras específicas sobre guarda e digitalização de prontuários. O prazo e a forma de armazenamento precisam observar a legislação e as normas profissionais aplicáveis.',
  },
  {
    audience: 'medicos',
    id: 'notificacao-crm',
    question: 'Recebi uma notificação ou denúncia no CRM. O que devo fazer?',
    answer:
      'É importante identificar exatamente qual procedimento foi instaurado, observar os prazos, preservar os registros do atendimento e analisar a documentação antes de apresentar qualquer manifestação.',
  },
  {
    audience: 'medicos',
    id: 'equiparacao-hospitalar',
    question: 'Minha clínica pode ter direito à equiparação hospitalar?',
    answer:
      'Nem toda clínica se enquadra. A possibilidade depende das atividades efetivamente prestadas, da estrutura da empresa e dos requisitos tributários e jurídicos aplicáveis.',
  },
  {
    audience: 'medicos',
    id: 'auxilio-moradia',
    question: 'Médico residente tem direito a auxílio-moradia?',
    answer:
      'Existe regulamentação específica para moradia e auxílio-moradia de médicos residentes, e houve mudanças recentes nas regras e percentuais. A análise precisa considerar o período da residência e a situação da instituição responsável pelo programa.',
  },
  {
    audience: 'medicos',
    id: 'medicos-podem-buscar',
    question: 'Médicos também podem buscar orientação?',
    answer:
      'Sim. A orientação a médicos e clínicas é preventiva e envolve temas como TCLE, prontuários, documentação e direitos profissionais.',
  },
  {
    audience: 'medicos',
    id: 'orientacao-so-com-problema',
    question: 'Preciso procurar orientação jurídica somente quando existe um problema?',
    answer:
      'Não. A orientação preventiva pode ajudar a revisar documentos, esclarecer dúvidas e organizar aspectos jurídicos da prática antes que exista um conflito.',
  },
  {
    audience: 'medicos',
    id: 'clinicas-orientacao',
    question: 'Clínicas também podem buscar orientação jurídica?',
    answer:
      'Sim. A atuação pode envolver documentação, organização jurídica da prestação de serviços e outros aspectos da rotina da clínica.',
  },
  {
    audience: 'medicos',
    id: 'documentos-adequados',
    question: 'Como saber se meus documentos estão adequados à minha prática?',
    answer:
      'Uma revisão preventiva compara os termos, prontuários e documentos usados no dia a dia com a prática real e as normas aplicáveis, apontando o que pode ser ajustado.',
  },
  {
    audience: 'medicos',
    id: 'orientacoes-sigilosas',
    question: 'As orientações são sigilosas?',
    answer:
      'Sim. As informações compartilhadas na orientação jurídica são protegidas pelo sigilo profissional do advogado.',
  },
  {
    audience: 'medicos',
    id: 'atende-pacientes-e-medicos',
    question: 'A Dra. Marjorie Cordeiro atende pacientes e médicos. Como isso funciona?',
    answer:
      'Cada caso é analisado individualmente antes do atendimento, com a verificação das partes envolvidas, para garantir independência profissional e evitar qualquer situação incompatível.',
  },
];
