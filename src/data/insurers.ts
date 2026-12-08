import aetna from "../assets/ins-aetna.webp";
import anthem from "../assets/ins-anthem.webp";
import bcbs from "../assets/ins-bcbs.webp";
import beacon from "../assets/ins-beacon.webp";
import cigna from "../assets/ins-cigna.webp";
import horizon from "../assets/ins-horizon.webp";
import tufts from "../assets/ins-tufts.webp";

/**
 * Insurer logos, in the order and with the alt text used on changeswellness.com.
 * `height` is tuned per logo so marks with different proportions read as equal weight.
 */
export const insurers = [
  { alt: "Beacon Health Options logo", src: beacon, height: 50 },
  { alt: "Anthem logo", src: anthem, height: 26 },
  { alt: "Blue Cross Blue Shield logo", src: bcbs, height: 26 },
  { alt: "Cigna logo", src: cigna, height: 38 },
  { alt: "Tufts Health Plan logo", src: tufts, height: 38 },
  { alt: "Horizon Blue Cross Blue Shield logo", src: horizon, height: 28 },
  { alt: "Aetna logo", src: aetna, height: 24 },
];
