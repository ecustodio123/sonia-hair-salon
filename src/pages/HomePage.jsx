import HeroBlock from "../components/blocks/HeroBlock";
import ServicesBlock from "../components/blocks/ServicesBlock";
import TestimonialsBlock from "../components/blocks/TestimonialsBlock";
import ContactBlock from "../components/blocks/ContactBlock";
import LanguageSwitcher from "../components/layout/LanguageSwitcher";

function HomePage() {
  return (
    <main>
      <LanguageSwitcher />
      <HeroBlock />
      <ServicesBlock />
      <TestimonialsBlock />
      <ContactBlock />
    </main>
  );
}

export default HomePage;
