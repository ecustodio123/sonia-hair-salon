import { NavLink } from "react-router-dom";
import { services } from "../data/demoContent";
import Button from "../components/primitives/Button";
import Container from "../components/primitives/Container";
import SectionHeading from "../components/primitives/SectionHeading";
import ServiceCard from "../components/composites/ServiceCard";

function ServicesPage() {
  return (
    <main className="surface-section">
      <Container>
        <SectionHeading
          title="Salon Services"
          description="Haircare services designed for style, maintenance, and healthy long-term results."
        />

        <div className="card-grid three">
          {services.map((item) => (
            <ServiceCard key={item.title} item={item} />
          ))}
        </div>

        <div className="page-cta">
          <p>Need a custom recommendation from our stylists?</p>
          <NavLink to="/contact">
            <Button variant="outline">Contact Us</Button>
          </NavLink>
        </div>
      </Container>
    </main>
  );
}

export default ServicesPage;
