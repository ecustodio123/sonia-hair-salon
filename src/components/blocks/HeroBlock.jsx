import { NavLink } from "react-router-dom";
import { heroImage } from "../../data/demoContent";
import { useI18n } from "../../lang/i18n";
import Button from "../primitives/Button";
import Container from "../primitives/Container";

function HeroBlock() {
  const { t } = useI18n();

  return (
    <section className="page-hero" style={{ backgroundImage: `url(${heroImage})` }}>
      <div className="page-hero__overlay" />
      <Container className="page-hero__inner">
        <div className="hero-content">
          <p className="hero-content__eyebrow">{t("home.hero.eyebrow")}</p>
          <h1>{t("home.hero.title")}</h1>
          <p>{t("home.hero.description")}</p>
          <NavLink to="/contact">
            <Button>{t("home.hero.cta")}</Button>
          </NavLink>
        </div>
      </Container>
    </section>
  );
}

export default HeroBlock;
