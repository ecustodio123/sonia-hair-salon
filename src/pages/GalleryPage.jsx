import { galleryImages } from "../data/demoContent";
import Container from "../components/primitives/Container";
import SectionHeading from "../components/primitives/SectionHeading";

function GalleryPage() {
  return (
    <main className="surface-section">
      <Container>
        <SectionHeading
          title="Gallery"
          description="A quick look at our recent cuts, color work, and styling finishes."
        />

        <div className="gallery-grid">
          {galleryImages.map((item) => (
            <article className="gallery-card" key={item.title}>
              <img src={item.image} alt={item.title} loading="lazy" />
            </article>
          ))}
        </div>
      </Container>
    </main>
  );
}

export default GalleryPage;
