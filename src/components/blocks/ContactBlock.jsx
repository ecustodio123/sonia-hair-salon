import { useMemo, useState } from "react";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { useI18n } from "../../lang/i18n";
import Button from "../primitives/Button";
import Container from "../primitives/Container";
import SectionHeading from "../primitives/SectionHeading";

const EMAILJS_SDK_URL = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
const TARGET_EMAIL = "rbossa123@gmail.com";

let emailJsLoaderPromise = null;

function loadEmailJsSdk() {
  if (window.emailjs?.send) {
    return Promise.resolve(window.emailjs);
  }

  if (emailJsLoaderPromise) {
    return emailJsLoaderPromise;
  }

  emailJsLoaderPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector("script[data-emailjs-sdk='true']");

    if (existing) {
      existing.addEventListener("load", () => resolve(window.emailjs));
      existing.addEventListener("error", () => reject(new Error("Failed to load EmailJS SDK")));
      return;
    }

    const script = document.createElement("script");
    script.src = EMAILJS_SDK_URL;
    script.async = true;
    script.dataset.emailjsSdk = "true";
    script.onload = () => {
      if (window.emailjs?.send) {
        resolve(window.emailjs);
        return;
      }
      reject(new Error("EmailJS SDK loaded but unavailable"));
    };
    script.onerror = () => reject(new Error("Failed to load EmailJS SDK"));

    document.body.appendChild(script);
  });

  return emailJsLoaderPromise;
}

const initialForm = {
  fullName: "",
  phone: "",
  email: "",
  interestedIn: "",
  message: "",
};

function ContactBlock({ title, description }) {
  const { t } = useI18n();
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [isSending, setIsSending] = useState(false);
  const calendlyUrl = t("business.calendlyUrl");

  const serviceOptions = useMemo(
    () => ["haircutStyling", "colorService", "womenServices", "menServices"],
    []
  );

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: "idle", message: "" });

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        type: "error",
        message: t("contactBlock.messages.configError"),
      });
      return;
    }

    try {
      setIsSending(true);
      const emailjs = await loadEmailJsSdk();

      await emailjs.send(
        serviceId,
        templateId,
        {
          to_email: TARGET_EMAIL,
          from_name: formData.fullName,
          from_email: formData.email,
          phone: formData.phone,
          service: t(`contactBlock.options.${formData.interestedIn}`),
          message: formData.message,
          submitted_at: new Date().toLocaleString(),
        },
        {
          publicKey,
        }
      );

      setStatus({
        type: "success",
        message: t("contactBlock.messages.success"),
      });
      setFormData(initialForm);
    } catch (error) {
      console.error("EmailJS send error", error);
      setStatus({
        type: "error",
        message: t("contactBlock.messages.error"),
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="surface-section contact-section">
      <Container>
        <SectionHeading
          title={title ?? t("contactBlock.defaultTitle")}
          description={description ?? t("contactBlock.defaultDescription")}
        />
        <div className="contact-block">
          <article className="contact-panel">
            <div className="contact-booking">
              <div>
                <h3>{t("contactBlock.calendly.title")}</h3>
                <p>{t("contactBlock.calendly.description")}</p>
              </div>
              <a className="btn btn-primary contact-booking__button" href={calendlyUrl} target="_blank" rel="noreferrer">
                <CalendarMonthIcon sx={{ fontSize: 18 }} />
                {t("contactBlock.calendly.cta")}
                <OpenInNewIcon sx={{ fontSize: 16 }} />
              </a>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <input
                  className="input"
                  name="fullName"
                  placeholder={t("contactBlock.fields.fullName")}
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
                <input
                  className="input"
                  name="phone"
                  placeholder={t("contactBlock.fields.phone")}
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
              <input
                className="input"
                name="email"
                type="email"
                placeholder={t("contactBlock.fields.email")}
                value={formData.email}
                onChange={handleChange}
                style={{ marginTop: "0.7rem" }}
                required
              />
              <select
                className="select"
                name="interestedIn"
                style={{ marginTop: "0.7rem" }}
                value={formData.interestedIn}
                onChange={handleChange}
                required
              >
                <option value="" disabled>
                  {t("contactBlock.fields.interestedIn")}
                </option>
                {serviceOptions.map((optionKey) => (
                  <option key={optionKey} value={optionKey}>
                    {t(`contactBlock.options.${optionKey}`)}
                  </option>
                ))}
              </select>
              <textarea
                className="textarea"
                name="message"
                rows="5"
                placeholder={t("contactBlock.fields.message")}
                value={formData.message}
                onChange={handleChange}
                style={{ marginTop: "0.7rem" }}
                required
              />

              {status.type !== "idle" ? (
                <p className={`contact-status ${status.type === "error" ? "is-error" : "is-success"}`}>
                  {status.message}
                </p>
              ) : null}

              <Button className="w-full" style={{ marginTop: "0.7rem" }} type="submit" disabled={isSending}>
                {isSending ? t("contactBlock.submitLoading") : t("contactBlock.submit")}
              </Button>
            </form>
          </article>

          <article className="contact-panel">
            <iframe
              title={t("contactBlock.mapTitle")}
              src="https://maps.google.com/maps?q=76%20Livingston%20Ave%20New%20Brunswick%20NJ%2008901&t=&z=13&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
            />
          </article>

          <article className="contact-panel calendly-panel">
            <iframe
              title={t("contactBlock.calendly.widgetTitle")}
              src={calendlyUrl}
              loading="lazy"
            />
          </article>
        </div>
      </Container>
    </section>
  );
}

export default ContactBlock;
