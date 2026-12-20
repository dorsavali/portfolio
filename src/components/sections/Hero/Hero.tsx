import { useI18n } from "@/i18n";
import ParticleMonogram from "./ParticleMonogram";
import "./Hero.css";

function Hero() {
  const { locale, t } = useI18n();
  const showPeriod = locale !== "fa";

  return (
    <section id="home" className="site-container hero" data-locale={locale}>
      <div className="hero__copy">
        <h1 className="hero__headline">
          <span className="hero__line-mask">
            <span className="hero__line hero__line--first">
              {t("hero.headlineLine1")}
            </span>
          </span>
          <span className="hero__line-mask">
            <span className="hero__line hero__line--second">
              {t("hero.headlineLine2")}
              {showPeriod && (
                <span className="hero__period" aria-hidden="true" />
              )}
            </span>
          </span>
        </h1>

        <p className="hero__description">{t("hero.description")}</p>

        <div className="hero__actions">
          <a className="hero__action" href="#work">
            <span>{t("hero.viewProjects")}</span>
            <span className="hero__action-dot" aria-hidden="true" />
          </a>
          <a className="hero__action" href="#contact">
            <span>{t("hero.contact")}</span>
            <span className="hero__action-dot" aria-hidden="true" />
          </a>
        </div>
      </div>

      <ParticleMonogram label={t("hero.monogramLabel")} />
    </section>
  );
}

export default Hero;
