import { womenServices } from "../data/demoContent";
import Container from "../components/primitives/Container";
import SectionHeading from "../components/primitives/SectionHeading";
import ServiceCard from "../components/composites/ServiceCard";

function WomenPage() {
  return (
    <main className="surface-section">
      <Container>
        <SectionHeading
          title="Women"
          description="Specialized cuts, styling, and color services tailored to your hair texture, lifestyle, and desired look."
        />
        <div className="card-grid three">
          {womenServices.map((item) => (
            <ServiceCard key={item.title} item={item} />
          ))}
        </div>
      </Container>
    </main>
  );
}

export default WomenPage;
