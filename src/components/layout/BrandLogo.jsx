import soniaFloresLogo from "../../assets/img/SoniaFloresLogo-transparent.png";
import { useI18n } from "../../lang/i18n";

function BrandLogo({ className = "" }) {
  const { t } = useI18n();

  return (
    <div className={`brand-logo ${className}`.trim()} aria-label={t("logo.aria")}>
      <img className="brand-logo__image" src={soniaFloresLogo} alt={t("logo.alt")} />
    </div>
  );
}

export default BrandLogo;
