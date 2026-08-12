// =============================================================================
// DATA STRUCTURES - Arrays of objects for easy JSON externalization
// =============================================================================

export interface TimelineEntry {
  id: string;
  type: "academic" | "professional";
  institution: string;
  logo: string;
  role: string;
  startDate: string;
  endDate: string;
  description: string;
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
}

export interface SocialLink {
  id: string;
  name: string;
  url: string;
  ariaLabel: string;
}

// =============================================================================
// MOCK DATA
// =============================================================================

export const profileData = {
  name: "José Eduardo Saroba Bieco",
  headline: "Pesquisador & Desenvolvedor de Software",
  specialization:
    "Otimização Combinatória • Machine Learning • Problemas Inversos",
  bio: "Sou pesquisador e desenvolvedor com foco em resolver problemas complexos na interseção de Otimização Combinatória, Machine Learning e Problemas Inversos. Tenho experiência tanto na área acadêmica quanto no mercado, desenvolvendo ferramentas, sistemas web full-stack e algoritmos que buscam aliar rigor científico à aplicabilidade. Meu grande objetivo é transformar modelos matemáticos e de inteligência artificial em soluções escaláveis, interativas e intuitivas.",
  profileImage: "/images/foto.jpg?height=400&width=400",
  email: "josebieco@gmail.com",
};

export const timelineData: TimelineEntry[] = [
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
  },
];

export const publicationsData: Publication[] = [
  {
    id: "pub-1",
    title: "Uma Ferramenta Baseada em Busca Tabu para Alocação de Docentes",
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
    title: "A dynamic programming approach for the brachistochrone problem",
    abstract:
      "Este trabalho explora a aplicação de técnicas de programação dinâmica para a resolução do clássico problema da braquistócrona, analisando a eficiência computacional da abordagem.",
    image: "/images/publicacoes/computeronthebeach2025.png",
    link: "https://periodicos.univali.br/index.php/acotb/article/view/21082",
    year: "2025",
    journal: "Anais do Computer on the Beach",
  },
  {
    id: "pub-4",
    title: "Filtragem como pré-processamento de CGAN na detecção de glaucoma",
    abstract:
      "Avalia o impacto de técnicas de filtragem de imagens em Redes Adversárias Gerativas Condicionais (CGAN), com o objetivo de melhorar a precisão na detecção de glaucoma em exames oftalmológicos.",
    image: "/images/publicacoes/sbrt2023.png",
    link: "https://biblioteca.sbrt.org.br/articles/4426",
    year: "2023",
    journal:
      "XLI Simpósio Brasileiro de Telecomunicações e Processamento de Sinais (SBRT)",
  },
];
export const projectsData: Project[] = [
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
    repoUrl: "https://github.com/JoseBieco/painterPallet-network-dynamics",
    demoUrl: "#",
    tags: ["Redes Complexas", "Simulação", "Processos Dinâmicos", "SIR / SEIS"],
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
];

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

export const navItems = [
  { id: "about", label: "Sobre", href: "#about" },
  { id: "timeline", label: "Trajetória", href: "#timeline" },
  { id: "publications", label: "Publicações", href: "#publications" },
  { id: "projects", label: "Projetos", href: "#projects" },
  { id: "contact", label: "Contato", href: "#contact" },
];
