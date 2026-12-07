import { FiArrowUpRight } from "react-icons/fi";

const projects = [
  {
    title: "Mini Mart POS",
    type: "Retail Management System",
    image: "minimart.png",
    description:
      "A point-of-sale and inventory management application designed to simplify everyday mini-mart operations, from processing customer purchases to monitoring stock.",
    features: [
      "Searchable product catalog for faster checkout",
      "Automatic inventory updates after sales",
      "Low-stock alerts and sales dashboard",
      "Secure login and protected application pages",
    ],
    tech: ["React", "PHP", "MySQL", "JWT"],
    code: "https://github.com/osamairfan-2k1/Mini_mart_POS",
  },
  {
    title: "Surgical Simulator",
    type: "Virtual Reality Training",
    image: "picture8.png",
    description:
      "A virtual reality surgical training project focused on gallbladder surgery. It aims to give trainees an interactive environment to practise procedures and receive feedback.",
    features: [
      "Interactive virtual reality training",
      "Feedback to support the learning process",
      "A simulated environment for surgical practice",
    ],
    tech: ["Unity", "C#", "Firebase"],
    code: "https://github.com/osamairfan-2k1/VR_SURGERY-SIMULATOR",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">Selected projects</h2>
        <div className="project-list">
          {projects.map((project) => (
            <article className="project" key={project.title}>
              <div className="project-image">
                <img src={`${import.meta.env.BASE_URL}${project.image}`} alt={`${project.title} screenshot`} loading="lazy" />
              </div>
              <div className="project-details">
                <p className="eyebrow">{project.type}</p>
                <h3>{project.title}</h3>
                <p className="description">{project.description}</p>
                <ul className="project-features">
                  {project.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
                <ul className="tags" aria-label="Technologies">
                  {project.tech.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <a className="text-link" href={project.code} target="_blank" rel="noreferrer">
                  View source <FiArrowUpRight aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
