import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { FiArrowUp } from "react-icons/fi";

const socials = [
  { Icon: FaGithub, label: "GitHub", href: "https://github.com/osamairfan-2k1" },
  { Icon: FaLinkedin, label: "LinkedIn", href: "https://linkedin.com/in/osama-irfan" },
  { Icon: FaWhatsapp, label: "WhatsApp", href: "https://wa.me/923052407070" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-layout">
        <p>&copy; {new Date().getFullYear()} Osama Irfan</p>
        <ul className="social-links">
          {socials.map(({ Icon, label, href }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer">
                <Icon aria-hidden="true" /> {label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#home">Back to top <FiArrowUp aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
