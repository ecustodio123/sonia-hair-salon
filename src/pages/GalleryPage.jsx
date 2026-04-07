import { galleryImages } from "../data/demoContent";
import { useI18n } from "../lang/i18n";
import Container from "../components/primitives/Container";
import SectionHeading from "../components/primitives/SectionHeading";

function GalleryPage() {
  const { t } = useI18n();

  return (
    <main className="surface-section">
      <Container>
        <SectionHeading title={t("pages.gallery.title")} description={t("pages.gallery.description")} />

        <div className="gallery-grid">
          {galleryImages.map((item) => (
            <article className="gallery-card" key={item.id}>
              <img src={item.image} alt={t(`catalog.galleryImages.${item.id}`)} loading="lazy" />
            </article>
          ))}
        </div>
      </Container>
    </main>
  );
}

export default GalleryPage;
