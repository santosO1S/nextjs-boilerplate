// Site-wide constants for Viviane Almeida Studio
export const SITE = {
  name: "Viviane Almeida",
  tagline: "Studio de Beleza",
  phone: "+55 11 97550-1809",
  phoneDigits: "5511975501809",
  phoneDisplay: "11 97550-1809",
  whatsappUrl:
    "https://wa.me/5511975501809?text=Ol%C3%A1%20Viviane%2C%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o.",
  instagramHandle: "@almeiida_sal",
  instagramUrl: "https://www.instagram.com/almeiida_sal",
  email: "nina.bahiaoff@gmail.com",
  address: {
    street: "Rua Edson Evaristo Ferreira, 89",
    mapsUrl: "https://maps.google.com/?q=Rua+Edson+Evaristo+Ferreira+89",
  },
};

export const SERVICE_GROUPS = [
  {
    id: "alisamentos",
    title: "Alisamentos & Realinhamentos",
    overline: "Linha principal",
    intro:
      "Alisamento capilar com técnica e protocolo personalizado, mantendo movimento, brilho e a saúde dos fios.",
    services: [
      {
        id: "progressiva-organica",
        name: "Progressiva Orgânica",
        subtitle: "Sem formol",
        description:
          "Tratamento de alinhamento capilar que reduz volume, controla o frizz e proporciona fios mais disciplinados e com brilho intenso. Mantém movimento e naturalidade.",
        priceFrom: "A partir de R$ 120",
        note: "Valor pode variar conforme o tamanho do cabelo.",
      },
      {
        id: "progressiva-formol",
        name: "Progressiva c/ Formol",
        subtitle: "Alinhamento intenso",
        description:
          "Procedimento aplicado apenas na área de crescimento natural, mantendo o comprimento já alinhado e preservando o resultado anterior.",
        priceFrom: "A partir de R$ 150",
        note: "Valor pode variar conforme o tamanho do cabelo.",
      },
      {
        id: "retoque-raiz",
        name: "Retoque da Raiz",
        subtitle: "Manutenção até 3 meses",
        description:
          "Manutenção estratégica para preservar o alisamento já realizado, com consistência e respeito à saúde dos fios.",
        priceFrom: "R$ 150 — 180",
        note: "Janela de até 3 meses para o retoque.",
      },
    ],
  },
  {
    id: "terapias",
    title: "Terapias Capilares",
    overline: "Saúde & nutrição",
    intro:
      "Procedimentos voltados à recuperação, nutrição e fortalecimento da fibra capilar, promovendo saúde, brilho e equilíbrio aos fios.",
    services: [
      {
        id: "reconstrucao-essencial",
        name: "Reconstrução Essencial",
        subtitle: "Reposição proteica",
        description:
          "Tratamento de reposição proteica indicado para fios fragilizados ou quimicamente danificados, promovendo fortalecimento e maior resistência da fibra capilar.",
        priceFrom: "R$ 100",
      },
      {
        id: "reconstrucao-premium",
        name: "Reconstrução Premium",
        subtitle: "Protocolo intensivo",
        description:
          "Versão completa da reconstrução, com camadas de nutrição e selagem para resultados mais duradouros em fios muito comprometidos.",
        priceFrom: "R$ 160",
      },
      {
        id: "cauterizacao-essencial",
        name: "Cauterização Essencial",
        subtitle: "Selagem térmica",
        description:
          "Procedimento de selagem térmica que auxilia na reposição de massa capilar, redução da porosidade e alinhamento dos fios.",
        priceFrom: "R$ 130",
      },
      {
        id: "cauterizacao-premium",
        name: "Cauterização Premium",
        subtitle: "Selagem reforçada",
        description:
          "Cauterização completa com camadas extras de nutrição, ideal para devolver maciez, brilho e o alinhamento natural da fibra.",
        priceFrom: "R$ 180",
      },
    ],
  },
  {
    id: "protocolos",
    title: "Protocolos Especiais",
    overline: "Combos exclusivos",
    intro:
      "Para quem busca uma transformação completa com o melhor custo-benefício. Combinações pensadas pra entregar resultado no mesmo atendimento.",
    services: [
      {
        id: "combo-hidratacao-escova",
        name: "Hidratação + Escova",
        subtitle: "Brilho instantâneo",
        description:
          "Combo perfeito para devolver hidratação aos fios e finalizar com escova impecável. Ideal para o dia a dia ou ocasiões especiais.",
        priceFrom: "R$ 75",
      },
      {
        id: "combo-progressiva-hidratacao",
        name: "Progressiva + Hidratação",
        subtitle: "Transformação completa",
        description:
          "Alisamento progressivo combinado a uma hidratação profunda — fios alinhados, nutridos e com brilho marcante em uma só sessão.",
        priceFrom: "R$ 175",
      },
    ],
  },
];

export const HAIR_LENGTHS = [
  { name: "Extra Curto", detail: "Acima dos ombros" },
  { name: "Curto", detail: "Na altura dos ombros" },
  { name: "Médio", detail: "Até o busto" },
  { name: "Longo", detail: "Abaixo do busto" },
  { name: "Extra Longo", detail: "Até a cintura" },
  { name: "Rapunzel", detail: "Abaixo da cintura" },
];

export const IMAGES = {
  hero: "https://static.prod-images.emergentagent.com/jobs/a8a5a252-7a19-4185-83e4-cb5d0c2127f1/images/37383a3e2af5c1794f038434172d73c4e3212d123339cac47b4015ee979c0a31.png",
  viviane:
    "https://customer-assets.emergentagent.com/job_a8a5a252-7a19-4185-83e4-cb5d0c2127f1/artifacts/yyk58jir_WhatsApp%20Image%202026-04-29%20at%2021.33.58.jpeg",
  aboutAccent:
    "https://static.prod-images.emergentagent.com/jobs/a8a5a252-7a19-4185-83e4-cb5d0c2127f1/images/e46a8f65382f3513942b9662c1ecd50b64edfdcdca95302298d927431c8e05a0.png",
  textureBg:
    "https://static.prod-images.emergentagent.com/jobs/a8a5a252-7a19-4185-83e4-cb5d0c2127f1/images/ce737318796cfc71ad617eed908a137d21396c7017723e195a631d01206a6928.png",
  gallery1:
    "https://images.unsplash.com/photo-1730740505665-511513481bce?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA4Mzl8MHwxfHNlYXJjaHwzfHxzdHJhaWdodCUyMGhhaXIlMjBiYWNrJTIwdmlldyUyMGJydW5ldHRlfGVufDB8fHx8MTc3NzUzNjczM3ww&ixlib=rb-4.1.0&q=85",
  gallery2:
    "https://images.unsplash.com/photo-1643604366389-97233678a75f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA4Mzl8MHwxfHNlYXJjaHwxfHxzdHJhaWdodCUyMGhhaXIlMjBiYWNrJTIwdmlldyUyMGJydW5ldHRlfGVufDB8fHx8MTc3NzUzNjczM3ww&ixlib=rb-4.1.0&q=85",
  salonInterior:
    "https://images.unsplash.com/photo-1719760518176-e124a5bcd025?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzl8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwbW9kZXJuJTIwYmVhdXR5JTIwc2Fsb24lMjBpbnRlcmlvciUyMGVhcnRoJTIwdG9uZXN8ZW58MHx8fHwxNzc3NTM2NzMzfDA&ixlib=rb-4.1.0&q=85",
};
