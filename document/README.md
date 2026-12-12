# Abinandana Infra: existing website content (page-wise)

Source: https://abinandanainfra.com/ . Captured 2026-12-12 from the live site through a real browser, so the text in these files is the exact page text (not summaries), except where a file says otherwise.

Use this folder as the content source for the new website.

## Structure
| Folder | Page(s) |
|---|---|
| 00-site-wide | header menu, footer, contact details, social links, tech notes |
| 01-home | Home `/` (content.md + images.md) |
| 02-about-us | About Us `/about-us` (vision, mission, goal, management team) |
| 03-projects | Completed projects list, Ongoing projects list, and detail pages: Vrinda Villas, Skylark-1, Emerald Mall |
| 04-nri | NRI Services `/nri` |
| 05-careers | Careers `/careers` (2 open positions) |
| 06-contact-us | Contact Us `/contact-us` |
| 07-gallery | Gallery `/gallery` (25 image files) |
| 08-blogs | Blog listing + 7 full posts in `posts/` |
| 09-seo-landing-pages | The 8 local-SEO pages from the footer "Typology" list (keep their URLs) |
| 10-legal | Disclaimer / Terms, Privacy Policy |
| images | Media index (files not downloaded, see below) |

## What is NOT here yet
1. **Image and video files.** The build environment could not download from abinandanainfra.com / api.abinandanainfra.com, so every image/video is recorded as its exact URL (see images/README.md). They need to be downloaded separately.
2. **Completed project detail pages** (20 projects, e.g. /projects/flora-apartments, /projects/aster1): only the listing cards were captured.
3. **Project detail extras on the three ongoing projects:** floor plans, master plan, gallery tabs and brochure PDFs (images/files).
4. Home page counter values (Years / Projects / Upcoming Projects): the page text shows 0+ because they animate in.

## Inconsistencies found in the current content (decide before reusing)
- Project count: "40+" vs "45" vs "42 delivered and 12 ongoing"
- Years: "since 2005 ... 17 years ago" (it is 2026, so about 21 years); NRI page says "18+ years"; Swapna bio says "over 15 years"
- Vrinda Villas: 186 villas (key facts) vs 198 villas (description)
- Skylark-1: land 2.2 acres (text) vs 2.325 acres (key facts); "10 floors" vs "10 towers" vs C+S+10
- Emerald: "8-floor" vs B1+B2+G+8 vs "nine floors"
- Brand spelling: Abinandana / Abhinandana; "Realty" vs "Reality"
- Home "Commercial Projects" card text is a generic company line, not about Emerald
- Duplicated/incorrect items on /nri (Home Loan Guidance listed twice, Investment Advisory has the property-management text)
- Siliver Crysta is called "commercial" and "residential complex" in the same sentence
