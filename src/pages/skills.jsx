import { FiCode, FiDatabase, FiGitBranch, FiGrid, FiServer } from "react-icons/fi";

const categories = [
  {
    title: "Frontend interfaces",
    Icon: FiCode,
    description: "Responsive layouts, reusable components, and interactive forms.",
    technologies: ["React", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    title: "Backend & authentication",
    Icon: FiServer,
    description: "REST endpoints, login flows, and protected application pages.",
    technologies: ["PHP", "REST APIs", "JWT"],
  },
  {
    title: "Databases",
    Icon: FiDatabase,
    description: "Product catalogs, stock updates, and sales reporting.",
    technologies: ["MySQL", "SQL"],
  },
  {
    title: "Development workflow",
    Icon: FiGitBranch,
    description: "Version control, source hosting, and frontend builds.",
    technologies: ["Git", "GitHub", "Vite"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <h2 className="section-title">Technical skills</h2>
        <div className="skills-grid">
          {categories.map(({ title, Icon, description, technologies }) => (
            <article className="skill-card" key={title}>
              <h3><Icon aria-hidden="true" /> {title}</h3>
              <p>{description}</p>
              <ul className="tags" aria-label="Technologies">
                {technologies.map((technology) => <li key={technology}>{technology}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <div className="education">
          <div>
            <h3><FiGrid aria-hidden="true" /> Education</h3>
            <p>Bachelor's in Software Engineering <span>&middot; FAST NUCES</span></p>
          </div>
          <span>2021&ndash;2025</span>
        </div>
      </div>
    </section>
  );
}
