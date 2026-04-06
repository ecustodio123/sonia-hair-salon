import { menServices } from "../data/demoContent";
import Container from "../components/primitives/Container";
import SectionHeading from "../components/primitives/SectionHeading";
import ServiceCard from "../components/composites/ServiceCard";

function MenPage() {
  return (
    <main className="surface-section">
      <Container>
        <SectionHeading
          title="Men"
          description="Clean cuts and grooming services with modern or classic finishes, built around your personal style."
        />
        <div className="card-grid three">
          {menServices.map((item) => (
            <ServiceCard key={item.title} item={item} />
          ))}
        </div>
      </Container>
    </main>
  );
}

export default MenPage;
