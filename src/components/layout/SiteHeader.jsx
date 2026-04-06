import PhoneIcon from "@mui/icons-material/Phone";
import { NavLink } from "react-router-dom";
import { topNavLinks } from "../../data/navigation";
import Container from "../primitives/Container";
import BrandLogo from "./BrandLogo";

function SiteHeader() {
  return (
    <header className="site-header">
      <Container className="header-top">
        <NavLink to="/" aria-label="Go to homepage">
          <BrandLogo />
        </NavLink>

        <nav className="header-links" aria-label="Primary navigation">
          {topNavLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <a className="header-phone" href="tel:7329001583">
          <PhoneIcon sx={{ fontSize: 16, marginBottom: "-2px" }} /> 732-900-1583
        </a>
      </Container>
    </header>
  );
}

export default SiteHeader;
