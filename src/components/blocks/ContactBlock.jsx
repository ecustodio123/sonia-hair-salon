import Button from "../primitives/Button";
import Container from "../primitives/Container";
import SectionHeading from "../primitives/SectionHeading";

function ContactBlock({ title = "Book Your Next Visit", description = "Tell us which service you need and your preferred date. We will confirm your appointment shortly." }) {
  return (
    <section className="surface-section contact-section">
      <Container>
        <SectionHeading title={title} description={description} />
        <div className="contact-block">
          <article className="contact-panel">
            <div className="form-grid">
              <input className="input" placeholder="Full Name*" />
              <input className="input" placeholder="Phone*" />
            </div>
            <input className="input" placeholder="Email*" style={{ marginTop: "0.7rem" }} />
            <select className="select" style={{ marginTop: "0.7rem" }} defaultValue="">
              <option value="" disabled>
                Interested in
              </option>
              <option>Haircut + Styling</option>
              <option>Color Service</option>
              <option>Women Services</option>
              <option>Men Services</option>
            </select>
            <textarea className="textarea" rows="5" placeholder="Message" style={{ marginTop: "0.7rem" }} />
            <Button className="w-full" style={{ marginTop: "0.7rem" }}>
              Send Request
            </Button>
          </article>

          <article className="contact-panel">
            <iframe
              title="Sonia Hair Salon map"
              src="https://maps.google.com/maps?q=242%20Raritan%20Ave%20Highland%20Park%20NJ&t=&z=13&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
            />
          </article>
        </div>
      </Container>
    </section>
  );
}

export default ContactBlock;
