import { SmoothScroll } from "../kit/SmoothScroll";
import Navbar from "../layout/Navbar";
import SiteFooter from "../layout/SiteFooter";
import CtaPosterPhoto from "../sections/CtaPosterPhoto";
import {
  ENQUIRE_CTA,
  NAV_ITEMS,
  PHONE,
  PHONE_HREF,
  SITE_NAME,
} from "../../data/site";
import { PAGE_PALETTE } from "./pageStyles";

/** Frame shared by every inner page: navbar, page content, optional CTA poster, footer. */
export default function PageShell({ children, hideCta = false }) {
  return (
    <main
      data-button="outline"
      data-card="frame"
      data-pattern="none"
      style={PAGE_PALETTE}
      className="relative isolate overflow-clip bg-background text-foreground"
    >
      <SmoothScroll />
      <div className="kit-pattern" aria-hidden="true" />
      <Navbar brand={SITE_NAME} navItems={NAV_ITEMS} cta={ENQUIRE_CTA} />
      {children}
      {!hideCta && (
        <div id="cta">
          <CtaPosterPhoto
            title="A home of your own"
            script="Hyderabad"
            description="Villas, apartments and commercial spaces"
            imageSrc="/images/ab-home-dream-1600.webp"
            imageAlt="A family holding up a house shape against a sunset sky"
            primaryButton={ENQUIRE_CTA}
            secondaryButton={{ text: `Call ${PHONE}`, href: PHONE_HREF }}
          />
        </div>
      )}
      <div id="footer">
        <SiteFooter />
      </div>
    </main>
  );
}
