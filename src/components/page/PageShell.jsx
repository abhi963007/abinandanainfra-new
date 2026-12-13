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

/** Frame shared by every inner page: navbar, page content, CTA poster, footer. */
export default function PageShell({ children }) {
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
      <div id="cta">
        <CtaPosterPhoto
          title="A home of your own"
          script="Hyderabad"
          description="Villas, apartments and commercial spaces"
          imageSrc="/images/umbrella-chair-around-swimming-pool-neary-1600.webp"
          imageAlt="Lounger by the pool steps against a sunlit wall"
          primaryButton={ENQUIRE_CTA}
          secondaryButton={{ text: `Call ${PHONE}`, href: PHONE_HREF }}
        />
      </div>
      <div id="footer">
        <SiteFooter />
      </div>
    </main>
  );
}
