
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaPhp,
  FaLock,
  FaDatabase,
  FaGitAlt,
  FaGithub,
  FaGraduationCap,
  FaLaptopCode,
  FaServer,
  FaTools,
} from "react-icons/fa";

import { SiTailwindcss, SiMysql, SiVite } from "react-icons/si";
import { MdApi } from "react-icons/md";

const categories = [
  {
    title: "Frontend",
    CategoryIcon: FaLaptopCode,
    skills: [
      { name: "HTML5", Icon: FaHtml5 },
      { name: "CSS3", Icon: FaCss3Alt },
      { name: "JavaScript", Icon: FaJs },
      { name: "React", Icon: FaReact },
      { name: "Tailwind CSS", Icon: SiTailwindcss },
    ],
  },
  {
    title: "Backend",
    CategoryIcon: FaServer,
    skills: [
      { name: "PHP", Icon: FaPhp },
      { name: "REST APIs", Icon: MdApi },
      { name: "JWT Authentication", Icon: FaLock },
    ],
  },
  {
    title: "Database",
    CategoryIcon: FaDatabase,
    skills: [
      { name: "MySQL", Icon: SiMysql },
      { name: "SQL", Icon: FaDatabase },
    ],
  },
  {
    title: "Development Tools",
    CategoryIcon: FaTools,
    skills: [
      { name: "Git", Icon: FaGitAlt },
      { name: "GitHub", Icon: FaGithub },
      { name: "Vite", Icon: SiVite },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <h2 className="section-title">Skills &amp; education</h2>
        <div className="skills-grid">
          {categories.map(({ title, CategoryIcon, skills }) => (
            <article className="skill-card" key={title}>
              <h3><CategoryIcon aria-hidden="true" /> {title}</h3>
              <ul className="tags">
                {skills.map(({ name, Icon }) => (
                  <li key={name}><Icon aria-hidden="true" /> {name}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="education">
          <div>
            <h3><FaGraduationCap aria-hidden="true" /> Education</h3>
            <p>Bachelor's in Software Engineering <span>&middot; FAST NUCES</span></p>
          </div>
          <span>2021&ndash;2025</span>
        </div>
      </div>
    </section>
  );
}
