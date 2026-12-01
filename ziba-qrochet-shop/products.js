/* ==========================================================
   PATRONEN — pas hier je producten aan.
   - image: zet je eigen foto in /images en vul de bestandsnaam in
            (bijv. "images/mesh-tas.jpg"). Leeg = illustratie.
   - checkoutUrl: link naar je Etsy-listing, Payhip, Gumroad of
            Ko-fi product. Leeg = de algemene CHECKOUT_URL hieronder.
   - video: link naar de YouTube-video/short van dit werkje.
   ========================================================== */

// Waar klanten naartoe gaan bij "Afrekenen" (bijv. je Payhip/Etsy shop).
// Laat leeg om een e-mailbestelling te openen.
const CHECKOUT_URL = "";
const ORDER_EMAIL = "jouw-email@voorbeeld.nl"; // ← vervang door je eigen e-mail

const CATEGORIES = ["Alles", "Tassen", "Kleding", "Amigurumi", "Wonen", "Bundels"];

/* ---------- Illustraties (vervangen door foto's wanneer je wilt) ---------- */
const ART = {
  meshBag: `
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <defs><pattern id="mesh" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="14" height="14" fill="none"/><path d="M0 0h14M0 0v14" stroke="#C8664B" stroke-width="3"/></pattern></defs>
    <path d="M70 70c0-30 60-30 60 0" fill="none" stroke="#C8664B" stroke-width="9" stroke-linecap="round"/>
    <path d="M45 75h110l-12 95c-1 6-6 10-12 10H69c-6 0-11-4-12-10z" fill="#F6DCCF"/>
    <path d="M45 75h110l-12 95c-1 6-6 10-12 10H69c-6 0-11-4-12-10z" fill="url(#mesh)"/>
    <rect x="42" y="68" width="116" height="14" rx="7" fill="#C8664B"/>
    <circle cx="100" cy="135" r="14" fill="#F2B544"/><circle cx="80" cy="150" r="11" fill="#8FA98A"/>
  </svg>`,
  bolero: `
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <path d="M60 40l40 20 40-20 35 30-18 30-17-10v50c0 8-6 14-14 14h-6l-20-60-20 60h-6c-8 0-14-6-14-14V90l-17 10-18-30z" fill="#E8B4A8"/>
    <g stroke="#C77F70" stroke-width="2" fill="none" opacity=".7">
      <path d="M45 75q10 8 20 0t20 0"/><path d="M115 75q10 8 20 0t20 0"/>
      <path d="M68 100q8 6 16 0"/><path d="M116 100q8 6 16 0"/>
      <path d="M68 120q8 6 16 0"/><path d="M116 120q8 6 16 0"/>
    </g>
    <path d="M80 50l20 10 20-10" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
  </svg>`,
  amigurumi: `
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <circle cx="68" cy="58" r="20" fill="#C9A27E"/><circle cx="132" cy="58" r="20" fill="#C9A27E"/>
    <circle cx="68" cy="58" r="10" fill="#E8B4A8"/><circle cx="132" cy="58" r="10" fill="#E8B4A8"/>
    <ellipse cx="100" cy="148" rx="45" ry="38" fill="#C9A27E"/>
    <circle cx="100" cy="92" r="46" fill="#D8B28E"/>
    <circle cx="84" cy="88" r="5" fill="#3B2A24"/><circle cx="116" cy="88" r="5" fill="#3B2A24"/>
    <ellipse cx="100" cy="106" rx="14" ry="10" fill="#F4E3D0"/><circle cx="100" cy="102" r="4" fill="#3B2A24"/>
    <circle cx="74" cy="104" r="6" fill="#E8B4A8" opacity=".8"/><circle cx="126" cy="104" r="6" fill="#E8B4A8" opacity=".8"/>
    <path d="M85 135q15 12 30 0" stroke="#8FA98A" stroke-width="10" fill="none" stroke-linecap="round"/>
  </svg>`,
  barefoot: `
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <g transform="rotate(-12 70 110)">
      <ellipse cx="70" cy="110" rx="30" ry="62" fill="#8FA98A"/>
      <ellipse cx="70" cy="110" rx="20" ry="50" fill="#B7CBB2"/>
      <path d="M50 80q20-14 40 0" stroke="#F6EFE6" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M50 100q20-14 40 0" stroke="#F6EFE6" stroke-width="7" fill="none" stroke-linecap="round"/>
    </g>
    <g transform="rotate(12 135 110)">
      <ellipse cx="135" cy="110" rx="30" ry="62" fill="#8FA98A"/>
      <ellipse cx="135" cy="110" rx="20" ry="50" fill="#B7CBB2"/>
      <path d="M115 80q20-14 40 0" stroke="#F6EFE6" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M115 100q20-14 40 0" stroke="#F6EFE6" stroke-width="7" fill="none" stroke-linecap="round"/>
    </g>
  </svg>`,
  coffee: `
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <circle cx="100" cy="150" r="44" fill="#F2B544"/>
    <circle cx="100" cy="150" r="32" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="6 6"/>
    <path d="M65 60h70l-6 75H71z" fill="#FFFFFF" stroke="#E5D6C6" stroke-width="2"/>
    <path d="M67 80h66l-3 35H70z" fill="#C8664B"/>
    <g stroke="#F6DCCF" stroke-width="3"><path d="M72 88h56"/><path d="M71 98h58"/><path d="M71 108h58"/></g>
    <path d="M135 75c22 0 22 30 0 30" fill="none" stroke="#E5D6C6" stroke-width="7"/>
    <path d="M85 50q5-10 0-20M100 50q5-10 0-20M115 50q5-10 0-20" stroke="#C9A27E" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`,
  granny: `
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    ${[[30,30],[105,30],[30,105],[105,105]].map(([x,y],i)=>{
      const c=[["#C8664B","#F2B544","#8FA98A"],["#8FA98A","#E8B4A8","#C8664B"],["#F2B544","#8FA98A","#E8B4A8"],["#E8B4A8","#C8664B","#F2B544"]][i];
      return `<rect x="${x}" y="${y}" width="65" height="65" rx="6" fill="#F6EFE6"/>
      <rect x="${x+7}" y="${y+7}" width="51" height="51" rx="5" fill="${c[0]}"/>
      <rect x="${x+15}" y="${y+15}" width="35" height="35" rx="4" fill="${c[1]}"/>
      <circle cx="${x+32.5}" cy="${y+32.5}" r="9" fill="${c[2]}"/>`;}).join("")}
  </svg>`,
  bundle: `
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <rect x="40" y="55" width="95" height="120" rx="8" fill="#E8B4A8" transform="rotate(-10 87 115)"/>
    <rect x="60" y="45" width="95" height="120" rx="8" fill="#8FA98A" transform="rotate(6 107 105)"/>
    <rect x="52" y="40" width="95" height="120" rx="8" fill="#FFFFFF" stroke="#E5D6C6" stroke-width="2"/>
    <circle cx="100" cy="88" r="26" fill="#C8664B"/>
    <path d="M78 80q22 14 44 0M76 94q24 12 48 0M90 64q10 24 0 48M110 64q-10 24 0 48" stroke="#F6DCCF" stroke-width="2.5" fill="none"/>
    <rect x="70" y="125" width="60" height="6" rx="3" fill="#E5D6C6"/><rect x="78" y="137" width="44" height="6" rx="3" fill="#E5D6C6"/>
  </svg>`,
};

const PRODUCTS = [
  {
    id: "mesh-tas",
    title: "Kleurrijke Mesh Markttas",
    category: "Tassen",
    price: 5.5,
    level: "Beginner",
    time: "± 6 uur",
    art: "meshBag",
    bg: "#FBE9E1",
    badge: "Favoriet",
    image: "",
    video: "https://www.youtube.com/shorts/_M5MWGUFL0w",
    checkoutUrl: "",
    desc: "Een luchtige nettas voor de markt, het strand of gewoon als statement. Rekt mee, en je haakt hem in één middag met alleen lossen en stokjes.",
    includes: ["PDF van 10 pagina's met foto's bij elke stap", "Telpatroon voor het netwerk", "Twee varianten hengsel: kort & schouder", "Tips voor kleurwissel zonder knopen"],
    materials: ["± 200 g katoengaren (dikte 4–5 mm)", "Haaknaald 4,5 mm", "Schaar & stopnaald", "Steekmarkeerders"],
  },
  {
    id: "bolero",
    title: "Zachte Bolero / Shrug",
    category: "Kleding",
    price: 6.95,
    level: "Gemiddeld",
    time: "± 10 uur",
    art: "bolero",
    bg: "#F7E4E0",
    badge: "Populair op Instagram",
    image: "",
    video: "https://www.youtube.com/@zibaqrochet/shorts",
    checkoutUrl: "",
    desc: "Een cropped bolero die je over een jurk of top draagt. Gehaakt uit één rechthoek. Geen ingewikkelde mouwen, wel een prachtige drapering.",
    includes: ["PDF met maten XS t/m XXL", "Maattabel & tips om aan te passen", "Uitleg van de schelpsteek-rand", "Foto's bij elke stap"],
    materials: ["300–450 g zacht garen (bijv. katoen-acryl)", "Haaknaald 5 mm", "Stopnaald", "Meetlint"],
  },
  {
    id: "amigurumi-beer",
    title: "Amigurumi Knuffelbeer",
    category: "Amigurumi",
    price: 4.95,
    level: "Beginner",
    time: "± 5 uur",
    art: "amigurumi",
    bg: "#F4EADF",
    badge: "",
    image: "",
    video: "https://www.youtube.com/shorts/G3_cnIoasGY",
    checkoutUrl: "",
    desc: "Een knuffelbeer van ± 20 cm met een sjaaltje. Gehaakt in spiralen met vasten, dus ideaal als eerste amigurumi.",
    includes: ["PDF met ronde-voor-ronde telling", "Uitleg magische ring met foto's", "Tips voor veilige ogen (baby-proof)", "Bonus: sjaaltje & strikje"],
    materials: ["± 100 g katoengaren in 3 kleuren", "Haaknaald 3 mm", "Vulling (± 50 g)", "Veiligheidsoogjes 8 mm of borduurgaren"],
  },
  {
    id: "barefoot-sandalen",
    title: "Barefoot Sandalen",
    category: "Kleding",
    price: 5.95,
    level: "Gemiddeld",
    time: "± 4 uur",
    art: "barefoot",
    bg: "#E8EFE5",
    badge: "Nieuw",
    image: "",
    video: "https://www.youtube.com/shorts/iLHVwZgLEaY",
    checkoutUrl: "",
    desc: "Luchtige barefoot sandalen voor op het strand, bij yoga of voor een zomerbruiloft. Eén patroon voor alle schoenmaten.",
    includes: ["PDF voor maat 35 t/m 44", "Twee varianten: met en zonder teenlus", "Foto's bij elke stap", "Tips voor stevige randen"],
    materials: ["± 50 g katoengaren", "Haaknaald 3,5 mm", "Optioneel: kraaltjes", "Stopnaald"],
  },
  {
    id: "koffie-set",
    title: "Koffie Mok-sleeve & Onderzetters",
    category: "Wonen",
    price: 3.5,
    level: "Beginner",
    time: "± 2 uur",
    art: "coffee",
    bg: "#FBF0D9",
    badge: "",
    image: "",
    video: "https://www.youtube.com/@zibaqrochet/shorts",
    checkoutUrl: "",
    desc: "Maak je koffiemoment gezelliger: een sleeve voor je to-go beker plus vier ronde onderzetters. Ook leuk om cadeau te geven!",
    includes: ["PDF voor sleeve + onderzetter", "Varianten voor 3 bekermaten", "Kleurcombinatie-ideeën", "Foto's bij elke stap"],
    materials: ["Restjes katoengaren", "Haaknaald 3,5 mm", "Stopnaald"],
  },
  {
    id: "granny-tas",
    title: "Granny Square Kleurentas",
    category: "Tassen",
    price: 4.5,
    level: "Beginner",
    time: "± 8 uur",
    art: "granny",
    bg: "#F6EFE6",
    badge: "",
    image: "",
    video: "https://www.youtube.com/shorts/ei9cU-bfq-k",
    checkoutUrl: "",
    desc: "Gebruik je restjes en maak een vrolijke tas van granny squares. Je leert het klassieke granny square én hoe je de vierkanten netjes aan elkaar haakt.",
    includes: ["PDF met telpatroon en kleurenschema", "Twee manieren om vierkanten te verbinden", "Uitleg voering (optioneel)", "Foto's bij elke stap"],
    materials: ["Restjes katoengaren in 4–6 kleuren", "Haaknaald 4 mm", "Optioneel: stof voor voering"],
  },
  {
    id: "bundel",
    title: "Alle Patronen: Voordeelbundel",
    category: "Bundels",
    price: 22.5,
    oldPrice: 31.35,
    level: "Alle niveaus",
    time: "6 patronen",
    art: "bundle",
    bg: "#FBE9E1",
    badge: "Bespaar 28%",
    image: "",
    video: "https://www.youtube.com/@zibaqrochet",
    checkoutUrl: "",
    desc: "Alle zes de patronen in één download. Een heel seizoen haakplezier, en nieuwe patronen in de bundel krijg je gratis.",
    includes: ["Alle 6 patronen als PDF", "Gratis toekomstige updates", "Overzicht haaktermen NL/UK/US"],
    materials: ["Zie per patroon"],
  },
];
