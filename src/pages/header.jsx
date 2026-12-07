import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const links = [
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-layout">
        <a href="#home" className="wordmark" onClick={() => setOpen(false)}>
          <span aria-hidden="true">OI</span> Osama Irfan
        </a>
        <button
          type="button"
          className="menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-controls="primary-nav"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
        <nav id="primary-nav" aria-label="Primary" className="site-nav" data-open={open}>
          {links.map(({ label, href }) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
