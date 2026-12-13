import { EMAIL } from "../data/site";
import PageShell from "../components/page/PageShell";
import PageHero from "../components/page/PageHero";
import EnquiryForm from "../components/page/EnquiryForm";
import { S } from "../components/page/pageStyles";

function ContactCard({ label, value, href }) {
  const valueStyle = { ...S.h3, textTransform: "none" };
  return (
    <div style={{ ...S.card }}>
      <p style={S.label}>{label}</p>
      {href ? (
        <a href={href} style={valueStyle}>
          {value}
        </a>
      ) : (
        <p style={valueStyle}>{value}</p>
      )}
    </div>
  );
}

const MESSAGE_FIELDS = [
  ["Name"],
  ["Email", "email"],
  ["Number", "tel"],
  ["Message", "textarea"],
];

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero label="Get in touch" title="Contact us" />
      <section
        style={{
          ...S.wrap,
          paddingBottom: "clamp(3rem,7vw,6rem)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(20rem,1fr))",
          gap: "clamp(1.5rem,4vw,4rem)",
        }}
      >
        <div style={{ display: "grid", gap: "1.25rem", alignContent: "start" }}>
          <ContactCard
            label="Office address"
            value="Abinandana Infra Reality LLP, Above Alanati Restaurant, 4th Floor, Sai Gowtham Colony, Puppalaguda, Manikonda, Hyderabad, Telangana 500089"
          />
          <ContactCard
            label="Contact number"
            value="+91 9154156848 / +91 9154156849"
            href="tel:+919154156848"
          />
          <ContactCard
            label="Email address"
            value={EMAIL}
            href={`mailto:${EMAIL}`}
          />
        </div>
        <div>
          <h2 style={S.h2}>Send a message</h2>
          <EnquiryForm subject="Website enquiry" fields={MESSAGE_FIELDS} />
        </div>
      </section>
    </PageShell>
  );
}
