import "../assets/css/iconsContact.css";
import { GitHubIcon, LinkedInIcon } from "./icons";

const contacts = [
  {
    label: "LinkedIn",
    handle: "in/erick-dutra",
    href: "https://www.linkedin.com/in/erick-dutra/",
    Icon: LinkedInIcon,
  },
  {
    label: "GitHub",
    handle: "@ErickDutra",
    href: "https://github.com/ErickDutra",
    Icon: GitHubIcon,
  },
];

function ItensContact() {
  return (
    <ul className="icons-contact" aria-label="Redes sociais">
      {contacts.map(({ label, handle, href, Icon }) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noopener noreferrer" className="contact-link">
            <span className="contact-icon">
              <Icon width={20} height={20} />
            </span>
            <span className="contact-text">
              <span className="contact-label">{label}</span>
              <span className="contact-handle">{handle}</span>
            </span>
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default ItensContact;
