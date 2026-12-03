export interface ProjectMilestone {
  number: number;
  title: string;
  tagline: string;
  date: string;
  summary: string;
  slug: string;
  stage: string;
  status: 'completed' | 'in-progress' | 'planned';
  image?: string;
  graphicType?: 'plasma' | 'agent' | 'custom';
}

export const projectMilestones: ProjectMilestone[] = [
  {
    number: 1,
    title: 'Background',
    tagline: 'Aircraft Lightning Zoning',
    date: 'September 2026',
    summary:
      'Aircraft lightning attachment physics, zoning, and novel simulation tools. A primer for my project proposal.',
    slug: '/project/background',
    stage: 'Phase 01',
    status: 'completed',
    graphicType: 'plasma',
  },
  {
    number: 2,
    title: 'Proposal',
    tagline: 'Implementing Computational Models for Aircraft Lightning Zoning',
    date: 'September 2026',
    summary:
      '',
    slug: '/project/proposal',
    stage: 'Phase 02',
    status: 'completed',
  },
  {
    number: 3,
    title: 'Warm-up',
    tagline: 'Testing agent capabilities by reproducing simple results',
    date: 'September 2026',
    summary: '',
    slug: '/project/reproducing-work',
    stage: 'Phase 03',
    status: 'completed',
  },
  {
    number: 4,
    title: 'Project Planning',
    tagline: 'Agent setup and strategic planning',
    date: 'October 2026',
    summary: '',
    slug: '/project/project-planning',
    stage: 'Phase 04',
    status: 'in-progress',
  },
  {
    number: 5,
    title: 'Implementation',
    tagline: 'Building and refining the lightning zoning pipeline',
    date: 'October–November 2026',
    summary: '',
    slug: '/project/implementation',
    stage: 'Phase 05',
    status: 'in-progress',
  },
  {
    number: 6,
    title: 'Final Presentation',
    tagline: 'AI agents, engineering decisions, and lightning zoning results',
    date: 'November 2026',
    summary: '',
    slug: '/project/final-presentation',
    stage: 'Phase 06',
    status: 'completed',
  },
  {
    number: 7,
    title: 'Wrap Up',
    tagline: 'What shipped, what it took to run, and what remains unverified',
    date: 'December 2026',
    summary: '',
    slug: '/project/wrap-up',
    stage: 'Phase 07',
    status: 'completed',
  },
];
