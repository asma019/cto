# Author Bio and Projects Data

This repository contains typed data structures for Mehedi Hasan's biography, experience highlights, contact links, and project information.

## Structure

```
src/
└── data/
    ├── types.ts      # TypeScript type definitions
    ├── bio.ts        # Biography and author information
    ├── projects.ts   # Projects and portfolio data
    └── index.ts      # Central export file
```

## Data Files

### `types.ts`
Contains TypeScript interfaces for:
- `Bio` - Author biography structure
- `SocialLinks` - Social media and contact links
- `Skill` - Technical skills with categories
- `ExperienceHighlight` - Work experience and achievements
- `Project` - Project information
- `ProjectCategory` - Project categorization

### `bio.ts`
Exports the main `bio` object with:
- Personal information (name, title, location)
- Professional description and tagline
- Years of experience
- Social links (GitHub, Twitter, email, website)
- Technical skills categorized by type
- Experience highlights and achievements

Helper functions:
- `getContactEmail()` - Returns the contact email
- `getSkillsByCategory(category)` - Filters skills by category
- `getAllSkills()` - Returns all skill names
- `getYearsOfExperience()` - Returns years of experience
- `getSocialLinks()` - Returns all social links

### `projects.ts`
Exports project data with:
- `projects` - Array of all projects
- `projectCategories` - Projects organized by category

Helper functions:
- `getFeaturedProjects()` - Returns featured projects only
- `getProjectById(id)` - Find project by ID
- `getProjectsByTechnology(tech)` - Filter projects by technology
- `getProjectsByStatus(status)` - Filter by project status
- `getAllTechnologies()` - Get unique list of all technologies used
- `getProjectCategoryById(id)` - Find project category by ID

## Usage

Import the data in your components:

```typescript
// Import everything
import { bio, projects, getFeaturedProjects } from './src/data';

// Import specific items
import { bio, getContactEmail, getAllSkills } from './src/data/bio';
import { projects, getFeaturedProjects, getAllTechnologies } from './src/data/projects';
import type { Bio, Project, Skill } from './src/data/types';
```

### Example: Display Author Bio

```typescript
import { bio, getAllSkills } from './src/data/bio';

function AuthorBio() {
  return (
    <div>
      <h1>{bio.name}</h1>
      <p>{bio.title}</p>
      <p>{bio.description}</p>
      <p>Location: {bio.location}</p>
      <p>Experience: {bio.yearsOfExperience}+ years</p>
      
      <h2>Skills</h2>
      <ul>
        {getAllSkills().map(skill => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
      
      <h2>Contact</h2>
      <p>Email: {bio.socialLinks.email}</p>
      <p>GitHub: {bio.socialLinks.github}</p>
    </div>
  );
}
```

### Example: Display Featured Projects

```typescript
import { getFeaturedProjects } from './src/data/projects';

function FeaturedProjects() {
  const featured = getFeaturedProjects();
  
  return (
    <div>
      <h2>Featured Projects</h2>
      {featured.map(project => (
        <div key={project.id}>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
          <p>Technologies: {project.technologies.join(', ')}</p>
          {project.links?.demo && (
            <a href={project.links.demo}>View Demo</a>
          )}
        </div>
      ))}
    </div>
  );
}
```

### Example: Filter Skills by Category

```typescript
import { getSkillsByCategory } from './src/data/bio';

function SkillsList() {
  const frontendSkills = getSkillsByCategory('frontend');
  const backendSkills = getSkillsByCategory('backend');
  const languages = getSkillsByCategory('language');
  
  return (
    <div>
      <section>
        <h3>Frontend</h3>
        <ul>
          {frontendSkills.map(skill => (
            <li key={skill.name}>{skill.name}</li>
          ))}
        </ul>
      </section>
      
      <section>
        <h3>Backend</h3>
        <ul>
          {backendSkills.map(skill => (
            <li key={skill.name}>{skill.name}</li>
          ))}
        </ul>
      </section>
      
      <section>
        <h3>Languages</h3>
        <ul>
          {languages.map(skill => (
            <li key={skill.name}>{skill.name}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
```

## Data Source

The data was extracted from [mehedims.com](https://mehedims.com) and includes:

- **Name**: Mehedi Hasan
- **Title**: Freelancer And Web Developer From Bangladesh
- **Experience**: 3+ years
- **Location**: Bangladesh
- **Email**: hello@mehedims.com
- **GitHub**: https://github.com/asma019/
- **Twitter**: @mehedihasan
- **Skills**: HTML, CSS, JavaScript, TypeScript, Node.js, Python, Express, Java, MySQL

## Fallbacks and Placeholders

Where specific data wasn't available from the source website:

1. **Project Details**: Generic placeholder projects are included as examples. These should be replaced with actual project data when available.

2. **Experience Highlights**: A general freelance experience entry is included. Add specific roles and achievements as needed.

3. **Social Links**: Optional fields (like LinkedIn) use the `?` operator and will be `undefined` if not provided.

4. **Project Links**: Demo and repository links are optional and can be added when available.

## Extending the Data

To add more information:

1. **Add new projects**: Push to the `projects` array in `projects.ts`
2. **Add skills**: Add to the `skills` array in `bio.ts`
3. **Add experience**: Add to the `experienceHighlights` array in `bio.ts`
4. **Add social links**: Update the `socialLinks` object in `bio.ts`

All data is strongly typed, so TypeScript will guide you on the required fields.
