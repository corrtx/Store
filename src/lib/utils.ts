import { Product } from "@/lib/types";

export const formatPrice = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);

export const createImageDataUri = (product: Product, variant = 0) => {
  const [light, mid, dark] = product.palette;
  const shift = variant * 8;
  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1500" viewBox="0 0 1200 1500">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${light}" />
        <stop offset="54%" stop-color="${mid}" />
        <stop offset="100%" stop-color="${dark}" />
      </linearGradient>
    </defs>
    <rect width="1200" height="1500" fill="url(#g)" />
    <circle cx="${250 + shift}" cy="280" r="200" fill="rgba(255,255,255,0.35)" />
    <circle cx="980" cy="${1180 - shift}" r="220" fill="rgba(0,0,0,0.2)" />
    <rect x="188" y="120" width="824" height="1260" rx="420" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.38)" />
    <rect x="430" y="220" width="340" height="520" rx="170" fill="${dark}" opacity="0.88" />
    <rect x="340" y="410" width="520" height="760" rx="130" fill="${dark}" opacity="0.92" />
    <rect x="310" y="460" width="90" height="580" rx="45" fill="${dark}" opacity="0.95" />
    <rect x="800" y="460" width="90" height="580" rx="45" fill="${dark}" opacity="0.95" />
    <rect x="430" y="1080" width="110" height="220" rx="40" fill="${dark}" opacity="0.95" />
    <rect x="660" y="1080" width="110" height="220" rx="40" fill="${dark}" opacity="0.95" />
    <text x="72" y="1270" fill="${dark}" fill-opacity="0.84" font-family="Manrope, Arial, sans-serif" font-size="52">${product.brand.toUpperCase()}</text>
    <text x="72" y="1336" fill="${dark}" fill-opacity="0.74" font-family="Manrope, Arial, sans-serif" font-size="34">ARCHIVE OBJECT ${product.year}</text>
    <text x="72" y="1400" fill="${dark}" fill-opacity="0.6" font-family="Manrope, Arial, sans-serif" font-size="25">${product.collection.toUpperCase()}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

export const getProductImage = (product: Product, variant = 0) => {
  if (product.gallery?.[variant]) {
    return product.gallery[variant];
  }

  if (variant === 0 && product.image) {
    return product.image;
  }

  if (product.image) {
    return product.image;
  }

  return createImageDataUri(product, variant);
};
