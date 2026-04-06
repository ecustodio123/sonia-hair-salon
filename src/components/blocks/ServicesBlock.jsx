import { services } from "../../data/demoContent";
import ServiceCard from "../composites/ServiceCard";
import Container from "../primitives/Container";
import SectionHeading from "../primitives/SectionHeading";

function ServicesBlock() {
  return (
    <section className="surface-section services-block">
      <Container>
        <SectionHeading
          title="Get Your Perfect Hairstyle"
          description="Custom services for women and men, from everyday shape-ups to complete color transformations."
        />
        <div className="card-grid three">
          {services.slice(0, 3).map((item) => (
            <ServiceCard key={item.title} item={item} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default ServicesBlock;
