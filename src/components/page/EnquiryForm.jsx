import { EMAIL } from "../../data/site";
import { S } from "./pageStyles";

/**
 * Simple enquiry form. Submits through the visitor's mail app (mailto) until a
 * form backend is connected.
 * @param {{fields: [string, string?][], subject: string, button?: string}} props
 */
export default function EnquiryForm({ fields, subject, button = "Submit" }) {
  return (
    <form
      action={`mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`}
      method="post"
      encType="text/plain"
      style={{ display: "grid", gap: "0.5rem", marginTop: "1.5rem" }}
    >
      {fields.map(([name, type]) =>
        type === "textarea" ? (
          <textarea
            key={name}
            name={name}
            placeholder={name}
            rows={4}
            style={S.input}
          />
        ) : (
          <input
            key={name}
            name={name}
            placeholder={name}
            type={type || "text"}
            style={S.input}
          />
        ),
      )}
      <p style={{ ...S.p, fontSize: "var(--text-small)", marginTop: "0.5rem" }}>
        By submitting this form, I consent to receive communications from
        Abinandana Infra through WhatsApp, SMS, email, phone calls, and other
        channels.
      </p>
      <div>
        <button
          type="submit"
          style={{
            ...S.btn,
            cursor: "pointer",
            background: "transparent",
            color: "inherit",
          }}
        >
          {button}
        </button>
      </div>
    </form>
  );
}
