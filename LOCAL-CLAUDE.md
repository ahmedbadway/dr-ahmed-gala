# Project: Dr. Ahmed Galal Clinic

> Project brief for this client. Fill what you know; leave the rest empty.
> Claude reads this after CLAUDE.md. Anything written here wins over CLAUDE.md for this project.

---

## 👤 Client
- **Name (Arabic / English):** د. أحمد جلال / Dr. Ahmed Galal
- **Field:** Aesthetic dermatology and injectables (Dermatology & Aesthetic Medicine, skin rejuvenation, hair restoration)
- **City:** Cairo, Egypt (two clinics: Sheikh Zayed and New Cairo)
- **Years of experience:**
- **Target audience:** (who visits the site, age, what they want)
- **What makes them different:** (1-2 lines)

---

## 📱 Contact & Social
- **WhatsApp (international, digits only, e.g. 201001234567):** 201113337472 (the site lists one "Phone / WhatsApp" number)
- **Phone:** +20 111 333 7472
- **Email:** galal.ahmedamer@gmail.com (taken from the existing site; confirm it is the clinic's public address)
- **Instagram:** drahmedgalal.g (from the existing site)
- **TikTok:** drahmedgalal_g (from the existing site)
- **Facebook:**
- **Google Maps link / address:** Sheikh Zayed: Izar Plaza Mall, Palm Hills (Wed 3 to 8 PM). New Cairo: Concord Plaza Mall, 90th Street (Mon 5 to 9 PM, Tue 1 to 8 PM). Map links `[PLACEHOLDER]` in Config.js; the Directions link appears once one is filled
- **Old website:**

---

## 🎨 Brand
- **Logo:** provided / needs design
- **Brand colors:** (hex if known, or "pick for me")
- **Vibe:** (e.g. premium, friendly, medical, luxury, playful)
- **Design direction:** soft
- **Motion level:** minimal / medium / rich
- **Default language on first visit:** en
- **Default theme on first visit:** system
- **Fonts:** (leave empty to let Claude pick an Arabic + Latin pair)
- **Reference sites he likes:**
- **Things he does NOT want:**

> Fixed by CLAUDE.md for every site, no need to write here: Arabic + English, RTL, light + dark mode, client image system, auto WebP.

---

## 📄 Pages & Content
- **Pages:** single page with sections: Hero, About, Services, Why Choose Us, Excellence, Testimonials, Before & After, FAQ, Contact
- **Main CTA:** Book Consultation / احجز استشارة
- **Contact method:** contact form, phone call, and WhatsApp
- **Services or products:** (list, with prices if shown)
- **Copy (text):** provided by client / Claude writes it (Arabic + English)
- **Testimonials:** 4 reviews from the first version of the site, NOT confirmed as real. They live in `REVIEWS` in Config.js (`show: true` for now). Waiting on Ahmed
- **Gallery / portfolio items:** lip fillers only (3 real watermarked photos). Full face, skin and hair are `show: false` until real photos with patient consent arrive

---

## 🖼️ Images & Media
- **Photos:** provided / placeholders until client uploads
- **Videos:** provided / not needed (hero video? yes / no)
- **Who uploads images later:** client (GitHub collaborator) / me
- **Client's GitHub username (if he uploads):**

---

## 🚀 Delivery
- **Platform:** GitHub Pages
- **Domain:** client's own (write it) / GitHub Pages link for now
- **EmailJS:** yes / no
- **Deadline:**

---

## 💬 Notes
- **Client-editable values live in `src/data/Config.js`:** contact details, both clinics (address, hours, map link), the reviews list and the before/after gallery flags. Links are built in `src/utils/ConfigHelpers.js`; an empty value hides its link or row.
- **Image guide for the client:** `public/images/README.md` (Egyptian Arabic). This project uses `public/images/` with exact filenames; there is no auto-WebP step, so extensions must match.
- **Numeric claims waiting on Ahmed (do not change until he confirms):** 5+ years (Hero stats, About "5+"), 5,000+ patients and 98% satisfaction (Hero stats, `about_stats_line` in both languages). The old 5.0 rating badge was removed with the Hero redesign. Also unverified: "Board Certified", "FDA-approved products" (FAQ a6), "100% evidence-based", "within 24 hours" (contact copy), and 5/5 stars on every review.
- **EmailJS:** keys are hardcoded in `Contact.jsx` (service `ahmedbooks`), which looks like Ahmed's own account. CLAUDE.md wants them in `.env` and on the client's account; waiting on Ahmed before moving them.
