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
      { id: "publications", label: "Publicações", href: "#publications" },
      { id: "projects", label: "Projetos", href: "#projects" },
      { id: "contact", label: "Contato", href: "#contact" },
    ],
    hero: {
      welcome: "Bem-vindo ao meu portfólio",
      roles: ["Pesquisador", "Desenvolvedor de Software", "Especialista em Otimização"],
      name: "José Eduardo Saroba Bieco",
      headline: "Pesquisador & Desenvolvedor de Software",
      specialization: "Otimização Combinatória • Machine Learning • Problemas Inversos",
      bio: "Sou pesquisador e desenvolvedor com foco em resolver problemas complexos na interseção de Otimização Combinatória, Machine Learning e Problemas Inversos. Tenho experiência tanto na área acadêmica quanto no mercado, desenvolvendo ferramentas, sistemas web full-stack e algoritmos que buscam aliar rigor científico à aplicabilidade. Meu grande objetivo é transformar modelos matemáticos e de inteligência artificial em soluções escaláveis, interativas e intuitivas.",
      profileImage: "/images/foto.jpg?height=400&width=400",
      email: "josebieco@gmail.com",
    },
    timeline: {
      title: "Trajetória",
      subtitle: "Minha jornada acadêmica e profissional em pesquisa e desenvolvimento de software.",
      academic: "Acadêmico",
      professional: "Profissional",
      entries: [
        {
          id: "edu-1",
          type: "academic",
          institution: "Universidade de São Paulo (USP) - ICMC",
          logo: "/images/ensino_empresa/icmc.png",
          role: "Mestrado em Ciências da Computação e Matemática Computacional",
          startDate: "Jul 2024",
          endDate: "Ago 2026",
          description: "Pesquisa focada em Otimização e Problemas Inversos. Desenvolvimento de métodos exatos e metaheurísticas (como Busca Tabu) aplicados a problemas complexos de alocação e escalonamento de docentes.",
        },
        {
          id: "edu-2",
          type: "academic",
          institution: "Universidade Tecnológica Federal do Paraná (UTFPR)",
          logo: "/images/ensino_empresa/utfpr.png",
          role: "Especialização em Inteligência Artificial",
          startDate: "Jan 2024",
          endDate: "Mai 2025",
          description: "Aprofundamento prático e teórico em Machine Learning, Deep Learning, Visão Computacional, Processamento de Linguagem Natural, Big Data e Meta-Heurísticas para Otimização Combinatória.",
        },
        {
          id: "prof-1",
          type: "professional",
          institution: "Centro Universitário Facens",
          logo: "/images/ensino_empresa/facens.jpg",
          role: "Analista de Sistemas Pleno",
          startDate: "Nov 2022",
          endDate: "Jun 2024",
          description: "Administração de SQL Server com implantação de cluster (WSFC). Atuação na manutenção e atualização do TOTVS RM, implementação de processos para o Diploma Digital do MEC e gestão de integrações via ETL com o Canvas LMS.",
        },
        {
          id: "prof-2",
          type: "professional",
          institution: "Centro Universitário Facens",
          logo: "/images/ensino_empresa/facens.jpg",
          role: "Analista de Desenvolvimento de Sistemas Junior",
          startDate: "Abr 2022",
          endDate: "Out 2022",
          description: "Gestão do projeto de implantação do APP Meu RH. Desenvolvimento de processos, consultas SQL, relatórios e fórmulas visuais no TOTVS RM. Atuação técnica em integrações de sistemas acadêmicos e CRMs (Rubeus e Prova Fácil).",
        },
        {
          id: "prof-3",
          type: "professional",
          institution: "Likkn Software",
          logo: "/images/ensino_empresa/likkn_software.jpg",
          role: "Desenvolvedor Web Junior FullStack",
          startDate: "Fev 2021",
          endDate: "Abr 2022",
          description: "Desenvolvimento ponta a ponta. Front-end com React, TypeScript e Material-UI. Back-end (APIs REST) com Laravel e PHP. Gerenciamento de infraestrutura na AWS (EC2, Amplify) e uso de Docker. Integração de SAP com Microsoft SharePoint.",
        },
        {
          id: "edu-3",
          type: "academic",
          institution: "Centro Universitário Facens",
          logo: "/images/ensino_empresa/facens.jpg",
          role: "Bacharelado em Engenharia de Computação",
          startDate: "Jan 2019",
          endDate: "Dez 2023",
          description: "Formação com forte base em engenharia de software e algoritmos. Trabalho de Conclusão de Curso voltado para o aprimoramento de imagens médicas (CGAN) para detecção de Glaucoma e Retinopatia Diabética.",
        },
      ] as TimelineEntry[]
    },
    publications: {
      title: "Pesquisa & Publicações",
      subtitle: "Artigos acadêmicos e contribuições científicas nas áreas de otimização, machine learning e problemas inversos.",
      readBtn: "Ler Artigo",
      entries: [
        {
          id: "pub-1",
          title: "Uma Ferramenta Baseada em Busca Tabu para Alocação de Docentes",
          abstract: "Uma ferramenta computacional que utiliza a meta-heurística de Busca Tabu para otimizar o problema de atribuição de professores a turmas, visando equilibrar restrições institucionais e preferências individuais.",
          image: "/images/publicacoes/sbpo2025.png",
          link: "https://proceedings.science/sbpo/sbpo-2025/trabalhos/uma-ferramenta-baseada-em-busca-tabu-para-alocacao-de-docentes",
          year: "2025",
          journal: "LVII Simpósio Brasileiro de Pesquisa Operacional (SBPO)",
        },
        {
          id: "pub-2",
          title: "Atribuição de Docentes com Priorização Exponencial: Um Estudo Aplicado ao SME/ICMC–USP",
          abstract: "Estudo de caso no departamento SME do ICMC-USP abordando a aplicação de métodos matemáticos com priorização exponencial para automatizar e otimizar a distribuição da carga didática entre docentes.",
          image: "/images/publicacoes/xwmma2025.jpg",
          link: "https://ufsj.edu.br/portal2-repositorio/File/wmma/wmma2025/Jose%20Eduardo%20Bieco.pdf",
          year: "2025",
          journal: "X Workshop de Modelagem Matemática Aplicada (XWMMA)",
        },
        {
          id: "pub-3",
          title: "A dynamic programming approach for the brachistochrone problem",
          abstract: "Este trabalho explora a aplicação de técnicas de programação dinâmica para a resolução do clássico problema da braquistócrona, analisando a eficiência computacional da abordagem.",
          image: "/images/publicacoes/computeronthebeach2025.png",
          link: "https://periodicos.univali.br/index.php/acotb/article/view/21082",
          year: "2025",
          journal: "Anais do Computer on the Beach",
        },
        {
          id: "pub-4",
          title: "Filtragem como pré-processamento de CGAN na detecção de glaucoma",
          abstract: "Avalia o impacto de técnicas de filtragem de imagens em Redes Adversárias Gerativas Condicionais (CGAN), com o objetivo de melhorar a precisão na detecção de glaucoma em exames oftalmológicos.",
          image: "/images/publicacoes/sbrt2023.png",
          link: "https://biblioteca.sbrt.org.br/articles/4426",
          year: "2023",
          journal: "XLI Simpósio Brasileiro de Telecomunicações e Processamento de Sinais (SBRT)",
        },
      ] as Publication[]
    },
    projects: {
      title: "Projetos",
      subtitle: "Software e algoritmos desenvolvidos para pesquisa e aplicações práticas em otimização e machine learning.",
      repoBtn: "Repositório",
      demoBtn: "Demo",
      entries: [
        {
          id: "proj-1",
          name: "Distribuidor de Carga",
          image: "/images/projetos/distribuidor-de-carga/mouses_usuarios.png",
          startDate: "Jul 2024",
          endDate: "Presente",
          description: "Plataforma web full-stack para otimização da atribuição de turmas a professores (FAP), integrando métodos exatos e heurísticos em uma interface colaborativa.",
          repoUrl: "https://github.com/InvOptLab/distribuidor-de-carga",
          demoUrl: "https://distribuidor-de-carga.vercel.app/pt-BR",
          tags: ["Otimização", "FAP", "MILP", "Busca Tabu", "CSCW"],
        },
        {
          id: "proj-2",
          name: "PainterPallet Dynamics",
          image: "/images/projetos/redes-complexas/comunidades-componente-gigante.png",
          startDate: "Fev 2026",
          endDate: "Jun 2026",
          description: "Análise de redes complexas e simulação de processos dinâmicos (modelos SIR e SEIS) aplicados ao dataset de obras de arte PainterPallet.",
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
          description: "Ferramenta web para resolução de problemas de otimização linear e discreta, utilizando os algoritmos Dual Simplex e Branch and Bound.",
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
          description: "Sistema prático e eficiente desenvolvido para coletar e gerenciar as respostas dos formulários dos professores.",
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
          description: "Abordagem para o Problema de Roteamento de Veículos com Múltiplos Depósitos utilizando Decomposição de Benders Baseada em Lógica.",
          repoUrl: "https://github.com/JoseBieco/MDVRP-LBBD",
          demoUrl: "#",
          tags: ["Otimização", "VRP", "Benders Decomposition"],
        },
      ] as Project[]
    },
    footer: {
      title: "Contato",
      subtitle: "Interessado em colaborar em projetos de pesquisa ou desenvolvimento? Entre em contato através das redes abaixo.",
      rights: "Todos os direitos reservados."
    },
    backToTop: "Voltar ao topo",
    notFound: {
      title: "404",
      subtitle: "Página não encontrada",
      description: "A página que você está procurando pode ter sido removida, mudou de nome ou está temporariamente indisponível.",
      button: "Voltar para o Início"
    }
  },
  en: {
    nav: [
      { id: "about", label: "About", href: "#about" },
      { id: "timeline", label: "Timeline", href: "#timeline" },
      { id: "publications", label: "Publications", href: "#publications" },
      { id: "projects", label: "Projects", href: "#projects" },
      { id: "contact", label: "Contact", href: "#contact" },
    ],
    hero: {
      welcome: "Welcome to my portfolio",
      roles: ["Researcher", "Software Developer", "Optimization Specialist"],
      name: "José Eduardo Saroba Bieco",
      headline: "Researcher & Software Developer",
      specialization: "Combinatorial Optimization • Machine Learning • Inverse Problems",
      bio: "I am a researcher and developer focused on solving complex problems at the intersection of Combinatorial Optimization, Machine Learning, and Inverse Problems. I have experience in both academia and industry, developing tools, full-stack web systems, and algorithms that bridge scientific rigor with real-world applicability. My main goal is to transform advanced mathematical and AI models into scalable, interactive, and intuitive solutions.",
      profileImage: "/images/foto.jpg?height=400&width=400",
      email: "josebieco@gmail.com",
    },
    timeline: {
      title: "Timeline",
      subtitle: "My academic and professional journey in research and software development.",
      academic: "Academic",
      professional: "Professional",
      entries: [
        {
          id: "edu-1",
          type: "academic",
          institution: "University of São Paulo (USP) - ICMC",
          logo: "/images/ensino_empresa/icmc.png",
          role: "Master's in Computer Science and Computational Mathematics",
          startDate: "Jul 2024",
          endDate: "Aug 2026",
          description: "Research focused on Optimization and Inverse Problems. Developing exact methods and metaheuristics (such as Tabu Search) applied to complex faculty assignment and scheduling problems.",
        },
        {
          id: "edu-2",
          type: "academic",
          institution: "Federal University of Technology - Paraná (UTFPR)",
          logo: "/images/ensino_empresa/utfpr.png",
          role: "Specialization in Artificial Intelligence",
          startDate: "Jan 2024",
          endDate: "May 2025",
          description: "Practical and theoretical deepening in Machine Learning, Deep Learning, Computer Vision, Natural Language Processing, Big Data, and Metaheuristics for Combinatorial Optimization.",
        },
        {
          id: "prof-1",
          type: "professional",
          institution: "Facens University Center",
          logo: "/images/ensino_empresa/facens.jpg",
          role: "Mid-level Systems Analyst",
          startDate: "Nov 2022",
          endDate: "Jun 2024",
          description: "SQL Server administration with cluster implementation (WSFC). Maintained and updated the ERP TOTVS RM, implemented processes for the Brazilian Digital Diploma (MEC), and managed ETL integrations with Canvas LMS.",
        },
        {
          id: "prof-2",
          type: "professional",
          institution: "Facens University Center",
          logo: "/images/ensino_empresa/facens.jpg",
          role: "Junior Systems Development Analyst",
          startDate: "Apr 2022",
          endDate: "Oct 2022",
          description: "Managed the deployment project for the 'Meu RH' app. Developed processes, SQL queries, reports, and visual formulas in TOTVS RM. Provided technical support for academic system integrations and CRMs (Rubeus and Prova Fácil).",
        },
        {
          id: "prof-3",
          type: "professional",
          institution: "Likkn Software",
          logo: "/images/ensino_empresa/likkn_software.jpg",
          role: "Junior Full-Stack Web Developer",
          startDate: "Feb 2021",
          endDate: "Apr 2022",
          description: "End-to-end development. Front-end with React, TypeScript, and Material-UI. Back-end (REST APIs) with Laravel and PHP. Managed infrastructure on AWS (EC2, Amplify) and used Docker. Integrated SAP with Microsoft SharePoint.",
        },
        {
          id: "edu-3",
          type: "academic",
          institution: "Facens University Center",
          logo: "/images/ensino_empresa/facens.jpg",
          role: "Bachelor's in Computer Engineering",
          startDate: "Jan 2019",
          endDate: "Dec 2023",
          description: "Strong foundational degree in software engineering and algorithms. Final year project focused on medical image enhancement (CGAN) for the detection of Glaucoma and Diabetic Retinopathy.",
        },
      ] as TimelineEntry[]
    },
    publications: {
      title: "Research & Publications",
      subtitle: "Academic papers and scientific contributions in the fields of optimization, machine learning, and inverse problems.",
      readBtn: "Read Paper",
      entries: [
        {
          id: "pub-1",
          title: "A Tabu Search-Based Tool for Faculty Assignment",
          abstract: "A computational tool that uses the Tabu Search metaheuristic to optimize the faculty assignment problem, aiming to balance institutional constraints and individual preferences.",
          image: "/images/publicacoes/sbpo2025.png",
          link: "https://proceedings.science/sbpo/sbpo-2025/trabalhos/uma-ferramenta-baseada-em-busca-tabu-para-alocacao-de-docentes",
          year: "2025",
          journal: "LVII Brazilian Symposium on Operations Research (SBPO)",
        },
        {
          id: "pub-2",
          title: "Faculty Assignment with Exponential Prioritization: An Applied Study at SME/ICMC–USP",
          abstract: "A case study at the SME department of ICMC-USP addressing the application of mathematical methods with exponential prioritization to automate and optimize the distribution of teaching load among faculty.",
          image: "/images/publicacoes/xwmma2025.jpg",
          link: "https://ufsj.edu.br/portal2-repositorio/File/wmma/wmma2025/Jose%20Eduardo%20Bieco.pdf",
          year: "2025",
          journal: "X Workshop on Applied Mathematical Modeling (XWMMA)",
        },
        {
          id: "pub-3",
          title: "A dynamic programming approach for the brachistochrone problem",
          abstract: "This work explores the application of dynamic programming techniques to solve the classic brachistochrone problem, analyzing the computational efficiency of the approach.",
          image: "/images/publicacoes/computeronthebeach2025.png",
          link: "https://periodicos.univali.br/index.php/acotb/article/view/21082",
          year: "2025",
          journal: "Computer on the Beach Proceedings",
        },
        {
          id: "pub-4",
          title: "Filtering as a CGAN pre-processing step in glaucoma detection",
          abstract: "Evaluates the impact of image filtering techniques on Conditional Generative Adversarial Networks (CGAN), aiming to improve accuracy in glaucoma detection in ophthalmological exams.",
          image: "/images/publicacoes/sbrt2023.png",
          link: "https://biblioteca.sbrt.org.br/articles/4426",
          year: "2023",
          journal: "XLI Brazilian Symposium on Telecommunications and Signal Processing (SBRT)",
        },
      ] as Publication[]
    },
    projects: {
      title: "Projects",
      subtitle: "Software and algorithms developed for research and practical applications in optimization and machine learning.",
      repoBtn: "Repository",
      demoBtn: "Demo",
      entries: [
        {
          id: "proj-1",
          name: "Load Distributor (Distribuidor de Carga)",
          image: "/images/projetos/distribuidor-de-carga/mouses_usuarios.png",
          startDate: "Jul 2024",
          endDate: "Present",
          description: "Full-stack web platform for optimizing the faculty assignment problem (FAP), integrating exact and heuristic methods into a collaborative interface.",
          repoUrl: "https://github.com/InvOptLab/distribuidor-de-carga",
          demoUrl: "https://distribuidor-de-carga.vercel.app/pt-BR",
          tags: ["Optimization", "FAP", "MILP", "Tabu Search", "CSCW"],
        },
        {
          id: "proj-2",
          name: "PainterPallet Dynamics",
          image: "/images/projetos/redes-complexas/comunidades-componente-gigante.png",
          startDate: "Feb 2026",
          endDate: "Jun 2026",
          description: "Analysis of complex networks and simulation of dynamic processes (SIR and SEIS models) applied to the PainterPallet artwork dataset.",
          repoUrl: "https://github.com/JoseBieco/painterPallet-network-dynamics",
          demoUrl: "#",
          tags: ["Complex Networks", "Simulation", "Dynamic Processes", "SIR / SEIS"],
        },
        {
          id: "proj-3",
          name: "Opti-Solver",
          image: "/images/projetos/opti-solver/branch-and-bound.png",
          startDate: "Dec 2025",
          endDate: "Present",
          description: "Web tool for solving linear and discrete optimization problems using Dual Simplex and Branch and Bound algorithms.",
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
          description: "Practical and efficient system developed to collect and manage responses from teachers' forms.",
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
          description: "Approach to the Multi-Depot Vehicle Routing Problem using Logic-Based Benders Decomposition.",
          repoUrl: "https://github.com/JoseBieco/MDVRP-LBBD",
          demoUrl: "#",
          tags: ["Optimization", "VRP", "Benders Decomposition"],
        },
      ] as Project[]
    },
    footer: {
      title: "Contact",
      subtitle: "Interested in collaborating on research or development projects? Reach out through the networks below.",
      rights: "All rights reserved."
    },
    backToTop: "Back to top",
    notFound: {
      title: "404",
      subtitle: "Page not found",
      description: "The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.",
      button: "Go back Home"
    }
  }
};
