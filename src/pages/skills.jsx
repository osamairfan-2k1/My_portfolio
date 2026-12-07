import { FiArrowUpRight, FiCode, FiCpu, FiDatabase, FiGitBranch, FiGrid, FiServer } from "react-icons/fi";

const aiWorkflow = [
  {
    title: "Write specific prompts",
    description: "Describe the goal, point to the relevant files, and specify what the result should preserve.",
  },
  {
    title: "Prototype and iterate",
    description: "Use Codex to draft changes in the existing React codebase, then refine the design through feedback.",
  },
  {
    title: "Verify the changes",
    description: "Inspect the diff and run lint and the production build before publishing.",
  },
];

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
        <article className="skill-card ai-workflow">
          <h3><FiCpu aria-hidden="true" /> AI-assisted development</h3>
          <ol className="ai-steps">
            {aiWorkflow.map(({ title, description }) => (
              <li key={title}>
                <h4>{title}</h4>
                <p>{description}</p>
              </li>
            ))}
          </ol>
          <p className="ai-example">
            I used this workflow to redesign this portfolio, refining the layout,
            dark palette, and skills section across several rounds of feedback.
          </p>
          <a
            className="text-link"
            href="https://github.com/osamairfan-2k1/My_portfolio/compare/de8bbe6...65d186b"
            target="_blank"
            rel="noreferrer"
          >
            View the redesign changes <FiArrowUpRight aria-hidden="true" />
          </a>
        </article>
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
