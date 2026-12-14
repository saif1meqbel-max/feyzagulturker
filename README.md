# The World According to Feyzagül

A self-contained website. Open `index.html` in a browser, or upload the whole `site` folder to any static host (Netlify, Vercel, GitHub Pages).

## Editing
- **Text:** all words are in `index.html`. Search for the sentence you want to change.
- **Turkish version:** all translations are in `js/i18n.js`. English is on the left, Turkish on the right. The EN / TR switch in the menu remembers each visitor's choice.
- **Quiz questions, results and "Get to know me" cards:** top of `js/main.js`.
- **Colours and fonts:** the variables at the top of `css/style.css`.
- **Images:** in `assets/img/`. Placeholders look like `<div class="ph" data-label="...">`. Replace one with `<img src="assets/img/your-photo.webp" alt="what is in the photo">`.
- **CV:** the Download CV button points to `assets/files/Feyzagul-Turker-CV.pdf`. To update it, replace that file with a new one of the same name.

Photos used come from Feyzagül's own portfolio PDF.

## Visitor stats
Uses GoatCounter (free, no cookies). Sign up at https://www.goatcounter.com/signup, then put your code in `GOATCOUNTER_CODE` at the top of `js/main.js`. Page views and clicks (CV download, Calendly, LinkedIn, deck downloads, case studies, quiz results) show at https://YOURCODE.goatcounter.com.

## LinkedIn preview card
The image is `assets/og-card.jpg`. Once the site is live, put the full web address in the `og:url`, `og:image` and `twitter:image` tags in `index.html`, then check it at https://www.linkedin.com/post-inspector/.

## Logo pop-ups
Clicking a logo at the bottom opens a small card. The text and website links live in the COMPANIES list near the top of js/main.js (English and Turkish side by side). Leave url as "" and the card shows "Website link coming soon" instead of a button.

## Contact form (Formspree)
The "Let's collaborate" form can send messages straight to her inbox. Sign up at formspree.io, create a form, and paste its endpoint (like https://formspree.io/f/abcdwxyz) into FORM_ENDPOINT at the top of js/main.js. Until then the form opens the visitor's email app. Free plan: 50 messages a month.

## Google
index.html has a hidden profile block (schema.org Person) so a search for her name shows the site well. When the domain is known, replace YOUR-DOMAIN in the commented go-live tags in the head and uncomment them, then add the site in Google Search Console. The Turkish version opens with ?lang=tr.

## 60-second version
The recruiter summary card is the dialog with id "quickDlg" near the bottom of index.html. Its Turkish text is in js/i18n.js.
