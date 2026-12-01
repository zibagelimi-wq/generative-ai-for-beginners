# Ziba Qrochet: patronenwinkel

Een eenvoudige website (alleen HTML/CSS/JS, geen server nodig) om je haakpatronen als PDF te verkopen, in de stijl van een Etsy-shop.

## Bekijken
Open `index.html` in je browser.

## Aanpassen (alles in `products.js`)
- **Producten:** titel, prijs, niveau, beschrijving, "wat je krijgt" en materialen.
- **Eigen foto's:** zet een foto in de map `images/` en vul bij het product `image: "images/mijn-foto.jpg"` in. Vierkante foto's (bijv. 1200×1200) werken het best.
- **Video-link:** `video:` per patroon, naar je YouTube Short of tutorial.
- **Betalen:** de site zelf neemt geen betalingen aan. Kies een van deze opties:
  1. **Payhip / Gumroad / Ko-fi Shop**: upload daar je PDF's (automatische levering na betaling) en zet de shop-link in `CHECKOUT_URL`, of per product in `checkoutUrl`.
  2. **Etsy:** zet per product de link naar de Etsy-listing in `checkoutUrl`.
  3. Niets ingevuld → klanten sturen een bestelling per e-mail naar `ORDER_EMAIL` (vul je eigen adres in!).

## Online zetten (gratis)
Upload de map naar **Netlify Drop** (app.netlify.com/drop) of **GitHub Pages**. Koppel daarna eventueel een eigen domein zoals `zibaqrochet.nl`.

Zie `VERGELIJKING-INSTAGRAM-YOUTUBE.md` voor de analyse van je kanalen.
