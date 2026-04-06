import { testimonials } from "../../data/demoContent";
import TestimonialCard from "../composites/TestimonialCard";
import Container from "../primitives/Container";
import SectionHeading from "../primitives/SectionHeading";

function TestimonialsBlock() {
  return (
    <section className="surface-section section-light">
      <Container>
        <SectionHeading
          title="Trusted by Our Clients"
          description="Local clients choose us for consistent results, personalized recommendations, and a welcoming salon experience."
        />
        <div className="card-grid three">
          {testimonials.map((item) => (
            <TestimonialCard key={item.name} item={item} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default TestimonialsBlock;
