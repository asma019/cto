import { Project, ProjectCategory } from './types';

export const projects: Project[] = [
  {
    id: 'portfolio-website',
    name: 'Portfolio Website',
    description: 'A modern, responsive portfolio website showcasing projects and skills.',
    longDescription: 'Built with Next.js and TypeScript, featuring a clean design and smooth animations. Optimized for performance and SEO.',
    technologies: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS'],
    links: {
      demo: 'https://mehedims.com',
      repository: 'https://github.com/asma019/',
    },
    featured: true,
    status: 'completed',
  },
  {
    id: 'web-application-placeholder',
    name: 'Web Application Project',
    description: 'Full-stack web application with modern technologies.',
    longDescription: 'A comprehensive web application demonstrating full-stack development capabilities using Node.js, Express, and MySQL.',
    technologies: ['Node.js', 'Express', 'MySQL', 'JavaScript'],
    featured: false,
    status: 'completed',
  },
  {
    id: 'frontend-project-placeholder',
    name: 'Frontend Development Project',
    description: 'Responsive frontend application with modern UI/UX.',
    longDescription: 'A responsive web application showcasing frontend development skills with HTML, CSS, and JavaScript.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    featured: false,
    status: 'completed',
  },
];

export const projectCategories: ProjectCategory[] = [
  {
    id: 'web-development',
    name: 'Web Development',
    description: 'Full-stack and frontend web development projects',
    projects: projects.filter(p => 
      p.technologies.some(tech => 
        ['Next.js', 'React', 'Node.js', 'Express'].includes(tech)
      )
    ),
  },
  {
    id: 'frontend',
    name: 'Frontend',
    description: 'Frontend-focused projects and applications',
    projects: projects.filter(p => 
      p.technologies.some(tech => 
        ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js'].includes(tech)
      )
    ),
  },
  {
    id: 'backend',
    name: 'Backend',
    description: 'Backend and API development projects',
    projects: projects.filter(p => 
      p.technologies.some(tech => 
        ['Node.js', 'Express', 'Python', 'Java', 'MySQL'].includes(tech)
      )
    ),
  },
];

export const getFeaturedProjects = (): Project[] => {
  return projects.filter(project => project.featured);
};

export const getProjectById = (id: string): Project | undefined => {
  return projects.find(project => project.id === id);
};

export const getProjectsByTechnology = (technology: string): Project[] => {
  return projects.filter(project => 
    project.technologies.includes(technology)
  );
};

export const getProjectsByStatus = (status: Project['status']): Project[] => {
  return projects.filter(project => project.status === status);
};

export const getAllTechnologies = (): string[] => {
  const techSet = new Set<string>();
  projects.forEach(project => {
    project.technologies.forEach(tech => techSet.add(tech));
  });
  return Array.from(techSet).sort();
};

export const getProjectCategoryById = (id: string): ProjectCategory | undefined => {
  return projectCategories.find(category => category.id === id);
};
