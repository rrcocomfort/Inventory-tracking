// Photos for each item, keyed by item id. Put image files in the "images" folder.
// Example: 7: ["images/saatva-classic-14-5-queen.jpg", "images/another-angle.jpg"],
const IMAGES = {
  7: ["images/saatva-classic-14-5-queen.jpg"], // Saatva Classic Luxury Firm 14.5" - Queen
  23: ["images/saatva-classic-plush-14-5-king.jpg"], // Saatva Classic Plush Soft 14.5" - King
  25: ["images/saatva-latex-hybrid-king.jpg"], // Saatva Latex Hybrid - King
  18: ["images/aurora-luxe-cooling-olympic-queen.jpg"], // Aurora Luxe Cooling - Olympic Queen
  22: ["images/helix-midnight-king.jpg"], // Helix Midnight - King
  26: ["images/nectar-luxe-memory-foam-twin-xl.jpg"], // Nectar Luxe Memory Foam - Twin XL
  27: ["images/nectar-luxe-memory-foam-twin-xl.jpg"], // Nectar Luxe Memory Foam - Twin XL
  20: ["images/dreamcloud-luxe-hybrid-twin-xl.jpg"], // DreamCloud Luxe Hybrid - Twin XL
  21: ["images/dreamcloud-luxe-hybrid-twin-xl.jpg"], // DreamCloud Luxe Hybrid - Twin XL
  5: ["images/nectar-classic-memory-foam-cal-king.jpg"], // Nectar Classic Memory Foam - Cal King
  4: ["images/dreamcloud-premier-hybrid-king.jpg"], // The DreamCloud Premier - King
  1: ["images/helix-dawn-cal-king.jpg"], // Helix Dawn - Cal King
  14: ["images/boring-all-foam-queen.jpg"], // Boring All-Foam Mattress - Queen
  6: ["images/saatva-classic-queen-full.jpg"], // Saatva Classic Luxury Firm 11.5" - Queen
  8: ["images/saatva-classic-queen-full.jpg"], // Saatva Classic Luxury Firm 11.5" - Full
  10: ["images/saatva-classic-queen-full.jpg"], // Saatva Classic Luxury Firm 11.5" - Queen
  13: ["images/saatva-classic-queen-full.jpg"], // Saatva Classic Plush Soft 11.5" - Queen
  15: ["images/saatva-classic-queen-full.jpg"], // Saatva Classic Plush Soft 11.5" - Queen
  16: ["images/awara-premier-natural-hybrid-queen.jpg"], // Premier Natural Hybrid (Awara) - Queen
  11: ["images/nectar-luxe-hybrid.jpg"], // Nectar Luxe Hybrid - Queen
  19: ["images/nectar-luxe-hybrid.jpg"], // Nectar Luxe Hybrid - King
  17: ["images/sunset-sofa-bed-1.jpg", "images/sunset-sofa-bed-2.jpg"], // Sunset Sofa Bed Queen - Cream (closed, opened)
  2: ["images/moviesac-1.jpg", "images/moviesac-2.jpg", "images/moviesac-3.jpg"], // MovieSac Cover (sold as a set with the insert)
  3: ["images/moviesac-1.jpg", "images/moviesac-2.jpg", "images/moviesac-3.jpg"], // MovieSac Insert BM1872
  9: ["images/siena-8-essential-queen.jpg", "images/siena-8-essential-queen-2.jpg"], // Siena 8" Essential Memory Foam - Queen
  28: ["images/ghostbed-signature-hybrid-full-1.jpeg", "images/ghostbed-signature-hybrid-full-2.jpeg", "images/ghostbed-signature-hybrid-full-3.jpeg", "images/ghostbed-signature-hybrid-full-layers.jpeg"], // GhostBed Signature Hybrid - Full
  29: ["images/nectar-premier-queen-1.jpeg", "images/nectar-premier-queen-2.jpeg", "images/nectar-premier-queen-3.jpeg"], // Nectar Premier Memory Foam - Queen
  30: ["images/purple-rejuvenate-queen-1.jpeg", "images/purple-rejuvenate-queen-2.jpeg"], // Purple Rejuvenate - Queen
};
function getImages(id){return Array.isArray(IMAGES[id])?IMAGES[id]:[];}
