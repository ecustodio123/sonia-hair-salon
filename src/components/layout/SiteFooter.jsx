import { useI18n } from "../../lang/i18n";
import Container from "../primitives/Container";
import BrandLogo from "./BrandLogo";

function SiteFooter() {
  const { t } = useI18n();

  return (
    <footer className="footer">
      <Container className="footer-grid">
        <div>
          <BrandLogo className="footer-logo" />
          <p>{t("footer.description")}</p>
          <p className="footer-highlight">{t("business.phoneDisplay")}</p>
          <p>{t("business.email")}</p>
          <div className="footer-socials" aria-label={t("footer.socialAria")}>
            <a
              className="social-pill"
              href="https://www.instagram.com/soniafloreshair/?hl=es"
              target="_blank"
              rel="noreferrer"
              aria-label={t("footer.socialInstagram")}
            >
              <img src="/instagram-icon.svg" alt={t("footer.socialInstagram")} />
            </a>
            <a
              className="social-pill"
              href="https://www.facebook.com/profile.php?id=100063058268349"
              target="_blank"
              rel="noreferrer"
              aria-label={t("footer.socialFacebook")}
            >
              <img src="/facebook-icon.svg" alt={t("footer.socialFacebook")} />
            </a>
            <a
              className="social-pill"
              href="https://www.instagram.com/soniafloreshair/?hl=es"
              target="_blank"
              rel="noreferrer"
              aria-label={t("footer.socialTikTok")}
            >
              <img src="/tiktok-icon.svg" alt={t("footer.socialTikTok")} />
            </a>
          </div>
        </div>

        <div>
          <h4>{t("footer.addressTitle")}</h4>
          <p>
            {t("business.addressLine1")}
            <br />
            {t("business.addressLine2")}
          </p>
        </div>

        <div>
          <h4>{t("footer.openHoursTitle")}</h4>
          <p>{t("footer.hours.monTue")}</p>
          <p>{t("footer.hours.wedThu")}</p>
          <p>{t("footer.hours.friday")}</p>
          <p>{t("footer.hours.saturday")}</p>
          <p>{t("footer.hours.sunday")}</p>
        </div>
      </Container>
      <div className="footer-bottom">{t("footer.rights")}</div>
    </footer>
  );
}

export default SiteFooter;
