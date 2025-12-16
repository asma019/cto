import { Bio } from './types';

export const bio: Bio = {
  name: 'Mehedi Hasan',
  title: 'Freelancer And Web Developer From Bangladesh',
  tagline: 'Building responsive, user-friendly web experiences',
  description: 'Freelance web developer with 3+ years of experience creating responsive, user-friendly websites and web applications.',
  location: 'Bangladesh',
  yearsOfExperience: 3,
  socialLinks: {
    github: 'https://github.com/asma019/',
    twitter: '@mehedihasan',
    email: 'hello@mehedims.com',
    website: 'https://mehedims.com',
  },
  skills: [
    { name: 'HTML', category: 'frontend' },
    { name: 'CSS', category: 'frontend' },
    { name: 'JavaScript', category: 'language' },
    { name: 'TypeScript', category: 'language' },
    { name: 'Node.js', category: 'backend' },
    { name: 'Python', category: 'language' },
    { name: 'Express', category: 'backend' },
    { name: 'Java', category: 'language' },
    { name: 'MySQL', category: 'database' },
  ],
  experienceHighlights: [
    {
      title: 'Freelance Web Developer',
      period: '3+ years',
      description: 'Specializing in creating responsive, user-friendly websites and web applications for clients worldwide.',
      achievements: [
        'Built and delivered multiple web applications using modern technologies',
        'Expertise in both frontend and backend development',
        'Strong focus on user experience and responsive design',
      ],
    },
  ],
};

export const getContactEmail = (): string => {
  return bio.socialLinks.email || 'N/A';
};

export const getSkillsByCategory = (category: Bio['skills'][0]['category']) => {
  return bio.skills.filter(skill => skill.category === category);
};

export const getAllSkills = () => {
  return bio.skills.map(skill => skill.name);
};

export const getYearsOfExperience = (): number => {
  return bio.yearsOfExperience;
};

export const getSocialLinks = () => {
  return bio.socialLinks;
};
