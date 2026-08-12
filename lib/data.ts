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
  bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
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
    name: "OptiGraph",
    image: "/placeholder.svg?height=300&width=500",
    startDate: "2022",
    endDate: "Presente",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Biblioteca open-source para otimização em grafos, implementando algoritmos clássicos e metaheurísticas modernas com interface Python.",
    repoUrl: "#",
    demoUrl: "#",
    tags: ["Python", "NetworkX", "Otimização"],
  },
  {
    id: "proj-2",
    name: "InversePy",
    image: "/placeholder.svg?height=300&width=500",
    startDate: "2021",
    endDate: "2023",
    description:
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. Framework para resolução de problemas inversos utilizando métodos de regularização e inferência bayesiana.",
    repoUrl: "#",
    demoUrl: "#",
    tags: ["Python", "NumPy", "SciPy", "Bayesian"],
  },
  {
    id: "proj-3",
    name: "MLPipeline",
    image: "/placeholder.svg?height=300&width=500",
    startDate: "2020",
    endDate: "2022",
    description:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore. Plataforma de automação para pipelines de machine learning com foco em reprodutibilidade e escalabilidade.",
    repoUrl: "#",
    demoUrl: "#",
    tags: ["Python", "Docker", "MLflow", "Kubernetes"],
  },
  {
    id: "proj-4",
    name: "VizAlgorithms",
    image: "/placeholder.svg?height=300&width=500",
    startDate: "2019",
    endDate: "2020",
    description:
      "Excepteur sint occaecat cupidatat non proident. Ferramenta web interativa para visualização e ensino de algoritmos de ordenação, busca e estruturas de dados.",
    repoUrl: "#",
    demoUrl: "#",
    tags: ["TypeScript", "React", "D3.js", "Educação"],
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
