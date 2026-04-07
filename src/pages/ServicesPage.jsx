import { NavLink } from "react-router-dom";
import { services } from "../data/demoContent";
import { useI18n } from "../lang/i18n";
import Button from "../components/primitives/Button";
import Container from "../components/primitives/Container";
import SectionHeading from "../components/primitives/SectionHeading";
import ServiceCard from "../components/composites/ServiceCard";

function ServicesPage() {
  const { t } = useI18n();

  return (
    <main className="surface-section">
      <Container>
        <SectionHeading title={t("pages.services.title")} description={t("pages.services.description")} />

        <div className="card-grid three">
          {services.map((item) => (
            <ServiceCard
              key={item.id}
              item={{
                image: item.image,
                title: t(`catalog.services.${item.id}.title`),
                description: t(`catalog.services.${item.id}.description`),
              }}
            />
          ))}
        </div>

        <div className="page-cta">
          <p>{t("pages.services.ctaQuestion")}</p>
          <NavLink to="/contact">
            <Button variant="outline">{t("pages.services.ctaButton")}</Button>
          </NavLink>
        </div>
      </Container>
    </main>
  );
}

export default ServicesPage;
