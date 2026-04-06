import { NavLink } from "react-router-dom";
import { heroContent } from "../../data/demoContent";
import Button from "../primitives/Button";
import Container from "../primitives/Container";

function HeroBlock() {
  return (
    <section className="page-hero" style={{ backgroundImage: `url(${heroContent.image})` }}>
      <div className="page-hero__overlay" />
      <Container className="page-hero__inner">
        <div className="hero-content">
          <p className="hero-content__eyebrow">{heroContent.eyebrow}</p>
          <h1>{heroContent.title}</h1>
          <p>{heroContent.description}</p>
          <NavLink to="/contact">
            <Button>{heroContent.cta}</Button>
          </NavLink>
        </div>
      </Container>
    </section>
  );
}

export default HeroBlock;
