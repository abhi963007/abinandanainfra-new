import { motion } from "motion/react";
import { EMAIL, PHONE, PHONE_HREF, PHONE_2, PHONE_2_HREF, SOCIAL } from "../data/site";
import PageShell from "../components/page/PageShell";
import PageIntro from "../components/inner/PageIntro";
import SectionHeading from "../components/inner/SectionHeading";
import FancyForm from "../components/inner/FancyForm";
import Reveal from "../components/inner/Reveal";
import TiltCard from "../components/inner/TiltCard";
import { REAL } from "../components/inner/images";
import { EASE_IN_OUT } from "../components/inner/motion";

const MAP_SRC = "https://www.google.com/maps?q=Abinandana+Infra+Reality+LLP,+Puppalaguda,+Manikonda,+Hyderabad&ll=17.4008113,78.3624356&z=16&output=embed";
const MAP_LINK = "https://www.google.com/maps/place/Abinandana+Infra+Reality+LLP+-+Construction+Company/@17.4008113,78.3624356,17z";

const FIELDS = [
  { name: "name", label: "Name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "number", label: "Number", type: "tel", required: true, full: true },
  { name: "message", label: "Message", type: "textarea" },
];

export default function ContactPage() {
  return (
    <PageShell>
      <PageIntro
        variant="split"
        label="Get in touch"
        title="Contact us"
        script="let's talk"
        text="Visit our office in Manikonda, call us, or send a message about any of our projects."
        chips={["Manikonda, Hyderabad"]}
        image={REAL.contactHero}
        imageAlt="Contact Abinandana Infra"
      />

      <section className="ip-section">
        <div className="ip-wrap ip-contact-grid">
          <TiltCard delay={0}>
            <div className="ip-contact-item">
              <span className="ip-label">Call us</span>
              <a className="ip-big-link" href={PHONE_HREF}>
                {PHONE}
              </a>
              <a className="ip-big-link ip-big-link-sm" href={PHONE_2_HREF}>
                {PHONE_2}
              </a>
            </div>
          </TiltCard>
          <TiltCard delay={0.09}>
            <div className="ip-contact-item">
              <span className="ip-label">Write to us</span>
              <a className="ip-big-link" href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
            </div>
          </TiltCard>
          <TiltCard delay={0.18}>
            <div className="ip-contact-item">
              <span className="ip-label">Office address</span>
              <p className="ip-body-lg">
                Abinandana Infra Reality LLP, Above Alanati Restaurant, 4th Floor, Sai Gowtham Colony, Puppalaguda, Manikonda,
                Hyderabad, Telangana 500089
              </p>
              <a className="ip-link-btn" href={MAP_LINK} target="_blank" rel="noopener">
                Open in Google Maps ↗
              </a>
            </div>
          </TiltCard>
          <TiltCard delay={0.27}>
            <div className="ip-contact-item">
              <span className="ip-label">Follow</span>
              <div className="ip-contact-social">
                <a href={SOCIAL.instagram} target="_blank" rel="noopener">
                  Instagram
                </a>
                <a href={SOCIAL.facebook} target="_blank" rel="noopener">
                  Facebook
                </a>
                <a href={SOCIAL.youtube} target="_blank" rel="noopener">
                  YouTube
                </a>
                <a href={SOCIAL.linkedin} target="_blank" rel="noopener">
                  LinkedIn
                </a>
              </div>
            </div>
          </TiltCard>
        </div>
      </section>

      <section className="ip-section ip-section-tint">
        <div className="ip-wrap">
          <SectionHeading label="Send a message" title="Tell us what you are looking for" />
          <div className="ip-contact-split">
            <div className="ip-map-card">
              <motion.div
                className="ip-map ip-map-tall"
                initial={{ clipPath: "inset(0% 0% 99% 0% round 1.25rem)" }}
                whileInView={{ clipPath: "inset(0% 0% 0% 0% round 1.25rem)" }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 1.2, ease: EASE_IN_OUT }}
              >
                <iframe title="Abinandana Infra office location" src={MAP_SRC} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              </motion.div>
              <div className="ip-map-foot">
                <span className="ip-label">Manikonda, Hyderabad</span>
                <a className="ip-link-btn" href={MAP_LINK} target="_blank" rel="noopener">
                  Open in Google Maps ↗
                </a>
              </div>
            </div>
            <div className="cr-form-card">
              <FancyForm id="contact-form" subject="Website enquiry" fields={FIELDS} button="Send message" />
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
