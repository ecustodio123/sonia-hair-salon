import soniaFloresLogo from "../../assets/img/SoniaFloresLogo-transparent.png";

function BrandLogo({ className = "" }) {
  return (
    <div className={`brand-logo ${className}`.trim()} aria-label="Glamour Hair Studio logo">
      <img className="brand-logo__image" src={soniaFloresLogo} alt="Glamour Hair Studio" />
    </div>
  );
}

export default BrandLogo;
