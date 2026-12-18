export interface Site {
  title: string
  url: string
  /** Logo shown before the title, and in the "Enter opens" line when the search selects it. */
  icon: string
  /** Related words the search also finds the button by (English and French). Not shown on the page. A topic
   *  covered by several sites goes in each of their lists, so the search selects them all. */
  keywords: string[]
}

/** The buttons under the search bar, in order. Also update index.html (noscript) and public/sitemap.xml. */
export const sites: Site[] = [
  {
    title: 'Interactive CV',
    url: 'https://fgautreault.github.io/interactive-resume-template/',
    icon: 'https://fgautreault.github.io/interactive-resume-template/favicon.png',
    keywords: [
      'cv', 'resume', 'résumé', 'curriculum', 'experience', 'expérience', 'parcours', 'job', 'hire', 'recruit',
      'recrutement', 'skills', 'compétences', 'profile', 'profil', 'pdf', 'product owner', 'pspo', 'scrum',
      'agile', 'ux', 'ai', 'ia', 'geneva', 'genève', 'role', 'position', 'poste', 'company', 'employer', 'entreprise',
      'rocket', 'work', 'travail', 'history', 'tenure', 'employment', 'emploi', 'certification', 'recognition',
      'award', 'github', 'education', 'university', 'université', 'degree', 'diplôme', 'master', 'school', 'école',
      'languages', 'langues', 'english', 'french', 'italian', 'anglais', 'francais', 'italien', 'bilingue', 
      'machine learning', 'agentic', 'agentique', 'continuous', 'delivery', 'livraison', 'continue', 'cicd', 'prototyping',
      'prototypage', 'productivity', 'productivité',
    ],
  },
  {
    title: 'Bookshelf',
    url: 'https://fgautreault.github.io/interactive-book-shelve/',
    icon: 'https://fgautreault.github.io/interactive-book-shelve/favicon.svg',
    keywords: [
      'books', 'livres', 'library', 'bibliothèque', 'reading', 'lecture', 'learning', 'apprentissage', 'study',
      'training', 'formation', 'courses', 'mastery', 'progress', 'certification', 'pspo', 'scrum', 'agile',
      'product owner', 'knowledge', 'connaissance',
    ],
  },
  {
    title: 'Roadmap',
    url: 'https://roadmap.sh/u/fgautreault',
    icon: '/icons/roadmap.svg',
    keywords: [
      'roadmap.sh', 'learning', 'apprentissage', 'path', 'parcours', 'progress', 'progression', 'skills',
      'compétences', 'study', 'training', 'formation', 'courses', 'topics', 'goals', 'objectifs', 'system', 'design',
    ],
  },
  {
    title: 'Reading Lists',
    url: 'https://medium.com/@fabien.gautreault/lists',
    icon: '/icons/medium.svg',
    keywords: [
      'medium', 'articles', 'reading', 'lecture', 'read', 'blog', 'posts', 'stories', 'curated', 'veille', 'lists',
      'listes', 'learning', 'apprentissage', 'product', 'agile', 'ux', 'ai', 'ia', 'papers', 'llm', 'genai',
      // The six lists (README), by topic: knowledge architectures, agentic prototypes, modern Scrum, prompt and
      // context engineering, AI governance, AI-first UX.
      'rag', 'graphrag', 'retrieval', 'knowledge', 'connaissance', 'enterprise', 'architecture', 'memory', 'mémoire',
      'agentic', 'agents', 'prototypes', 'labs', 'applied', 'modern', 'scrum', 'empiricism', 'delivery', 'practices',
      'prompt', 'context', 'harness', 'engineering', 'ingénierie', 'reliable', 'reliability', 'fiable',
      'governance', 'gouvernance', 'compliance', 'conformité', 'guardrails', 'deterministic', 'standards',
      'guidelines', 'ui', 'design', 'data', 'visualization', 'visualisation', 'dataviz', 'users',
    ],
  },
  {
    title: 'LinkedIn',
    url: 'https://www.linkedin.com/in/fabiengautreault',
    icon: '/icons/linkedin.svg',
    keywords: [
      'linkedin', 'role', 'position', 'poste', 'company', 'employer', 'entreprise', 'work', 'travail', 'history',
      'tenure', 'employment', 'emploi', 'open', 'contact', 'email', 'mail', 'website', 'site',
    ],
  },
]
