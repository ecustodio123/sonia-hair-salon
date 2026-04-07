import { services } from "../../data/demoContent";
import { useI18n } from "../../lang/i18n";
import ServiceCard from "../composites/ServiceCard";
import Container from "../primitives/Container";
import SectionHeading from "../primitives/SectionHeading";

function ServicesBlock() {
  const { t } = useI18n();

  return (
    <section className="surface-section services-block">
      <Container>
        <SectionHeading title={t("home.servicesBlock.title")} description={t("home.servicesBlock.description")} />
        <div className="card-grid three">
          {services.slice(0, 3).map((item) => (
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
      </Container>
    </section>
  );
}

export default ServicesBlock;
