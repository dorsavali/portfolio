interface ContactActionsProps {
  emailLabel: string;
  onInteraction: () => void;
}

export default function ContactActions({
  emailLabel,
  onInteraction,
}: ContactActionsProps) {
  return (
    <div className="contact-actions">
      <a
        className="contact-link"
        href="mailto:dorsavalli.dev@gmail.com"
        onMouseEnter={onInteraction}
        onFocus={onInteraction}
      >
        {emailLabel}
      </a>
      <a
        className="contact-link"
        href="https://www.linkedin.com/in/dorsavalli/"
        target="_blank"
        rel="noreferrer"
        onMouseEnter={onInteraction}
        onFocus={onInteraction}
      >
        LinkedIn
      </a>
    </div>
  );
}
