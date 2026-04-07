import { womenServices } from "../data/demoContent";
import { useI18n } from "../lang/i18n";
import Container from "../components/primitives/Container";
import SectionHeading from "../components/primitives/SectionHeading";
import ServiceCard from "../components/composites/ServiceCard";

function WomenPage() {
  const { t } = useI18n();

  return (
    <main className="surface-section">
      <Container>
        <SectionHeading title={t("pages.women.title")} description={t("pages.women.description")} />
        <div className="card-grid three">
          {womenServices.map((item) => (
            <ServiceCard
              key={item.id}
              item={{
                image: item.image,
                title: t(`catalog.womenServices.${item.id}.title`),
                description: t(`catalog.womenServices.${item.id}.description`),
              }}
            />
          ))}
        </div>
      </Container>
    </main>
  );
}

export default WomenPage;
