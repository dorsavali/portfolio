import { useI18n } from "@/i18n";
import "./Footer.css";

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer className="footer">
      <div className="site-container footer-inner">
        <p>© 2026 Dorsa Valli</p>

        <nav className="footer-socials" aria-label={t("footer.socialLinks")}>
          <a href="https://github.com/Dorsavali" target="_blank" rel="noreferrer">
            {t("social.github")}
          </a>
          <a
            href="https://www.linkedin.com/in/dorsavalli/"
            target="_blank"
            rel="noreferrer"
          >
            {t("social.linkedin")}
          </a>
          <a href="mailto:dorsavalli.dev@gmail.com">{t("footer.email")}</a>
        </nav>

        <a className="footer-back-to-top" href="#home">
          {t("footer.backToTop")}
        </a>
      </div>
    </footer>
  );
}
