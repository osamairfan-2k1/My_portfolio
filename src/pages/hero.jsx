import { FiArrowDownRight, FiDownload, FiMapPin } from "react-icons/fi";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-layout">
        <div>
          <p className="eyebrow">Software Engineer</p>
          <h1>Osama Irfan<span>.</span></h1>
          <p className="hero-intro">
            I build full-stack web applications with React and PHP, with a focus on
            clear interfaces and practical workflows.
          </p>
          <div className="actions">
            <a className="button button-primary" href="#projects">
              View projects <FiArrowDownRight aria-hidden="true" />
            </a>
            <a className="button" href={`${import.meta.env.BASE_URL}cv.pdf`} download="Osama-Irfan-CV.pdf">
              Download CV <FiDownload aria-hidden="true" />
            </a>
          </div>
        </div>
        <aside className="hero-profile" aria-label="Professional summary">
          <p className="availability"><span aria-hidden="true" />Available for work</p>
          <dl>
            <div><dt>Focus</dt><dd>Full-stack web development</dd></div>
            <div><dt>Core stack</dt><dd>React, PHP, MySQL</dd></div>
            <div><dt>Based in</dt><dd><FiMapPin aria-hidden="true" /> Pakistan</dd></div>
          </dl>
        </aside>
      </div>
    </section>
  );
}
