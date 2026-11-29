import { Language } from "@/contexts/LanguageContext";

export interface TimelineEntry {
  id: string;
  type: "academic" | "professional";
  institution: string;
  logo: string;
  role: string;
  startDate: string;
  endDate: string;
  description: string;
  tags?: string[];
  link?: { label: string; url: string };
}

export interface Publication {
  id: string;
  title: string;
  abstract: string;
  image: string;
  link: string;
  year: string;
  journal: string;
}

export interface Dissertation {
  label: string;
  degree: string;
  title: string;
  abstract: string;
  image: string;
  link: string;
  year: string;
  institution: string;
  advisorLabel: string;
  advisor: string;
  advisorUrl: string;
  readBtn: string;
  tags: string[];
  abstractLabel: string;
  keywordsLabel: string;
  figureCaption: string;
}

export interface Project {
  id: string;
  name: string;
  image: string;
  startDate: string;
  endDate: string;
  description: string;
  repoUrl: string;
  demoUrl: string;
  tags: string[];
  featured?: boolean;
  status?: string;
}

export interface Mod {
  id: string;
  name: string;
  description: string;
  curseforgeUrl: string;
  repoUrl: string;
  /** Caminho em /public, ex.: "/images/mods/meu-mod.png". Sem ícone, usa um genérico. */
  icon?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export interface SocialLink {
  id: string;
  name: string;
  url: string;
  ariaLabel: string;
}

export const socialLinks: SocialLink[] = [
  {
    id: "github",
    name: "GitHub",
    url: "https://github.com/JoseBieco",
    ariaLabel: "Visitar perfil no GitHub",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/josebieco/",
    ariaLabel: "Visitar perfil no LinkedIn",
  },
  {
    id: "email",
    name: "Email",
    url: "mailto:josebieco@gmail.com",
    ariaLabel: "Enviar email",
  },
];

export const translations = {
  pt: {
    nav: [
      { id: "about", label: "Sobre", href: "#about" },
      { id: "timeline", label: "Trajetória", href: "#timeline" },
      { id: "skills", label: "Competências", href: "#skills" },
      { id: "publications", label: "Publicações", href: "#publications" },
      { id: "projects", label: "Projetos", href: "#projects" },
      { id: "contact", label: "Contato", href: "#contact" },
    ],
    hero: {
      welcome: "Bem-vindo ao meu portfólio",
      roles: [
        "Doutorando no ICMC-USP",
        "Pesquisador",
        "Desenvolvedor de Software",
        "Especialista em Otimização",
      ],
      name: "José Eduardo Saroba Bieco",
      headline: "Pesquisador & Desenvolvedor de Software",
      specialization:
        "Otimização Combinatória • Machine Learning • Problemas Inversos",
      bio: "Sou pesquisador e desenvolvedor com foco em resolver problemas complexos na interseção de Otimização Combinatória, Machine Learning e Problemas Inversos. Tenho experiência tanto na área acadêmica quanto no mercado, desenvolvendo ferramentas, sistemas web full-stack e algoritmos que buscam aliar rigor científico à aplicabilidade. Meu grande objetivo é transformar modelos matemáticos e de inteligência artificial em soluções escaláveis, interativas e intuitivas.",
      profileImage: "/images/foto.jpg?height=400&width=400",
      email: "josebieco@gmail.com",
      ctaProjects: "Ver projetos",
      ctaContact: "Entrar em contato",
      flipHint: "Clique na foto para virar",
      stats: {
        years: "anos de experiência",
        publications: "publicações",
        projects: "projetos",
        degrees: "pós-graduações",
      },
    },
    timeline: {
      title: "Trajetória",
      subtitle:
        "Minha jornada acadêmica e profissional em pesquisa e desenvolvimento de software.",
      academic: "Acadêmico",
      professional: "Profissional",
      ongoing: "Em andamento",
      all: "Todos",
      filterLabel: "Filtrar trajetória",
      units: {
        year: "ano",
        years: "anos",
        month: "mês",
        months: "meses",
        and: "e",
      },
      entries: [
        {
          id: "edu-0",
          type: "academic",
          institution: "Universidade de São Paulo (USP) - ICMC",
          logo: "/images/ensino_empresa/icmc.png",
          role: "Doutorado em Ciências da Computação e Matemática Computacional",
          startDate: "Nov 2026",
          endDate: "Presente",
          description:
            "Doutorado em andamento no ICMC-USP, com pesquisa nas áreas de Otimização Combinatória e Problemas Inversos.",
        },
        {
          id: "edu-1",
          type: "academic",
          institution: "Universidade de São Paulo (USP) - ICMC",
          logo: "/images/ensino_empresa/icmc.png",
          role: "Mestrado em Ciências da Computação e Matemática Computacional",
          startDate: "Jul 2024",
          endDate: "Ago 2026",
          description:
            "Pesquisa focada em Otimização e Problemas Inversos. Desenvolvimento de métodos exatos e metaheurísticas (como Busca Tabu) aplicados a problemas complexos de alocação e escalonamento de docentes.",
          tags: ["Busca Tabu", "MILP", "Problemas Inversos", "Sistema Web"],
          link: {
            label: "Ver dissertação",
            url: "https://repositorio.usp.br/item/003329249",
          },
        },
        {
          id: "edu-2",
          type: "academic",
          institution: "Universidade Tecnológica Federal do Paraná (UTFPR)",
          logo: "/images/ensino_empresa/utfpr.png",
          role: "Especialização em Inteligência Artificial",
          startDate: "Jan 2024",
          endDate: "Mai 2025",
          description:
            "Aprofundamento prático e teórico em Machine Learning, Deep Learning, Visão Computacional, Processamento de Linguagem Natural, Big Data e Meta-Heurísticas para Otimização Combinatória.",
          tags: [
            "Machine Learning",
            "Deep Learning",
            "Visão Computacional",
            "PLN",
            "Big Data",
            "Meta-heurísticas",
          ],
        },
        {
          id: "prof-1",
          type: "professional",
          institution: "Centro Universitário Facens",
          logo: "/images/ensino_empresa/facens.jpg",
          role: "Analista de Sistemas Pleno",
          startDate: "Nov 2022",
          endDate: "Jun 2024",
          description:
            "Administração de SQL Server com implantação de cluster (WSFC). Atuação na manutenção e atualização do TOTVS RM, implementação de processos para o Diploma Digital do MEC e gestão de integrações via ETL com o Canvas LMS.",
          tags: ["SQL Server", "WSFC", "TOTVS RM", "ETL", "Canvas LMS"],
        },
        {
          id: "prof-2",
          type: "professional",
          institution: "Centro Universitário Facens",
          logo: "/images/ensino_empresa/facens.jpg",
          role: "Analista de Desenvolvimento de Sistemas Junior",
          startDate: "Abr 2022",
          endDate: "Out 2022",
          description:
            "Gestão do projeto de implantação do APP Meu RH. Desenvolvimento de processos, consultas SQL, relatórios e fórmulas visuais no TOTVS RM. Atuação técnica em integrações de sistemas acadêmicos e CRMs (Rubeus e Prova Fácil).",
          tags: ["TOTVS RM", "SQL", "Integrações", "Gestão de Projeto"],
        },
        {
          id: "prof-3",
          type: "professional",
          institution: "Likkn Software",
          logo: "/images/ensino_empresa/likkn_software.jpg",
          role: "Desenvolvedor Web Junior FullStack",
          startDate: "Fev 2021",
          endDate: "Abr 2022",
          description:
            "Desenvolvimento ponta a ponta. Front-end com React, TypeScript e Material-UI. Back-end (APIs REST) com Laravel e PHP. Gerenciamento de infraestrutura na AWS (EC2, Amplify) e uso de Docker. Integração de SAP com Microsoft SharePoint.",
          tags: [
            "React",
            "TypeScript",
            "Material UI",
            "Laravel",
            "PHP",
            "AWS",
            "Docker",
          ],
        },
        {
          id: "edu-3",
          type: "academic",
          institution: "Centro Universitário Facens",
          logo: "/images/ensino_empresa/facens.jpg",
          role: "Bacharelado em Engenharia de Computação",
          startDate: "Jan 2019",
          endDate: "Dez 2023",
          description:
            "Formação com forte base em engenharia de software e algoritmos. Trabalho de Conclusão de Curso voltado para o aprimoramento de imagens médicas (CGAN) para detecção de Glaucoma e Retinopatia Diabética.",
          tags: [
            "Engenharia de Software",
            "Algoritmos",
            "CGAN",
            "Imagens Médicas",
          ],
        },
      ] as TimelineEntry[],
    },
    skills: {
      title: "Competências",
      subtitle:
        "Ferramentas e métodos que uso para levar um problema do modelo matemático até um sistema em produção.",
      groups: [
        {
          id: "optimization",
          title: "Otimização & Pesquisa Operacional",
          items: [
            "MILP",
            "Busca Tabu",
            "Branch and Bound",
            "Dual Simplex",
            "Decomposição de Benders",
            "Programação Dinâmica",
            "Meta-heurísticas",
            "Problemas Inversos",
          ],
        },
        {
          id: "ml",
          title: "Machine Learning & IA",
          items: [
            "Deep Learning",
            "CGAN",
            "Visão Computacional",
            "PLN",
            "Big Data",
            "Redes Complexas",
            "Modelos SIR / SEIS",
          ],
        },
        {
          id: "web",
          title: "Desenvolvimento de Software",
          items: [
            "React",
            "Next.js",
            "TypeScript",
            "Material UI",
            "Laravel",
            "PHP",
            "APIs REST",
            "Java",
            "Minecraft Forge",
          ],
        },
        {
          id: "infra",
          title: "Dados & Infraestrutura",
          items: [
            "SQL Server",
            "Cluster WSFC",
            "ETL",
            "AWS (EC2, Amplify)",
            "Docker",
            "TOTVS RM",
          ],
        },
      ] as SkillGroup[],
    },
    research: {
      title: "Áreas de Pesquisa",
      subtitle:
        "Pequenas simulações reais dos problemas com que trabalho. Elas rodam direto no navegador.",
      replay: "Reiniciar",
      labels: {
        iteration: "iter",
        best: "melhor",
        step: "passo",
        error: "erro",
        truth: "real",
        estimate: "estimativa",
        leader: "líder",
        follower: "seguidor",
        inertia: "inércia",
        nodes: "nós",
      },
      items: {
        bilevel: {
          title: "Otimização Bilevel",
          caption:
            "Problemas hierárquicos: o líder escolhe x antecipando a resposta ótima y*(x) do seguidor. Cada decisão do líder exige resolver o problema do seguidor.",
        },
        kmeans: {
          title: "Aprendizado Não Supervisionado",
          caption:
            "K-means agrupando dados sem rótulos: alterna entre atribuir cada ponto ao centróide mais próximo e recalcular os centróides.",
        },
        tabu: {
          title: "Busca Tabu",
          caption:
            "A busca proíbe movimentos recentes (×) para escapar de mínimos locais. É a meta-heurística por trás do Distribuidor de Carga.",
        },
        branchAndBound: {
          title: "Branch and Bound",
          caption:
            "Uma mochila 0/1 resolvida por ramificação: ramos inviáveis ou cujo limitante da relaxação linear não supera a melhor solução (★) são podados.",
        },
        sir: {
          title: "Processos em Redes Complexas",
          caption:
            "Epidemia SIR se propagando por uma rede: suscetíveis, infectados e recuperados, como no projeto PainterPallet Dynamics.",
        },
        inverse: {
          title: "Problemas Inversos",
          caption:
            "Recuperar o sinal original a partir de uma observação borrada e ruidosa, pela iteração de Landweber.",
        },
      },
    },
    publications: {
      title: "Pesquisa & Publicações",
      subtitle:
        "Artigos acadêmicos e contribuições científicas nas áreas de otimização, machine learning e problemas inversos.",
      readBtn: "Ler artigo",
      papersTitle: "Artigos",
      dissertation: {
        label: "Dissertação de Mestrado",
        degree: "Dissertação de mestrado, ICMC-USP, 2026",
        abstractLabel: "Resumo",
        keywordsLabel: "Palavras-chave",
        figureCaption:
          "Interface do sistema, com vários usuários editando a atribuição ao mesmo tempo.",
        title: "Otimizando a Atribuição Docentes: Um Sistema Web Interativo",
        abstract:
          "Este trabalho aborda o Problema de Atribuição de Docentes (Faculty Assignment Problem - FAP) no contexto do Departamento de Matemática Aplicada e Estatística (SME) do Instituto de Ciências Matemáticas e de Computação (ICMC) da Universidade de São Paulo (USP). Dada a natureza NP-Difícil do problema e a necessidade de equilibrar preferências individuais com as necessidades institucionais, propõe-se uma plataforma de suporte à tomada de decisão que integra duas abordagens complementares de resolução: a metaheurística Busca Tabu (TS) e um método exato baseado em Programação Linear Inteira Mista (MILP). A formulação destaca-se pelo tratamento formal de simetrias no poliedro de soluções e pela incorporação de um mecanismo de justiça histórica (sistema de saldos). Além do núcleo algorítmico, o sistema inova ao oferecer um ambiente web com colaboração síncrona, permitindo a atuação simultânea de múltiplos usuários, e um assistente de suporte baseado em inteligência artificial generativa (Retrieval-Augmented Generation - RAG). A ferramenta encontra-se em uso pela comissão de carga docente, contribuindo significativamente para a redução do esforço manual e de conflitos, além de proporcionar maior transparência no processo de atribuição.",
        image: "/images/projetos/distribuidor-de-carga/mouses_usuarios.png",
        link: "https://repositorio.usp.br/item/003329249",
        year: "2026",
        institution: "Universidade de São Paulo (USP) - ICMC",
        advisorLabel: "Orientador",
        advisor: "Prof. Dr. Elias Salomão Helou Neto",
        advisorUrl:
          "https://busca-cv-lattes.cnpq.br/curriculo/5434724108176150",
        readBtn: "Ler dissertação",
        tags: [
          "Otimização Combinatória",
          "FAP",
          "Busca Tabu",
          "MILP",
          "Colaboração Síncrona",
        ],
      } as Dissertation,
      entries: [
        {
          id: "pub-1",
          title:
            "Uma Ferramenta Baseada em Busca Tabu para Alocação de Docentes",
          abstract:
            "Uma ferramenta computacional que utiliza a meta-heurística de Busca Tabu para otimizar o problema de atribuição de professores a turmas, visando equilibrar restrições institucionais e preferências individuais.",
          image: "/images/publicacoes/sbpo2025.png",
          link: "https://proceedings.science/sbpo/sbpo-2025/trabalhos/uma-ferramenta-baseada-em-busca-tabu-para-alocacao-de-docentes",
          year: "2025",
          journal: "LVII Simpósio Brasileiro de Pesquisa Operacional (SBPO)",
        },
        {
          id: "pub-2",
          title:
            "Atribuição de Docentes com Priorização Exponencial: Um Estudo Aplicado ao SME/ICMC–USP",
          abstract:
            "Estudo de caso no departamento SME do ICMC-USP abordando a aplicação de métodos matemáticos com priorização exponencial para automatizar e otimizar a distribuição da carga didática entre docentes.",
          image: "/images/publicacoes/xwmma2025.jpg",
          link: "https://ufsj.edu.br/portal2-repositorio/File/wmma/wmma2025/Jose%20Eduardo%20Bieco.pdf",
          year: "2025",
          journal: "X Workshop de Modelagem Matemática Aplicada (XWMMA)",
        },
        {
          id: "pub-3",
          title:
            "A dynamic programming approach for the brachistochrone problem",
          abstract:
            "Este trabalho explora a aplicação de técnicas de programação dinâmica para a resolução do clássico problema da braquistócrona, analisando a eficiência computacional da abordagem.",
          image: "/images/publicacoes/computeronthebeach2025.png",
          link: "https://periodicos.univali.br/index.php/acotb/article/view/21082",
          year: "2025",
          journal: "Anais do Computer on the Beach",
        },
        {
          id: "pub-4",
          title:
            "Filtragem como pré-processamento de CGAN na detecção de glaucoma",
          abstract:
            "Avalia o impacto de técnicas de filtragem de imagens em Redes Adversárias Gerativas Condicionais (CGAN), com o objetivo de melhorar a precisão na detecção de glaucoma em exames oftalmológicos.",
          image: "/images/publicacoes/sbrt2023.png",
          link: "https://biblioteca.sbrt.org.br/articles/4426",
          year: "2023",
          journal:
            "XLI Simpósio Brasileiro de Telecomunicações e Processamento de Sinais (SBRT)",
        },
      ] as Publication[],
    },
    projects: {
      title: "Projetos",
      subtitle:
        "Software e algoritmos desenvolvidos para pesquisa e aplicações práticas em otimização e machine learning.",
      repoBtn: "Código-fonte",
      demoBtn: "Abrir demo",
      entries: [
        {
          id: "proj-1",
          name: "Distribuidor de Carga",
          image: "/images/projetos/distribuidor-de-carga/mouses_usuarios.png",
          startDate: "Jul 2024",
          endDate: "Presente",
          description:
            "Plataforma web full-stack para otimização da atribuição de turmas a professores (FAP), integrando métodos exatos e heurísticos em uma interface colaborativa.",
          repoUrl: "https://github.com/InvOptLab/distribuidor-de-carga",
          demoUrl: "https://distribuidor-de-carga.vercel.app/pt-BR",
          tags: ["Otimização", "FAP", "MILP", "Busca Tabu", "CSCW"],
          featured: true,
          status: "Em uso pela comissão de carga docente do SME/ICMC-USP",
        },
        {
          id: "proj-2",
          name: "PainterPallet Dynamics",
          image:
            "/images/projetos/redes-complexas/comunidades-componente-gigante.png",
          startDate: "Fev 2026",
          endDate: "Jun 2026",
          description:
            "Análise de redes complexas e simulação de processos dinâmicos (modelos SIR e SEIS) aplicados ao dataset de obras de arte PainterPallet.",
          repoUrl:
            "https://github.com/JoseBieco/painterPallet-network-dynamics",
          demoUrl: "#",
          tags: [
            "Redes Complexas",
            "Simulação",
            "Processos Dinâmicos",
            "SIR / SEIS",
          ],
        },
        {
          id: "proj-3",
          name: "Opti-Solver",
          image: "/images/projetos/opti-solver/branch-and-bound.png",
          startDate: "Dez 2025",
          endDate: "Presente",
          description:
            "Ferramenta web para resolução de problemas de otimização linear e discreta, utilizando os algoritmos Dual Simplex e Branch and Bound.",
          repoUrl: "https://github.com/JoseBieco/opti-solver",
          demoUrl: "https://josebieco.github.io/opti-solver/",
          tags: ["Otimização", "Simplex", "Branch and Bound"],
        },
        {
          id: "proj-4",
          name: "Sistema de Formulários",
          image: "/images/projetos/formulario/selecao.png",
          startDate: "Set 2024",
          endDate: "Presente",
          description:
            "Sistema prático e eficiente desenvolvido para coletar e gerenciar as respostas dos formulários dos professores.",
          repoUrl: "https://github.com/InvOptLab/formularios",
          demoUrl: "https://invoptlab.github.io/formularios/",
          tags: ["Coleta de Dados", "Web"],
        },
        {
          id: "proj-5",
          name: "Multi-Depot Vehicle Routing Problem Using Logic-Based Benders Decomposition",
          image: "/images/projetos/mdvrp-lbbd/toy-problem.png",
          startDate: "Jul 2024",
          endDate: "Dez 2024",
          description:
            "Abordagem para o Problema de Roteamento de Veículos com Múltiplos Depósitos utilizando Decomposição de Benders Baseada em Lógica.",
          repoUrl: "https://github.com/JoseBieco/MDVRP-LBBD",
          demoUrl: "#",
          tags: ["Otimização", "VRP", "Benders Decomposition"],
        },
      ] as Project[],
    },
    notes: {
      title: "Resumos",
      subtitle:
        "Anotações sobre artigos, métodos e aulas, escritas para entender melhor e consultar depois.",
      seeAll: "Ver todos os resumos",
      back: "Voltar aos resumos",
      home: "Início",
      minRead: "min de leitura",
      months: [
        "jan",
        "fev",
        "mar",
        "abr",
        "mai",
        "jun",
        "jul",
        "ago",
        "set",
        "out",
        "nov",
        "dez",
      ],
      sourceNote: "Escrito em Markdown e publicado a partir do GitHub.",
      draft: "Rascunho (visível só em desenvolvimento)",
      empty: "Nenhum resumo publicado ainda.",
    },
    mods: {
      title: "Fora da pesquisa",
      subtitle:
        "Mods para Minecraft (Forge) em Java, publicados no CurseForge.",
      curseforgeBtn: "CurseForge",
      repoBtn: "Código-fonte",
      entries: [
        {
          id: "stride-and-sire",
          name: "Stride & Sire",
          description:
            "Mod Vanilla+ que expande o papel dos equídeos (cavalos, burros, mulas e as variantes esqueleto e zumbi) sem alterar o espírito do jogo.",
          curseforgeUrl:
            "https://www.curseforge.com/minecraft/mc-mods/stride-and-sire",
          repoUrl: "https://github.com/JoseBieco/stride-and-sire",
          icon: "/images/mods/icons/stride-and-sire.webp",
        },
        {
          id: "dirt-cheap-golems",
          name: "Dirt Cheap Golems",
          description:
            "Transforma terra, areia e netherrack em pequenos golens descartáveis que cultivam, defendem e iluminam a base até se desgastarem.",
          curseforgeUrl:
            "https://www.curseforge.com/minecraft/mc-mods/dirt-cheap-golems",
          repoUrl: "https://github.com/JoseBieco/dirt-cheap-golems",
          icon: "/images/mods/icons/dirt-cheap-golems.webp",
        },
        {
          id: "talents-vocations",
          name: "Talents & Vocations",
          description:
            "Mod Vanilla+ que adiciona uma árvore de talentos e classes movida pelos níveis de experiência.",
          curseforgeUrl:
            "https://www.curseforge.com/minecraft/mc-mods/talents-vocations",
          repoUrl: "https://github.com/JoseBieco/talents-and-vocations",
          icon: "/images/mods/icons/talents-vocations.webp",
        },
      ] as Mod[],
    },
    footer: {
      title: "Contato",
      subtitle:
        "Interessado em colaborar em projetos de pesquisa ou desenvolvimento? Entre em contato através das redes abaixo.",
      rights: "Todos os direitos reservados.",
      copyEmail: "Copiar e-mail",
      copied: "Copiado!",
      orWrite: "ou escreva para",
    },
    backToTop: "Voltar ao topo",
    notFound: {
      title: "404",
      subtitle: "Página não encontrada",
      description:
        "A página que você está procurando pode ter sido removida, mudou de nome ou está temporariamente indisponível.",
      button: "Voltar para o Início",
    },
  },
  en: {
    nav: [
      { id: "about", label: "About", href: "#about" },
      { id: "timeline", label: "Timeline", href: "#timeline" },
      { id: "skills", label: "Skills", href: "#skills" },
      { id: "publications", label: "Publications", href: "#publications" },
      { id: "projects", label: "Projects", href: "#projects" },
      { id: "contact", label: "Contact", href: "#contact" },
    ],
    hero: {
      welcome: "Welcome to my portfolio",
      roles: [
        "PhD Student at ICMC-USP",
        "Researcher",
        "Software Developer",
        "Optimization Specialist",
      ],
      name: "José Eduardo Saroba Bieco",
      headline: "Researcher & Software Developer",
      specialization:
        "Combinatorial Optimization • Machine Learning • Inverse Problems",
      bio: "I am a researcher and developer focused on solving complex problems at the intersection of Combinatorial Optimization, Machine Learning, and Inverse Problems. I have experience in both academia and industry, developing tools, full-stack web systems, and algorithms that bridge scientific rigor with real-world applicability. My main goal is to transform advanced mathematical and AI models into scalable, interactive, and intuitive solutions.",
      profileImage: "/images/foto.jpg?height=400&width=400",
      email: "josebieco@gmail.com",
      ctaProjects: "View projects",
      ctaContact: "Get in touch",
      flipHint: "Click the photo to flip it",
      stats: {
        years: "years of experience",
        publications: "publications",
        projects: "projects",
        degrees: "graduate degrees",
      },
    },
    timeline: {
      title: "Timeline",
      subtitle:
        "My academic and professional journey in research and software development.",
      academic: "Academic",
      professional: "Professional",
      ongoing: "In progress",
      all: "All",
      filterLabel: "Filter timeline",
      units: { year: "yr", years: "yrs", month: "mo", months: "mos", and: "" },
      entries: [
        {
          id: "edu-0",
          type: "academic",
          institution: "University of São Paulo (USP) - ICMC",
          logo: "/images/ensino_empresa/icmc.png",
          role: "PhD in Computer Science and Computational Mathematics",
          startDate: "Nov 2026",
          endDate: "Present",
          description:
            "PhD in progress at ICMC-USP, researching Combinatorial Optimization and Inverse Problems.",
        },
        {
          id: "edu-1",
          type: "academic",
          institution: "University of São Paulo (USP) - ICMC",
          logo: "/images/ensino_empresa/icmc.png",
          role: "Master's in Computer Science and Computational Mathematics",
          startDate: "Jul 2024",
          endDate: "Aug 2026",
          description:
            "Research focused on Optimization and Inverse Problems. Developing exact methods and metaheuristics (such as Tabu Search) applied to complex faculty assignment and scheduling problems.",
          tags: ["Tabu Search", "MILP", "Inverse Problems", "Web System"],
          link: {
            label: "View dissertation",
            url: "https://repositorio.usp.br/item/003329249",
          },
        },
        {
          id: "edu-2",
          type: "academic",
          institution: "Federal University of Technology - Paraná (UTFPR)",
          logo: "/images/ensino_empresa/utfpr.png",
          role: "Specialization in Artificial Intelligence",
          startDate: "Jan 2024",
          endDate: "May 2025",
          description:
            "Practical and theoretical deepening in Machine Learning, Deep Learning, Computer Vision, Natural Language Processing, Big Data, and Metaheuristics for Combinatorial Optimization.",
          tags: [
            "Machine Learning",
            "Deep Learning",
            "Computer Vision",
            "NLP",
            "Big Data",
            "Metaheuristics",
          ],
        },
        {
          id: "prof-1",
          type: "professional",
          institution: "Facens University Center",
          logo: "/images/ensino_empresa/facens.jpg",
          role: "Mid-level Systems Analyst",
          startDate: "Nov 2022",
          endDate: "Jun 2024",
          description:
            "SQL Server administration with cluster implementation (WSFC). Maintained and updated the ERP TOTVS RM, implemented processes for the Brazilian Digital Diploma (MEC), and managed ETL integrations with Canvas LMS.",
          tags: ["SQL Server", "WSFC", "TOTVS RM", "ETL", "Canvas LMS"],
        },
        {
          id: "prof-2",
          type: "professional",
          institution: "Facens University Center",
          logo: "/images/ensino_empresa/facens.jpg",
          role: "Junior Systems Development Analyst",
          startDate: "Apr 2022",
          endDate: "Oct 2022",
          description:
            "Managed the deployment project for the 'Meu RH' app. Developed processes, SQL queries, reports, and visual formulas in TOTVS RM. Provided technical support for academic system integrations and CRMs (Rubeus and Prova Fácil).",
          tags: ["TOTVS RM", "SQL", "Integrations", "Project Management"],
        },
        {
          id: "prof-3",
          type: "professional",
          institution: "Likkn Software",
          logo: "/images/ensino_empresa/likkn_software.jpg",
          role: "Junior Full-Stack Web Developer",
          startDate: "Feb 2021",
          endDate: "Apr 2022",
          description:
            "End-to-end development. Front-end with React, TypeScript, and Material-UI. Back-end (REST APIs) with Laravel and PHP. Managed infrastructure on AWS (EC2, Amplify) and used Docker. Integrated SAP with Microsoft SharePoint.",
          tags: [
            "React",
            "TypeScript",
            "Material UI",
            "Laravel",
            "PHP",
            "AWS",
            "Docker",
          ],
        },
        {
          id: "edu-3",
          type: "academic",
          institution: "Facens University Center",
          logo: "/images/ensino_empresa/facens.jpg",
          role: "Bachelor's in Computer Engineering",
          startDate: "Jan 2019",
          endDate: "Dec 2023",
          description:
            "Strong foundational degree in software engineering and algorithms. Final year project focused on medical image enhancement (CGAN) for the detection of Glaucoma and Diabetic Retinopathy.",
          tags: [
            "Software Engineering",
            "Algorithms",
            "CGAN",
            "Medical Imaging",
          ],
        },
      ] as TimelineEntry[],
    },
    skills: {
      title: "Skills",
      subtitle:
        "Tools and methods I use to take a problem from a mathematical model to a system in production.",
      groups: [
        {
          id: "optimization",
          title: "Optimization & Operations Research",
          items: [
            "MILP",
            "Tabu Search",
            "Branch and Bound",
            "Dual Simplex",
            "Benders Decomposition",
            "Dynamic Programming",
            "Metaheuristics",
            "Inverse Problems",
          ],
        },
        {
          id: "ml",
          title: "Machine Learning & AI",
          items: [
            "Deep Learning",
            "CGAN",
            "Computer Vision",
            "NLP",
            "Big Data",
            "Complex Networks",
            "SIR / SEIS Models",
          ],
        },
        {
          id: "web",
          title: "Software Development",
          items: [
            "React",
            "Next.js",
            "TypeScript",
            "Material UI",
            "Laravel",
            "PHP",
            "REST APIs",
            "Java",
            "Minecraft Forge",
          ],
        },
        {
          id: "infra",
          title: "Data & Infrastructure",
          items: [
            "SQL Server",
            "WSFC Cluster",
            "ETL",
            "AWS (EC2, Amplify)",
            "Docker",
            "TOTVS RM",
          ],
        },
      ] as SkillGroup[],
    },
    research: {
      title: "Research Areas",
      subtitle:
        "Small, real simulations of the problems I work on. They run right in your browser.",
      replay: "Restart",
      labels: {
        iteration: "iter",
        best: "best",
        step: "step",
        error: "error",
        truth: "true",
        estimate: "estimate",
        leader: "leader",
        follower: "follower",
        inertia: "inertia",
        nodes: "nodes",
      },
      items: {
        bilevel: {
          title: "Bilevel Optimization",
          caption:
            "Hierarchical problems: the leader picks x anticipating the follower's optimal response y*(x). Every leader decision requires solving the follower's problem.",
        },
        kmeans: {
          title: "Unsupervised Learning",
          caption:
            "K-means clustering unlabeled data: it alternates between assigning each point to the nearest centroid and recomputing the centroids.",
        },
        tabu: {
          title: "Tabu Search",
          caption:
            "The search forbids recent moves (×) to escape local minima. It is the metaheuristic behind the Load Distributor.",
        },
        branchAndBound: {
          title: "Branch and Bound",
          caption:
            "A 0/1 knapsack solved by branching: branches that are infeasible or whose LP relaxation bound cannot beat the best solution (★) are pruned.",
        },
        sir: {
          title: "Processes on Complex Networks",
          caption:
            "An SIR epidemic spreading through a network: susceptible, infected and recovered, as in the PainterPallet Dynamics project.",
        },
        inverse: {
          title: "Inverse Problems",
          caption:
            "Recovering the original signal from a blurred, noisy observation using the Landweber iteration.",
        },
      },
    },
    publications: {
      title: "Research & Publications",
      subtitle:
        "Academic papers and scientific contributions in the fields of optimization, machine learning, and inverse problems.",
      readBtn: "Read paper",
      papersTitle: "Papers",
      dissertation: {
        label: "Master's Dissertation",
        degree: "Master's dissertation, ICMC-USP, 2026",
        abstractLabel: "Abstract",
        keywordsLabel: "Keywords",
        figureCaption:
          "The system interface, with several users editing the assignment at the same time.",
        title: "Optimizing Faculty Assignment: An Interactive Web System",
        abstract:
          "This work addresses the Faculty Assignment Problem (FAP) in the context of the Department of Applied Mathematics and Statistics (SME) at the Institute of Mathematical and Computer Sciences (ICMC) of the University of São Paulo (USP). Given the NP-hard nature of the problem and the need to balance individual preferences with institutional needs, it proposes a decision-support platform that integrates two complementary solution approaches: the Tabu Search (TS) metaheuristic and an exact method based on Mixed-Integer Linear Programming (MILP). The formulation stands out for its formal treatment of symmetries in the solution polyhedron and for incorporating a historical fairness mechanism (a balance system). Beyond the algorithmic core, the system offers a web environment with synchronous collaboration, allowing multiple users to work simultaneously, and a support assistant based on generative artificial intelligence (Retrieval-Augmented Generation - RAG). The tool is currently in use by the teaching-load committee, significantly reducing manual effort and conflicts while bringing greater transparency to the assignment process.",
        image: "/images/projetos/distribuidor-de-carga/mouses_usuarios.png",
        link: "https://repositorio.usp.br/item/003329249",
        year: "2026",
        institution: "University of São Paulo (USP) - ICMC",
        advisorLabel: "Advisor",
        advisor: "Prof. Dr. Elias Salomão Helou Neto",
        advisorUrl:
          "https://busca-cv-lattes.cnpq.br/curriculo/5434724108176150",
        readBtn: "Read dissertation",
        tags: [
          "FAP",
          "Tabu Search",
          "MILP",
          "Symmetries",
          "Synchronous Collaboration",
          "RAG",
        ],
      } as Dissertation,
      entries: [
        {
          id: "pub-1",
          title: "A Tabu Search-Based Tool for Faculty Assignment",
          abstract:
            "A computational tool that uses the Tabu Search metaheuristic to optimize the faculty assignment problem, aiming to balance institutional constraints and individual preferences.",
          image: "/images/publicacoes/sbpo2025.png",
          link: "https://proceedings.science/sbpo/sbpo-2025/trabalhos/uma-ferramenta-baseada-em-busca-tabu-para-alocacao-de-docentes",
          year: "2025",
          journal: "LVII Brazilian Symposium on Operations Research (SBPO)",
        },
        {
          id: "pub-2",
          title:
            "Faculty Assignment with Exponential Prioritization: An Applied Study at SME/ICMC–USP",
          abstract:
            "A case study at the SME department of ICMC-USP addressing the application of mathematical methods with exponential prioritization to automate and optimize the distribution of teaching load among faculty.",
          image: "/images/publicacoes/xwmma2025.jpg",
          link: "https://ufsj.edu.br/portal2-repositorio/File/wmma/wmma2025/Jose%20Eduardo%20Bieco.pdf",
          year: "2025",
          journal: "X Workshop on Applied Mathematical Modeling (XWMMA)",
        },
        {
          id: "pub-3",
          title:
            "A dynamic programming approach for the brachistochrone problem",
          abstract:
            "This work explores the application of dynamic programming techniques to solve the classic brachistochrone problem, analyzing the computational efficiency of the approach.",
          image: "/images/publicacoes/computeronthebeach2025.png",
          link: "https://periodicos.univali.br/index.php/acotb/article/view/21082",
          year: "2025",
          journal: "Computer on the Beach Proceedings",
        },
        {
          id: "pub-4",
          title:
            "Filtering as a CGAN pre-processing step in glaucoma detection",
          abstract:
            "Evaluates the impact of image filtering techniques on Conditional Generative Adversarial Networks (CGAN), aiming to improve accuracy in glaucoma detection in ophthalmological exams.",
          image: "/images/publicacoes/sbrt2023.png",
          link: "https://biblioteca.sbrt.org.br/articles/4426",
          year: "2023",
          journal:
            "XLI Brazilian Symposium on Telecommunications and Signal Processing (SBRT)",
        },
      ] as Publication[],
    },
    projects: {
      title: "Projects",
      subtitle:
        "Software and algorithms developed for research and practical applications in optimization and machine learning.",
      repoBtn: "Source code",
      demoBtn: "Open demo",
      entries: [
        {
          id: "proj-1",
          name: "Load Distributor (Distribuidor de Carga)",
          image: "/images/projetos/distribuidor-de-carga/mouses_usuarios.png",
          startDate: "Jul 2024",
          endDate: "Present",
          description:
            "Full-stack web platform for optimizing the faculty assignment problem (FAP), integrating exact and heuristic methods into a collaborative interface.",
          repoUrl: "https://github.com/InvOptLab/distribuidor-de-carga",
          demoUrl: "https://distribuidor-de-carga.vercel.app/pt-BR",
          tags: ["Optimization", "FAP", "MILP", "Tabu Search", "CSCW"],
          featured: true,
          status: "In use by the teaching-load committee at SME/ICMC-USP",
        },
        {
          id: "proj-2",
          name: "PainterPallet Dynamics",
          image:
            "/images/projetos/redes-complexas/comunidades-componente-gigante.png",
          startDate: "Feb 2026",
          endDate: "Jun 2026",
          description:
            "Analysis of complex networks and simulation of dynamic processes (SIR and SEIS models) applied to the PainterPallet artwork dataset.",
          repoUrl:
            "https://github.com/JoseBieco/painterPallet-network-dynamics",
          demoUrl: "#",
          tags: [
            "Complex Networks",
            "Simulation",
            "Dynamic Processes",
            "SIR / SEIS",
          ],
        },
        {
          id: "proj-3",
          name: "Opti-Solver",
          image: "/images/projetos/opti-solver/branch-and-bound.png",
          startDate: "Dec 2025",
          endDate: "Present",
          description:
            "Web tool for solving linear and discrete optimization problems using Dual Simplex and Branch and Bound algorithms.",
          repoUrl: "https://github.com/JoseBieco/opti-solver",
          demoUrl: "https://josebieco.github.io/opti-solver/",
          tags: ["Optimization", "Simplex", "Branch and Bound"],
        },
        {
          id: "proj-4",
          name: "Forms System",
          image: "/images/projetos/formulario/selecao.png",
          startDate: "Sep 2024",
          endDate: "Present",
          description:
            "Practical and efficient system developed to collect and manage responses from teachers' forms.",
          repoUrl: "https://github.com/InvOptLab/formularios",
          demoUrl: "https://invoptlab.github.io/formularios/",
          tags: ["Data Collection", "Web"],
        },
        {
          id: "proj-5",
          name: "Multi-Depot Vehicle Routing Problem Using Logic-Based Benders Decomposition",
          image: "/images/projetos/mdvrp-lbbd/toy-problem.png",
          startDate: "Jul 2024",
          endDate: "Dec 2024",
          description:
            "Approach to the Multi-Depot Vehicle Routing Problem using Logic-Based Benders Decomposition.",
          repoUrl: "https://github.com/JoseBieco/MDVRP-LBBD",
          demoUrl: "#",
          tags: ["Optimization", "VRP", "Benders Decomposition"],
        },
      ] as Project[],
    },
    notes: {
      title: "Notes",
      subtitle:
        "Notes on papers, methods and lectures, written to understand them better and to come back to.",
      seeAll: "See all notes",
      back: "Back to notes",
      home: "Home",
      minRead: "min read",
      months: [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ],
      sourceNote: "Written in Markdown and published from GitHub.",
      draft: "Draft (visible only in development)",
      empty: "No notes published yet.",
    },
    mods: {
      title: "Beyond research",
      subtitle:
        "Minecraft (Forge) mods written in Java, published on CurseForge.",
      curseforgeBtn: "CurseForge",
      repoBtn: "Source code",
      entries: [
        {
          id: "stride-and-sire",
          name: "Stride & Sire",
          description:
            "A Vanilla+ mod that expands the role of equines (horses, donkeys, mules and the skeleton and zombie variants) without changing the spirit of the game.",
          curseforgeUrl:
            "https://www.curseforge.com/minecraft/mc-mods/stride-and-sire",
          repoUrl: "https://github.com/JoseBieco/stride-and-sire",
          icon: "/images/mods/icons/stride-and-sire.webp",
        },
        {
          id: "dirt-cheap-golems",
          name: "Dirt Cheap Golems",
          description:
            "Turns dirt, sand and netherrack into tiny disposable golems that farm, defend and light your base, then wear out.",
          curseforgeUrl:
            "https://www.curseforge.com/minecraft/mc-mods/dirt-cheap-golems",
          repoUrl: "https://github.com/JoseBieco/dirt-cheap-golems",
          icon: "/images/mods/icons/dirt-cheap-golems.webp",
        },
        {
          id: "talents-vocations",
          name: "Talents & Vocations",
          description:
            "A Vanilla+ mod that adds a talent tree and class system powered by experience levels.",
          curseforgeUrl:
            "https://www.curseforge.com/minecraft/mc-mods/talents-vocations",
          repoUrl: "https://github.com/JoseBieco/talents-and-vocations",
          icon: "/images/mods/icons/talents-vocations.webp",
        },
      ] as Mod[],
    },
    footer: {
      title: "Contact",
      subtitle:
        "Interested in collaborating on research or development projects? Reach out through the networks below.",
      rights: "All rights reserved.",
      copyEmail: "Copy email",
      copied: "Copied!",
      orWrite: "or write to",
    },
    backToTop: "Back to top",
    notFound: {
      title: "404",
      subtitle: "Page not found",
      description:
        "The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.",
      button: "Go back Home",
    },
  },
};
