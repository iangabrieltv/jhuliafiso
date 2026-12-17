export const CONTACT = {
  name: 'Jhulia Malta',
  shortName: 'Jhulia Malta',
  title: 'Fisioterapeuta Dermatofuncional',
  crefito: '356954-F',
  specialty: 'Fisioterapia Dermatofuncional · Pós-Operatório de Cirurgias Plásticas',
  city: 'Arapiraca/AL',
  coverage: 'Clínica e atendimento a domicílio em Arapiraca/AL',
  addressLine1: 'Centro Médico Life',
  addressLine2: 'Av. Deputada Ceci Cunha, 1103',
  addressDistrict: 'Novo Horizonte, Arapiraca/AL · CEP 57312-675',
  addressFull:
    'Centro Médico Life, Av. Deputada Ceci Cunha, 1103, Novo Horizonte, Arapiraca/AL, CEP 57312-675',
  hoursWeek: 'Segunda a sábado: 08h às 19h',
  hoursWeekend: 'Domingo: fechado',
  whatsappNumber: '5582996432603',
  whatsappFormatted: '(82) 99643-2603',
  whatsappUrl:
    'https://wa.me/5582996432603?text=Ol%C3%A1%2C%20Dra.%20Jhulia!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20um%20atendimento.',
  whatsappHomeUrl:
    'https://wa.me/5582996432603?text=Ol%C3%A1%2C%20Dra.%20Jhulia!%20Vim%20pelo%20site%20e%20gostaria%20de%20saber%20sobre%20o%20atendimento%20a%20domic%C3%ADlio%20em%20Arapiraca.',
  instagramUrl: 'https://www.instagram.com/jhumalta/',
  instagramHandle: '@jhumalta',
  googleBusinessName: 'Jhulia Malta Fisioterapeuta / Pós operatório',
  googleRating: '5,0',
  googleReviewsCount: 23,
  officialDescription:
    'Fisioterapeuta especializada em pós-operatório de cirurgias plásticas, com foco em proporcionar uma recuperação segura, humanizada e com resultados estéticos e funcionais. Busco sempre atender com excelência, utilizando técnicas modernas além de drenagem linfática manual, laserterapia, mobilização tecidual, taping, exercícios específicos, com todos os atendimentos personalizados. Realizo atendimentos em clínica e também a domicílio (com todo o material e suporte necessário), oferecendo comodidade e cuidado completo aos pacientes.',
};

export function getWhatsAppUrl(message?: string): string {
  if (!message) return CONTACT.whatsappUrl;
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface ServiceItem {
  id: string;
  eyebrow: string;
  title: string;
  paragraph1: string;
  paragraph2: string;
  image: string;
  imageAlt: string;
  whatsappUrl: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'pos-operatorio',
    eyebrow: 'SERVIÇO PRINCIPAL · CIRURGIAS PLÁSTICAS',
    title: 'Pós-operatório de cirurgias plásticas',
    paragraph1:
      'Acompanhamento especializado em todas as fases após a cirurgia plástica, com foco em uma recuperação segura, humanizada e cuidadosa para favorecer resultados estéticos e funcionais.',
    paragraph2:
      'Cada sessão combina técnicas modernas como drenagem linfática manual, laserterapia, mobilização tecidual, taping e exercícios específicos, adaptadas às necessidades de cada paciente.',
    image: '/assets/aistudio/foto_d6858295.webp',
    imageAlt: 'Dra. Jhulia Malta em atendimento especializado de pós-operatório de cirurgias plásticas',
    whatsappUrl: getWhatsAppUrl(
      'Olá, Dra. Jhulia! Vim pelo site e gostaria de agendar meu acompanhamento de pós-operatório de cirurgia plástica.'
    ),
  },
  {
    id: 'pos-parto',
    eyebrow: 'CUIDADO MATERNO ACOLHEDOR',
    title: 'Acompanhamento pós-parto',
    paragraph1:
      'Cuidado fisioterapêutico delicado e personalizado para a mulher no puerpério, auxiliando no conforto corporal, na redução de retenção de líquidos e na recuperação dos tecidos.',
    paragraph2:
      'Atendimento respeitoso ao momento de cada mãe, com recursos modernos e opção de atendimento a domicílio com todo o material e suporte necessário.',
    image: '/src/assets/images/jhulia_pos_parto_ia_1797531000993.jpg',
    imageAlt: 'Dra. Jhulia Malta realizando acompanhamento fisioterapêutico pós-parto',
    whatsappUrl: getWhatsAppUrl(
      'Olá, Dra. Jhulia! Vim pelo site e gostaria de agendar acompanhamento pós-parto.'
    ),
  },
  {
    id: 'cicatriz',
    eyebrow: 'REPARO TECIDUAL E MOBILIDADE',
    title: 'Tratamento para cicatriz',
    paragraph1:
      'Intervenção direcionada para melhorar o aspecto, a maleabilidade e o conforto de cicatrizes cirúrgicas ou pós-traumáticas, atuando na prevenção e no cuidado de aderências e retrações.',
    paragraph2:
      'Integra recursos como laserterapia, mobilização tecidual e taping de forma individualizada para apoiar o processo de cicatrização saudável.',
    image: '/src/assets/images/jhulia_tratando_cicatriz_1797530746667.jpg',
    imageAlt: 'Dra. Jhulia Malta realizando tratamento para cicatriz e reparo tecidual em paciente',
    whatsappUrl: getWhatsAppUrl(
      'Olá, Dra. Jhulia! Vim pelo site e gostaria de agendar avaliação para tratamento de cicatriz.'
    ),
  },
  {
    id: 'drenagem-estetica',
    eyebrow: 'LEVEZA E BEM-ESTAR CORPORAL',
    title: 'Drenagem linfática corporal estética',
    paragraph1:
      'Técnica manual suave e rítmica executada com precisão fisioterapêutica para estimular o sistema linfático, aliviar a sensação de inchaço e promover leveza corporal.',
    paragraph2:
      'Realizada em ambiente acolhedor ou no conforto da sua casa, sempre respeitando o ritmo e a sensibilidade do seu corpo.',
    image: '/src/assets/images/jhulia_drenagem_ia_1797531001018.jpg',
    imageAlt: 'Dra. Jhulia Malta realizando drenagem linfática corporal estética',
    whatsappUrl: getWhatsAppUrl(
      'Olá, Dra. Jhulia! Vim pelo site e gostaria de agendar uma drenagem linfática corporal estética.'
    ),
  },
  {
    id: 'depilacao-laser',
    eyebrow: 'TECNOLOGIA E CONFORTO',
    title: 'Depilação a laser',
    paragraph1:
      'Procedimento estético com tecnologia moderna e parâmetros ajustados ao seu fototipo e à sua sensibilidade, conduzido com cuidado dermatofuncional em ambiente clínico estruturado.',
    paragraph2:
      'Cada sessão é planejada de forma personalizada para proporcionar segurança, conforto e praticidade na sua rotina de autocuidado.',
    image: '/src/assets/images/jhulia_depilacao_laser_1797528751165.jpg',
    imageAlt: 'Equipamento moderno de depilação a laser em consultório acolhedor',
    whatsappUrl: getWhatsAppUrl(
      'Olá, Dra. Jhulia! Vim pelo site e gostaria de agendar uma avaliação para depilação a laser.'
    ),
  },
  {
    id: 'remocao-laser',
    eyebrow: 'PRECISÃO E SEGURANÇA',
    title: 'Remoção de micropigmentação e tatuagem',
    paragraph1:
      'Atendimento cuidadoso com tecnologia a laser para remoção gradual e segura de micropigmentação ou tatuagens indesejadas, preservando a integridade da pele.',
    paragraph2:
      'Inclui avaliação individualizada da pele e do pigmento, além de orientações claras de cuidados entre as sessões para uma recuperação tranquila.',
    image: '/src/assets/images/jhulia_remocao_laser_1797528751999.jpg',
    imageAlt: 'Ponteira de laser e óculos de proteção para remoção de micropigmentação e tatuagem',
    whatsappUrl: getWhatsAppUrl(
      'Olá, Dra. Jhulia! Vim pelo site e gostaria de saber mais sobre remoção de micropigmentação e tatuagem.'
    ),
  },
];

export const PAIN_BARRIERS = [
  {
    title: 'Medo de comprometer o resultado da cirurgia',
    description:
      'Depois de investir tempo, saúde e expectativa na cirurgia plástica, surge o receio de não ter o acompanhamento certo nas primeiras semanas de recuperação.',
  },
  {
    title: 'Inchaço, desconforto e sensibilidade intensa',
    description:
      'Edemas, sensação de repuxamento, áreas endurecidas e dificuldade para se movimentar exigem mãos delicadas, conhecimento anatômico e condutas suaves.',
  },
  {
    title: 'Preocupação com fibroses e cicatrizes',
    description:
      'Sem avaliação criteriosa e mobilização tecidual no momento adequado, a cicatrização pode gerar desconfortos, aderências e insegurança estética.',
  },
  {
    title: 'Dificuldade para se deslocar no pós-operatório',
    description:
      'Nos primeiros dias após o procedimento, sair de casa pode ser cansativo, por isso você pode contar com atendimento a domicílio completo e seguro.',
  },
];

export const TECHNIQUES = [
  'Drenagem linfática manual',
  'Laserterapia terapêutica',
  'Mobilização tecidual',
  'Aplicação de taping',
  'Exercícios específicos',
  'Atendimento 100% personalizado',
];

export const CARE_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Escuta acolhedora e entendimento do seu momento',
    description:
      'Antes de iniciar qualquer técnica, conversamos sobre o procedimento realizado ou que você pretende fazer, seus desconfortos atuais e suas expectativas de recuperação.',
  },
  {
    step: '02',
    title: 'Avaliação dermatofuncional detalhada',
    description:
      'Analisamos cuidadosamente a resposta dos tecidos, presença de edema, mobilidade, sensibilidade e evolução cicatricial para definir exatamente o que seu corpo precisa naquele dia.',
  },
  {
    step: '03',
    title: 'Plano personalizado com técnicas modernas',
    description:
      'Combinamos recursos como drenagem linfática manual, laserterapia, mobilização tecidual, taping e exercícios específicos, sem protocolos engessados.',
  },
  {
    step: '04',
    title: 'Acompanhamento próximo na clínica ou em casa',
    description:
      'Você escolhe entre o conforto do consultório ou o atendimento a domicílio em Arapiraca/AL, onde levo todo o material e o suporte necessários para cada etapa.',
  },
];

export interface CareCardItem {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const CARE_CARDS: CareCardItem[] = [
  {
    title: 'Recuperação segura e humanizada',
    description:
      'Olhar atento, delicadeza no toque e cuidado completo para você atravessar o pós-operatório com tranquilidade e confiança.',
    image: '/assets/aistudio/foto_dela_8b8a0e74.webp',
    imageAlt: 'Dra. Jhulia Malta em consultório acolhedor',
  },
  {
    title: 'Técnicas modernas combinadas',
    description:
      'Drenagem linfática manual, laserterapia, mobilização tecidual, taping e exercícios específicos aplicados conforme a sua evolução.',
    image: '/src/assets/images/jhulia_drenagem_ia_1797531001018.jpg',
    imageAlt: 'Dra. Jhulia Malta aplicando drenagem linfática manual com técnicas modernas',
  },
  {
    title: 'Cuidado com cicatriz e tecidos',
    description:
      'Laserterapia e mobilização tecidual suaves para apoiar uma cicatrização confortável e favorecer resultados estéticos e funcionais.',
    image: '/src/assets/images/jhulia_tratando_cicatriz_1797530746667.jpg',
    imageAlt: 'Dra. Jhulia Malta realizando cuidado com cicatriz e tecidos em paciente',
  },
  {
    title: 'Tecnologia a laser com precisão',
    description:
      'Protocolos personalizados em depilação a laser e remoção de micropigmentação e tatuagem em ambiente estruturado.',
    image: '/src/assets/images/jhulia_depilacao_laser_1797528751165.jpg',
    imageAlt: 'Equipamento moderno a laser em consultório acolhedor',
  },
  {
    title: 'Comodidade também a domicílio',
    description:
      'Atendimento no conforto do seu lar em Arapiraca/AL, levando todo o material e o suporte necessários para sua segurança.',
    image: '/src/assets/images/jhulia_pos_parto_ia_1797531000993.jpg',
    imageAlt: 'Dra. Jhulia Malta realizando atendimento humanizado e personalizado',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Como funciona o atendimento pós-operatório de cirurgias plásticas?',
    answer:
      'O acompanhamento é totalmente personalizado de acordo com o procedimento realizado, a liberação médica e a resposta do seu corpo em cada fase. Utilizamos técnicas modernas como drenagem linfática manual, laserterapia, mobilização tecidual, taping e exercícios específicos para favorecer uma recuperação segura, confortável e humanizada.',
  },
  {
    question: 'Posso fazer as sessões de pós-operatório em casa?',
    answer:
      'Sim. Além dos atendimentos na clínica no Centro Médico Life, a Dra. Jhulia Malta realiza atendimentos a domicílio em Arapiraca/AL levando todo o material e o suporte necessários, oferecendo comodidade e cuidado completo especialmente nos primeiros dias após a cirurgia ou no pós-parto.',
  },
  {
    question: 'Quando devo procurar o acompanhamento pós-operatório?',
    answer:
      'O ideal é entrar em contato ainda antes da cirurgia ou logo após o procedimento, seguindo sempre a orientação do seu cirurgião. Assim, planejamos juntos os primeiros cuidados e a melhor logística, seja na clínica ou a domicílio.',
  },
  {
    question: 'Como funciona o tratamento para cicatriz e o acompanhamento pós-parto?',
    answer:
      'No tratamento para cicatriz, avaliamos a fase cicatricial, a mobilidade e o conforto da pele para associar recursos como laserterapia, mobilização tecidual e taping. No acompanhamento pós-parto, o foco é o bem-estar materno, alívio do inchaço e recuperação suave dos tecidos.',
  },
  {
    question: 'Quais são os horários e o endereço da clínica em Arapiraca?',
    answer:
      'A clínica fica no Centro Médico Life, Av. Deputada Ceci Cunha, 1103, Novo Horizonte, Arapiraca/AL, CEP 57312-675. O atendimento acontece de segunda a sábado, das 8h às 19h (domingo fechado), mediante agendamento pelo WhatsApp (82) 99643-2603.',
  },
  {
    question: 'Os procedimentos a laser também são avaliados individualmente?',
    answer:
      'Sim. Tanto a depilação a laser quanto a remoção de micropigmentação e tatuagem passam por avaliação personalizada prévia para alinhar cuidados com a pele, conforto e segurança em cada sessão.',
  },
];

export interface GoogleReviewItem {
  author: string;
  text: string;
}

export const GOOGLE_REVIEWS: GoogleReviewItem[] = [
  {
    author: 'Jenyffer Dias',
    text: 'Minha experiência com a Jhu foi incrível, ela é uma profissional maravilhosa e única, com mãos de fada. Sua calmaria e delicadeza, torna a experiência ainda melhor. Super indico !!',
  },
  {
    author: 'arthur silva',
    text: 'Jhulia é super atenciosa e pensa em cada detalhe. Todos os tratamentos que fiz com ela, foram um sucesso. Super recomendo. A melhor de Arapiraca!',
  },
  {
    author: 'Palloma Freire',
    text: 'Uma profissional maravilhosa e que realmente sabe o que faz, cuidadosa, atenciosa e muito inteligente. Doutora Jhulia eu indico de olhos fechados !!!!!',
  },
  {
    author: 'Katiane Costa',
    text: 'Profissional incrível. Atenciosa, dedicada e pensa nos mínimos detalhes para a experiência do cliente ser a melhor possível. Sou fã e super recomendo',
  },
  {
    author: 'Ana Cristina Melo',
    text: 'Jhulia é muito atenciosa, prestativa e responsável. Todos da clínica, inclusive, oferecem um tratamento muito cuidadoso e humanizado.',
  },
  {
    author: 'Vanessa Santos',
    text: 'Excelente profissional, muito atenciosa, dedicada e cuidadosa. O atendimento é impecável, ambiente agradável e acolhedor. Recomendo de olhos fechados!',
  },
];
