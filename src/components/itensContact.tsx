import "../assets/css/iconsContact.css";
import { useI18n } from "../i18n/context";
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
  const { t } = useI18n();

  return (
    <ul className="icons-contact" aria-label={t.about.contactsLabel}>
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
            <span className="sr-only"> {t.common.newTab}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default ItensContact;
