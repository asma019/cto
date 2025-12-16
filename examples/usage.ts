import {
  bio,
  projects,
  getContactEmail,
  getAllSkills,
  getSkillsByCategory,
  getFeaturedProjects,
  getAllTechnologies,
  getProjectsByTechnology,
} from '../src/data';

console.log('=== AUTHOR BIO ===');
console.log(`Name: ${bio.name}`);
console.log(`Title: ${bio.title}`);
console.log(`Description: ${bio.description}`);
console.log(`Location: ${bio.location}`);
console.log(`Experience: ${bio.yearsOfExperience}+ years`);
console.log(`Email: ${getContactEmail()}`);

console.log('\n=== SOCIAL LINKS ===');
Object.entries(bio.socialLinks).forEach(([platform, link]) => {
  if (link) {
    console.log(`${platform}: ${link}`);
  }
});

console.log('\n=== ALL SKILLS ===');
console.log(getAllSkills().join(', '));

console.log('\n=== SKILLS BY CATEGORY ===');
const categories = ['frontend', 'backend', 'language', 'database'] as const;
categories.forEach(category => {
  const skills = getSkillsByCategory(category);
  if (skills.length > 0) {
    console.log(`${category}: ${skills.map(s => s.name).join(', ')}`);
  }
});

console.log('\n=== EXPERIENCE HIGHLIGHTS ===');
bio.experienceHighlights.forEach((exp, index) => {
  console.log(`\n${index + 1}. ${exp.title}`);
  if (exp.organization) {
    console.log(`   Organization: ${exp.organization}`);
  }
  if (exp.period) {
    console.log(`   Period: ${exp.period}`);
  }
  console.log(`   Description: ${exp.description}`);
  if (exp.achievements) {
    console.log('   Achievements:');
    exp.achievements.forEach(achievement => {
      console.log(`   - ${achievement}`);
    });
  }
});

console.log('\n=== ALL PROJECTS ===');
console.log(`Total projects: ${projects.length}`);

console.log('\n=== FEATURED PROJECTS ===');
const featured = getFeaturedProjects();
featured.forEach(project => {
  console.log(`\n- ${project.name}`);
  console.log(`  ${project.description}`);
  console.log(`  Technologies: ${project.technologies.join(', ')}`);
  console.log(`  Status: ${project.status}`);
  if (project.links?.demo) {
    console.log(`  Demo: ${project.links.demo}`);
  }
  if (project.links?.repository) {
    console.log(`  Repository: ${project.links.repository}`);
  }
});

console.log('\n=== ALL TECHNOLOGIES ===');
console.log(getAllTechnologies().join(', '));

console.log('\n=== PROJECTS USING TYPESCRIPT ===');
const tsProjects = getProjectsByTechnology('TypeScript');
tsProjects.forEach(project => {
  console.log(`- ${project.name}`);
});

console.log('\n=== EXAMPLE: Component Usage ===');
console.log(`
// Example React component using the bio data
import { bio, getSkillsByCategory } from './src/data';

export function AuthorCard() {
  const frontendSkills = getSkillsByCategory('frontend');
  
  return (
    <div className="author-card">
      <h1>{bio.name}</h1>
      <h2>{bio.title}</h2>
      <p>{bio.description}</p>
      
      <div className="contact">
        <a href={\`mailto:\${bio.socialLinks.email}\`}>
          {bio.socialLinks.email}
        </a>
        <a href={bio.socialLinks.github}>GitHub</a>
      </div>
      
      <div className="skills">
        <h3>Frontend Skills</h3>
        <ul>
          {frontendSkills.map(skill => (
            <li key={skill.name}>{skill.name}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
`);
