import ContactBlock from "../components/blocks/ContactBlock";
import { useI18n } from "../lang/i18n";

function ContactPage() {
  const { t } = useI18n();

  return (
    <main>
      <ContactBlock title={t("pages.contact.title")} description={t("pages.contact.description")} />
    </main>
  );
}

export default ContactPage;
