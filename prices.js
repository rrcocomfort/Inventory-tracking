// Prices for each item, keyed by item id. Fill in a number (e.g. 450) or text (e.g. "$450 OBO").
// Leave as null to show "Contact for price".
const PRICES = {
  1: 375, // Helix Dawn - Cal King
  2: "$375 for cover + insert set", // MovieSac Cover: Vintage Blue Rained Chenille CM7984
  3: "$375 for cover + insert set", // MovieSac Insert BM1872
  4: 480, // The DreamCloud Premier - King
  5: 300, // Nectar Classic Memory Foam - Cal King
  6: 460, // Saatva Classic Mattress, Luxury Firm, 11.5" - Queen
  7: 460, // Saatva Classic Mattress, Luxury Firm, 14.5" - Queen
  8: 400, // Saatva Classic Mattress, Luxury Firm, 11.5" - Full
  9: 125, // Siena 8" Essential Memory Foam Mattress - Queen
  10: 460, // Saatva Classic Mattress, Luxury Firm, 11.5" - Queen
  11: 500, // Nectar Luxe Hybrid - Queen
  13: 460, // Saatva Classic Mattress, Plush Soft, 11.5" - Queen
  14: 300, // Boring All-Foam Mattress, Queen
  15: 460, // Saatva Classic Mattress, Plush Soft, 11.5" - Queen
  16: 350, // Premier Natural Hybrid Mattress - Queen
  17: 750, // Sunset Sofa Bed Queen-Cream
  18: 360, // Aurora Luxe Cooling - Olympic Queen
  19: 575, // Nectar Luxe Hybrid - King
  20: 325, // DreamCloud Luxe Hybrid Mattress - Twin XL
  21: 325, // DreamCloud Luxe Hybrid Mattress - Twin XL
  22: 500, // Helix Midnight - King
  23: 575, // Saatva Classic Mattress, Plush Soft, 14.5" - King
  24: 475, // Evolution 15" - Queen
  25: 900, // Saatva Latex Hybrid Mattress - King
  26: 300, // Nectar Luxe Memory Foam - Twin XL
  27: 300, // Nectar Luxe Memory Foam - Twin XL
  28: 325, // GhostBed Signature Hybrid Mattress - Full
  29: 350, // Nectar Premier Memory Foam - Queen
  30: 2000, // Purple Rejuvenate - Queen
};
function formatPrice(id){const p=PRICES[id];if(p===null||p===undefined||p==="")return null;return typeof p==="number"?"$"+p.toLocaleString("en-US"):String(p);}
