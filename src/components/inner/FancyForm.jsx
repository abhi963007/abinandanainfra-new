import { useState } from "react";
import { motion } from "motion/react";
import { EMAIL } from "../../data/site";
import { EASE } from "./motion";

/**
 * Enquiry form with floating labels and staggered field reveal.
 * Sends through the visitor's mail app (mailto) until a backend is connected.
 * fields: [{ name, label, type?, options?, full? }]
 */
export default function FancyForm({ fields, subject, button = "Send", values = {}, id }) {
  const [sent, setSent] = useState(false);
  return (
    <form
      id={id}
      className="ip-form"
      action={`mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`}
      method="post"
      encType="text/plain"
      onSubmit={() => setSent(true)}
    >
      {fields.map((f, i) => {
        const common = { id: `${id || "f"}-${f.name}`, name: f.label, placeholder: " ", required: f.required };
        return (
          <motion.div
            key={f.name}
            className={`ip-field${f.full || f.type === "textarea" ? " ip-field-full" : ""}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: EASE, delay: i * 0.05 }}
          >
            {f.type === "textarea" ? (
              <textarea rows={4} {...common} />
            ) : f.type === "select" ? (
              <select {...common} defaultValue={values[f.name] || ""} key={values[f.name] || "none"}>
                <option value="" disabled>
                  {" "}
                </option>
                {f.options.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : (
              <input type={f.type || "text"} {...common} />
            )}
            <label htmlFor={common.id}>{f.label}</label>
            <span className="ip-field-line" aria-hidden="true" />
          </motion.div>
        );
      })}
      <div className="ip-form-foot ip-field-full">
        <p className="ip-small">
          By submitting this form, I consent to receive communications from Abinandana Infra through WhatsApp, SMS, email,
          phone calls, and other channels.
        </p>
        <button type="submit" className="ip-submit">
          <span>{sent ? "Opening your mail app…" : button}</span>
          <span className="ip-submit-arrow" aria-hidden="true">
            →
          </span>
        </button>
      </div>
    </form>
  );
}
