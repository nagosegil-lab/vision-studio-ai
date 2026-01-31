import { BackgroundStyle } from '@/types';

export interface DemoImage {
  id: string;
  beforeUrl: string;
  afterUrl: string;
  style: BackgroundStyle;
  category: string;
  brand: string;
  title: string;
  prompt?: string;
}

const toBase64 = (input: string) => {
  // Works in both browser and Node (build time)
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
  if (typeof window !== 'undefined' && typeof window.btoa === 'function') {
    return window.btoa(input);
  }
  return Buffer.from(input, 'utf-8').toString('base64');
};

// Generate SVG placeholders for before/after pairs
// These ensure visual consistency - same product, different backgrounds
export const generateBeforeAfterPair = (
  productType: 'perfume' | 'watch' | 'drink' | 'shoes' | 'jewelry' | 'headphones' | 'skincare' | 'handbag' | 'makeup' | 'smartwatch' | 'coffee' | 'ring',
  style: BackgroundStyle
) => {
  const before = generateBeforeImage(productType);
  const after = generateAfterImage(productType, style);
  return { before, after };
};

const generateBeforeImage = (productType: string) => {
  // Dark, unprofessional setting - represents "before"
  return 'data:image/svg+xml;base64,' + toBase64(`
    <svg width="800" height="1200" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600">
      <defs>
        <linearGradient id="darkBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#2a2a2a;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#1a1a1a;stop-opacity:1" />
        </linearGradient>
        <filter id="noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.3 0"/>
        </filter>
      </defs>
      <rect width="100%" height="100%" fill="url(#darkBg)"/>
      <rect width="100%" height="100%" fill="url(#darkBg)" filter="url(#noise)" opacity="0.3"/>
      ${getProductSVG(productType, 'before')}
      <!-- Messy table surface -->
      <rect x="50" y="450" width="300" height="150" fill="#3a3a3a" opacity="0.4" rx="5"/>
      <!-- Poor lighting -->
      <ellipse cx="150" cy="200" rx="120" ry="100" fill="#000" opacity="0.4"/>
    </svg>
  `);
};

const generateAfterImage = (productType: string, style: BackgroundStyle) => {
  if (style === 'luxury') {
    return 'data:image/svg+xml;base64,' + toBase64(`
      <svg width="800" height="1200" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600">
        <defs>
          <linearGradient id="marbleBg${productType}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#f5f5f5;stop-opacity:1" />
            <stop offset="50%" style="stop-color:#e8e8e8;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#f0f0f0;stop-opacity:1" />
          </linearGradient>
          <linearGradient id="marbleVein${productType}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#ffffff;stop-opacity:0.3" />
            <stop offset="100%" style="stop-color:#e0e0e0;stop-opacity:0.2" />
          </linearGradient>
          <filter id="glow${productType}">
            <feGaussianBlur stdDeviation="8" result="coloredBlur"/>
            <feMerge>
              <feMergeNode/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <rect width="100%" height="100%" fill="url(#marbleBg${productType})"/>
        <path d="M0,0 Q200,100 400,50 T800,0 L800,600 Q600,500 400,550 T0,600 Z" fill="url(#marbleVein${productType})"/>
        ${getProductSVG(productType, 'after')}
        <!-- Professional lighting -->
        <ellipse cx="200" cy="150" rx="250" ry="180" fill="#ffffff" opacity="0.3"/>
        <ellipse cx="200" cy="450" rx="200" ry="150" fill="#ffffff" opacity="0.2"/>
        <!-- Reflection on marble -->
        <ellipse cx="200" cy="480" rx="120" ry="40" fill="#ffffff" opacity="0.4"/>
      </svg>
    `);
  }
  
  if (style === 'nature') {
    return 'data:image/svg+xml;base64,' + toBase64(`
      <svg width="800" height="1200" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600">
        <defs>
          <linearGradient id="natureBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#d4e4c5;stop-opacity:1" />
            <stop offset="50%" style="stop-color:#b8d4a0;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#c8e0b0;stop-opacity:1" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#natureBg)"/>
        ${getProductSVG(productType, 'after')}
        <!-- Botanical elements -->
        <circle cx="100" cy="150" r="50" fill="#a8c880" opacity="0.3"/>
        <circle cx="300" cy="450" r="60" fill="#98b870" opacity="0.2"/>
        <ellipse cx="200" cy="200" rx="180" ry="120" fill="#ffffff" opacity="0.2"/>
      </svg>
    `);
  }
  
  // minimalist
  return 'data:image/svg+xml;base64,' + toBase64(`
    <svg width="800" height="1200" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600">
      <rect width="100%" height="100%" fill="#ffffff"/>
      ${getProductSVG(productType, 'after')}
      <!-- Clean lines -->
      <rect x="0" y="0" width="100%" height="2" fill="#e0e0e0"/>
      <rect x="0" y="598" width="100%" height="2" fill="#e0e0e0"/>
      <!-- Soft shadow -->
      <ellipse cx="200" cy="400" rx="80" ry="20" fill="#000" opacity="0.05"/>
    </svg>
  `);
};

const getProductSVG = (productType: string, version: 'before' | 'after') => {
  const baseY = 250;
  const opacity = version === 'before' ? 0.7 : 0.95;
  
  switch (productType) {
    case 'perfume':
      if (version === 'before') {
        return `
          <g opacity="${opacity}">
            <!-- Bottle body -->
            <rect x="150" y="${baseY - 20}" width="100" height="220" rx="12" fill="#2a2a2a"/>
            <rect x="160" y="${baseY - 10}" width="80" height="200" rx="10" fill="#1a1a1a"/>
            <!-- Cap -->
            <ellipse cx="200" cy="${baseY - 20}" rx="45" ry="18" fill="#2a2a2a"/>
            <!-- Label area -->
            <rect x="170" y="${baseY + 50}" width="60" height="80" fill="#3a3a3a" opacity="0.5"/>
          </g>
        `;
      }
      return `
        <g opacity="${opacity}">
          <defs>
            <linearGradient id="perfumeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style="stop-color:#ffffff;stop-opacity:1" />
              <stop offset="50%" style="stop-color:#f8f8f8;stop-opacity:1" />
              <stop offset="100%" style="stop-color:#e8e8e8;stop-opacity:1" />
            </linearGradient>
            <linearGradient id="perfumeCapGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style="stop-color:#fbbf24;stop-opacity:1" />
              <stop offset="100%" style="stop-color:#d97706;stop-opacity:1" />
            </linearGradient>
            <filter id="perfumeShadow">
              <feGaussianBlur in="SourceAlpha" stdDeviation="8"/>
              <feOffset dx="0" dy="8" result="offsetblur"/>
              <feComponentTransfer>
                <feFuncA type="linear" slope="0.3"/>
              </feComponentTransfer>
              <feMerge>
                <feMergeNode/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          <g filter="url(#perfumeShadow)">
            <!-- Bottle body with gradient -->
            <rect x="150" y="${baseY - 20}" width="100" height="220" rx="12" fill="url(#perfumeGrad)"/>
            <rect x="160" y="${baseY - 10}" width="80" height="200" rx="10" fill="#ffffff"/>
            <!-- Glass reflection -->
            <rect x="165" y="${baseY + 20}" width="20" height="150" rx="3" fill="#ffffff" opacity="0.4"/>
            <!-- Liquid inside -->
            <rect x="170" y="${baseY + 100}" width="60" height="90" rx="5" fill="#fbbf24" opacity="0.3"/>
            <!-- Elegant label -->
            <rect x="170" y="${baseY + 50}" width="60" height="80" rx="5" fill="#fbbf24" opacity="0.2"/>
            <rect x="175" y="${baseY + 55}" width="50" height="2" fill="#d97706"/>
            <rect x="175" y="${baseY + 120}" width="50" height="2" fill="#d97706"/>
            <!-- Luxury cap -->
            <ellipse cx="200" cy="${baseY - 20}" rx="45" ry="18" fill="url(#perfumeCapGrad)"/>
            <ellipse cx="200" cy="${baseY - 25}" rx="40" ry="15" fill="#fbbf24" opacity="0.8"/>
            <!-- Cap highlight -->
            <ellipse cx="190" cy="${baseY - 28}" rx="15" ry="8" fill="#ffffff" opacity="0.6"/>
          </g>
        </g>
      `;
    case 'watch':
      if (version === 'before') {
        return `
          <g opacity="${opacity}">
            <circle cx="200" cy="${baseY + 50}" r="60" fill="#2a2a2a"/>
            <circle cx="200" cy="${baseY + 50}" r="50" fill="#1a1a1a"/>
            <circle cx="200" cy="${baseY + 50}" r="3" fill="#4a4a4a"/>
            <line x1="200" y1="${baseY + 50}" x2="200" y2="${baseY + 30}" stroke="#4a4a4a" stroke-width="2"/>
            <line x1="200" y1="${baseY + 50}" x2="220" y2="${baseY + 50}" stroke="#4a4a4a" stroke-width="2"/>
          </g>
        `;
      }
      return `
        <g opacity="${opacity}">
          <defs>
            <linearGradient id="watchGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#ffffff;stop-opacity:1" />
              <stop offset="50%" style="stop-color:#f8f8f8;stop-opacity:1" />
              <stop offset="100%" style="stop-color:#e8e8e8;stop-opacity:1" />
            </linearGradient>
            <radialGradient id="watchFaceGrad" cx="50%" cy="50%">
              <stop offset="0%" style="stop-color:#ffffff;stop-opacity:1" />
              <stop offset="100%" style="stop-color:#f0f0f0;stop-opacity:1" />
            </radialGradient>
          </defs>
          <g filter="url(#glow)">
            <!-- Watch case -->
            <circle cx="200" cy="${baseY + 50}" r="60" fill="url(#watchGrad)" stroke="#d97706" stroke-width="3"/>
            <circle cx="200" cy="${baseY + 50}" r="50" fill="url(#watchFaceGrad)"/>
            <!-- Hour markers -->
            ${[12, 3, 6, 9].map((h) => {
              const angle = (h * 30 - 90) * Math.PI / 180;
              const x1 = 200 + Math.cos(angle) * 40;
              const y1 = baseY + 50 + Math.sin(angle) * 40;
              const x2 = 200 + Math.cos(angle) * 45;
              const y2 = baseY + 50 + Math.sin(angle) * 45;
              return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#d97706" stroke-width="2"/>`;
            }).join('')}
            <!-- Center dot -->
            <circle cx="200" cy="${baseY + 50}" r="4" fill="#d97706"/>
            <!-- Hour hand -->
            <line x1="200" y1="${baseY + 50}" x2="200" y2="${baseY + 30}" stroke="#d97706" stroke-width="3" stroke-linecap="round"/>
            <!-- Minute hand -->
            <line x1="200" y1="${baseY + 50}" x2="220" y2="${baseY + 50}" stroke="#d97706" stroke-width="2" stroke-linecap="round"/>
            <!-- Reflection -->
            <ellipse cx="190" cy="${baseY + 40}" rx="20" ry="15" fill="#ffffff" opacity="0.5"/>
          </g>
        </g>
      `;
    case 'drink':
      return `
        <g opacity="${opacity}">
          <rect x="170" y="${baseY - 30}" width="60" height="180" rx="8" fill="${version === 'before' ? '#2a2a2a' : '#ffffff'}" filter="${version === 'after' ? 'url(#glow)' : ''}"/>
          <rect x="175" y="${baseY - 25}" width="50" height="170" rx="6" fill="${version === 'before' ? '#1a1a1a' : '#f0f0f0'}"/>
          <ellipse cx="200" cy="${baseY - 30}" rx="30" ry="12" fill="${version === 'before' ? '#2a2a2a' : '#ffffff'}"/>
        </g>
      `;
    case 'shoes':
      if (version === 'before') {
        return `
          <g opacity="${opacity}">
            <ellipse cx="180" cy="${baseY + 80}" rx="80" ry="40" fill="#2a2a2a"/>
            <ellipse cx="220" cy="${baseY + 60}" rx="70" ry="35" fill="#1a1a1a"/>
          </g>
        `;
      }
      return `
        <g opacity="${opacity}">
          <defs>
            <linearGradient id="shoeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#ffffff;stop-opacity:1" />
              <stop offset="50%" style="stop-color:#f0f0f0;stop-opacity:1" />
              <stop offset="100%" style="stop-color:#e8e8e8;stop-opacity:1" />
            </linearGradient>
          </defs>
          <g filter="url(#glow)">
            <!-- Shoe 1 -->
            <ellipse cx="180" cy="${baseY + 80}" rx="80" ry="40" fill="url(#shoeGrad)"/>
            <ellipse cx="180" cy="${baseY + 75}" rx="75" ry="35" fill="#ffffff"/>
            <!-- Shoe laces -->
            <rect x="150" y="${baseY + 60}" width="60" height="30" rx="5" fill="#fbbf24" opacity="0.3"/>
            <rect x="155" y="${baseY + 65}" width="50" height="2" fill="#d97706" opacity="0.6"/>
            <rect x="155" y="${baseY + 75}" width="50" height="2" fill="#d97706" opacity="0.6"/>
            <!-- Shoe 2 -->
            <ellipse cx="220" cy="${baseY + 60}" rx="70" ry="35" fill="url(#shoeGrad)"/>
            <ellipse cx="220" cy="${baseY + 55}" rx="65" ry="30" fill="#ffffff"/>
            <!-- Reflection -->
            <ellipse cx="200" cy="${baseY + 70}" rx="60" ry="20" fill="#ffffff" opacity="0.3"/>
          </g>
        </g>
      `;
    case 'jewelry':
      if (version === 'before') {
        return `
          <g opacity="${opacity}">
            <circle cx="200" cy="${baseY + 20}" r="50" fill="#2a2a2a"/>
            <circle cx="200" cy="${baseY + 20}" r="40" fill="#1a1a1a" opacity="0.8"/>
            <circle cx="200" cy="${baseY + 20}" r="5" fill="#4a4a4a"/>
          </g>
        `;
      }
      return `
        <g opacity="${opacity}">
          <defs>
            <radialGradient id="jewelryGrad" cx="50%" cy="50%">
              <stop offset="0%" style="stop-color:#fbbf24;stop-opacity:1" />
              <stop offset="50%" style="stop-color:#d97706;stop-opacity:1" />
              <stop offset="100%" style="stop-color:#b45309;stop-opacity:1" />
            </radialGradient>
            <radialGradient id="diamondGrad" cx="50%" cy="50%">
              <stop offset="0%" style="stop-color:#ffffff;stop-opacity:1" />
              <stop offset="100%" style="stop-color:#f0f0f0;stop-opacity:0.8" />
            </radialGradient>
          </defs>
          <g filter="url(#glow)">
            <!-- Outer ring -->
            <circle cx="200" cy="${baseY + 20}" r="50" fill="url(#jewelryGrad)"/>
            <circle cx="200" cy="${baseY + 20}" r="45" fill="#fbbf24" opacity="0.9"/>
            <!-- Inner ring -->
            <circle cx="200" cy="${baseY + 20}" r="40" fill="url(#jewelryGrad)"/>
            <!-- Diamond center -->
            <circle cx="200" cy="${baseY + 20}" r="8" fill="url(#diamondGrad)"/>
            <!-- Sparkle effects -->
            <circle cx="185" cy="${baseY + 10}" r="2" fill="#ffffff" opacity="0.8"/>
            <circle cx="215" cy="${baseY + 10}" r="2" fill="#ffffff" opacity="0.8"/>
            <circle cx="185" cy="${baseY + 30}" r="2" fill="#ffffff" opacity="0.8"/>
            <circle cx="215" cy="${baseY + 30}" r="2" fill="#ffffff" opacity="0.8"/>
            <!-- Highlight -->
            <ellipse cx="195" cy="${baseY + 15}" rx="6" ry="4" fill="#ffffff" opacity="0.6"/>
          </g>
        </g>
      `;
    case 'headphones':
      if (version === 'before') {
        return `
          <g opacity="${opacity}">
            <ellipse cx="150" cy="${baseY + 30}" rx="50" ry="60" fill="#2a2a2a"/>
            <ellipse cx="250" cy="${baseY + 30}" rx="50" ry="60" fill="#2a2a2a"/>
            <rect x="150" y="${baseY + 30}" width="100" height="20" rx="10" fill="#1a1a1a"/>
          </g>
        `;
      }
      return `
        <g opacity="${opacity}">
          <defs>
            <linearGradient id="headphoneGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#ffffff;stop-opacity:1" />
              <stop offset="100%" style="stop-color:#f0f0f0;stop-opacity:1" />
            </linearGradient>
          </defs>
          <g filter="url(#glow)">
            <!-- Left earcup -->
            <ellipse cx="150" cy="${baseY + 30}" rx="50" ry="60" fill="url(#headphoneGrad)"/>
            <ellipse cx="150" cy="${baseY + 30}" rx="40" ry="50" fill="#ffffff"/>
            <circle cx="150" cy="${baseY + 30}" r="25" fill="#1a1a1a" opacity="0.3"/>
            <!-- Right earcup -->
            <ellipse cx="250" cy="${baseY + 30}" rx="50" ry="60" fill="url(#headphoneGrad)"/>
            <ellipse cx="250" cy="${baseY + 30}" rx="40" ry="50" fill="#ffffff"/>
            <circle cx="250" cy="${baseY + 30}" r="25" fill="#1a1a1a" opacity="0.3"/>
            <!-- Headband -->
            <rect x="150" y="${baseY + 30}" width="100" height="20" rx="10" fill="url(#headphoneGrad)"/>
            <rect x="160" y="${baseY + 35}" width="80" height="10" rx="5" fill="#ffffff"/>
            <!-- Brand logo -->
            <circle cx="200" cy="${baseY + 40}" r="4" fill="#fbbf24"/>
            <!-- Reflections -->
            <ellipse cx="145" cy="${baseY + 25}" rx="20" ry="15" fill="#ffffff" opacity="0.4"/>
            <ellipse cx="255" cy="${baseY + 25}" rx="20" ry="15" fill="#ffffff" opacity="0.4"/>
          </g>
        </g>
      `;
    case 'skincare':
      if (version === 'before') {
        return `
          <g opacity="${opacity}">
            <rect x="160" y="${baseY - 10}" width="80" height="200" rx="10" fill="#2a2a2a"/>
            <rect x="170" y="${baseY}" width="60" height="180" rx="8" fill="#1a1a1a"/>
            <ellipse cx="200" cy="${baseY - 10}" rx="40" ry="15" fill="#2a2a2a"/>
          </g>
        `;
      }
      return `
        <g opacity="${opacity}">
          <defs>
            <linearGradient id="skincareGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style="stop-color:#ffffff;stop-opacity:1" />
              <stop offset="100%" style="stop-color:#f0f0f0;stop-opacity:1" />
            </linearGradient>
          </defs>
          <g filter="url(#glow)">
            <!-- Bottle -->
            <rect x="160" y="${baseY - 10}" width="80" height="200" rx="10" fill="url(#skincareGrad)"/>
            <rect x="170" y="${baseY}" width="60" height="180" rx="8" fill="#ffffff"/>
            <!-- Pump dispenser -->
            <ellipse cx="200" cy="${baseY - 10}" rx="40" ry="15" fill="#ffffff"/>
            <rect x="190" y="${baseY - 25}" width="20" height="15" rx="10" fill="#fbbf24"/>
            <circle cx="200" cy="${baseY - 20}" r="8" fill="#d97706"/>
            <!-- Label -->
            <rect x="175" y="${baseY + 40}" width="50" height="100" rx="5" fill="#fbbf24" opacity="0.15"/>
            <rect x="180" y="${baseY + 50}" width="40" height="3" fill="#d97706" opacity="0.6"/>
            <rect x="180" y="${baseY + 60}" width="30" height="2" fill="#d97706" opacity="0.4"/>
            <!-- Reflection -->
            <rect x="165" y="${baseY + 20}" width="15" height="120" rx="3" fill="#ffffff" opacity="0.3"/>
          </g>
        </g>
      `;
    case 'handbag':
      if (version === 'before') {
        return `
          <g opacity="${opacity}">
            <rect x="140" y="${baseY + 20}" width="120" height="140" rx="15" fill="#2a2a2a"/>
            <rect x="150" y="${baseY + 30}" width="100" height="120" rx="10" fill="#1a1a1a"/>
            <ellipse cx="200" cy="${baseY + 20}" rx="60" ry="20" fill="#2a2a2a"/>
          </g>
        `;
      }
      return `
        <g opacity="${opacity}">
          <defs>
            <linearGradient id="handbagGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#ffffff;stop-opacity:1" />
              <stop offset="100%" style="stop-color:#f8f8f8;stop-opacity:1" />
            </linearGradient>
          </defs>
          <g filter="url(#glow)">
            <!-- Bag body -->
            <rect x="140" y="${baseY + 20}" width="120" height="140" rx="15" fill="url(#handbagGrad)"/>
            <rect x="150" y="${baseY + 30}" width="100" height="120" rx="10" fill="#ffffff"/>
            <!-- Handle -->
            <ellipse cx="200" cy="${baseY + 20}" rx="60" ry="20" fill="url(#handbagGrad)"/>
            <ellipse cx="200" cy="${baseY + 18}" rx="55" ry="18" fill="#fbbf24" opacity="0.2"/>
            <!-- Stitching details -->
            <rect x="155" y="${baseY + 35}" width="90" height="1" fill="#d97706" opacity="0.3"/>
            <rect x="155" y="${baseY + 140}" width="90" height="1" fill="#d97706" opacity="0.3"/>
            <!-- Brand logo area -->
            <rect x="175" y="${baseY + 70}" width="50" height="30" rx="3" fill="#fbbf24" opacity="0.1"/>
            <rect x="180" y="${baseY + 75}" width="40" height="2" fill="#d97706" opacity="0.5"/>
            <!-- Reflection -->
            <rect x="145" y="${baseY + 40}" width="20" height="100" rx="3" fill="#ffffff" opacity="0.2"/>
          </g>
        </g>
      `;
    case 'makeup':
      if (version === 'before') {
        return `
          <g opacity="${opacity}">
            <rect x="150" y="${baseY + 10}" width="100" height="80" rx="8" fill="#2a2a2a"/>
            <rect x="160" y="${baseY + 20}" width="80" height="60" rx="6" fill="#1a1a1a"/>
          </g>
        `;
      }
      return `
        <g opacity="${opacity}">
          <defs>
            <linearGradient id="makeupGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style="stop-color:#ffffff;stop-opacity:1" />
              <stop offset="100%" style="stop-color:#f8f8f8;stop-opacity:1" />
            </linearGradient>
          </defs>
          <g filter="url(#glow)">
            <!-- Palette case -->
            <rect x="150" y="${baseY + 10}" width="100" height="80" rx="8" fill="url(#makeupGrad)"/>
            <!-- Open lid -->
            <rect x="150" y="${baseY + 10}" width="100" height="15" rx="8" fill="#fbbf24" opacity="0.3"/>
            <!-- Mirror inside lid -->
            <rect x="160" y="${baseY + 12}" width="80" height="10" rx="4" fill="#e0e0e0" opacity="0.6"/>
            <!-- Color pans -->
            <rect x="160" y="${baseY + 20}" width="80" height="60" rx="6" fill="#ffffff"/>
            <!-- Individual color pans -->
            <circle cx="175" cy="${baseY + 35}" r="12" fill="#fbbf24" opacity="0.8"/>
            <circle cx="200" cy="${baseY + 35}" r="12" fill="#ec4899" opacity="0.8"/>
            <circle cx="225" cy="${baseY + 35}" r="12" fill="#8b5cf6" opacity="0.8"/>
            <circle cx="175" cy="${baseY + 55}" r="12" fill="#f59e0b" opacity="0.8"/>
            <circle cx="200" cy="${baseY + 55}" r="12" fill="#ef4444" opacity="0.8"/>
            <circle cx="225" cy="${baseY + 55}" r="12" fill="#6366f1" opacity="0.8"/>
            <!-- Shimmer effect -->
            <ellipse cx="175" cy="${baseY + 32}" rx="8" ry="5" fill="#ffffff" opacity="0.6"/>
            <ellipse cx="200" cy="${baseY + 32}" rx="8" ry="5" fill="#ffffff" opacity="0.6"/>
          </g>
        </g>
      `;
    case 'smartwatch':
      if (version === 'before') {
        return `
          <g opacity="${opacity}">
            <rect x="160" y="${baseY + 30}" width="80" height="100" rx="20" fill="#2a2a2a"/>
            <rect x="170" y="${baseY + 40}" width="60" height="80" rx="15" fill="#1a1a1a"/>
          </g>
        `;
      }
      return `
        <g opacity="${opacity}">
          <defs>
            <linearGradient id="watchGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#ffffff;stop-opacity:1" />
              <stop offset="100%" style="stop-color:#e8e8e8;stop-opacity:1" />
            </linearGradient>
          </defs>
          <g filter="url(#glow)">
            <!-- Watch case -->
            <rect x="160" y="${baseY + 30}" width="80" height="100" rx="20" fill="url(#watchGrad2)"/>
            <rect x="170" y="${baseY + 40}" width="60" height="80" rx="15" fill="#1a1a1a"/>
            <!-- Screen -->
            <rect x="175" y="${baseY + 50}" width="50" height="60" rx="10" fill="#0a0a0a"/>
            <!-- Screen content -->
            <rect x="180" y="${baseY + 60}" width="40" height="3" fill="#fbbf24" opacity="0.8"/>
            <circle cx="200" cy="${baseY + 80}" r="15" fill="#fbbf24" opacity="0.3"/>
            <rect x="185" y="${baseY + 95}" width="30" height="2" fill="#fbbf24" opacity="0.6"/>
            <!-- Side button -->
            <rect x="235" y="${baseY + 60}" width="3" height="20" rx="2" fill="#d97706"/>
            <!-- Reflection -->
            <rect x="165" y="${baseY + 35}" width="15" height="70" rx="5" fill="#ffffff" opacity="0.3"/>
          </g>
        </g>
      `;
    case 'coffee':
      if (version === 'before') {
        return `
          <g opacity="${opacity}">
            <ellipse cx="200" cy="${baseY + 40}" rx="60" ry="80" fill="#2a2a2a"/>
            <ellipse cx="200" cy="${baseY + 30}" rx="50" ry="70" fill="#1a1a1a"/>
          </g>
        `;
      }
      return `
        <g opacity="${opacity}">
          <defs>
            <linearGradient id="coffeeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style="stop-color:#8b4513;stop-opacity:1" />
              <stop offset="50%" style="stop-color:#654321;stop-opacity:1" />
              <stop offset="100%" style="stop-color:#4a2c1a;stop-opacity:1" />
            </linearGradient>
            <radialGradient id="coffeeFoam" cx="50%" cy="30%">
              <stop offset="0%" style="stop-color:#ffffff;stop-opacity:0.9" />
              <stop offset="100%" style="stop-color:#f0f0f0;stop-opacity:0.7" />
            </radialGradient>
          </defs>
          <g filter="url(#glow)">
            <!-- Cup -->
            <ellipse cx="200" cy="${baseY + 40}" rx="60" ry="80" fill="#ffffff"/>
            <ellipse cx="200" cy="${baseY + 30}" rx="50" ry="70" fill="url(#coffeeGrad)"/>
            <!-- Coffee foam -->
            <ellipse cx="200" cy="${baseY + 25}" rx="45" ry="15" fill="url(#coffeeFoam)"/>
            <!-- Foam bubbles -->
            <circle cx="185" cy="${baseY + 20}" r="3" fill="#ffffff" opacity="0.8"/>
            <circle cx="215" cy="${baseY + 22}" r="2" fill="#ffffff" opacity="0.8"/>
            <circle cx="200" cy="${baseY + 18}" r="2" fill="#ffffff" opacity="0.8"/>
            <!-- Handle -->
            <ellipse cx="250" cy="${baseY + 50}" rx="15" ry="25" fill="none" stroke="#d97706" stroke-width="4"/>
            <!-- Reflection -->
            <ellipse cx="195" cy="${baseY + 35}" rx="20" ry="30" fill="#ffffff" opacity="0.2"/>
          </g>
        </g>
      `;
    case 'ring':
      if (version === 'before') {
        return `
          <g opacity="${opacity}">
            <circle cx="200" cy="${baseY + 50}" r="40" fill="#2a2a2a"/>
            <circle cx="200" cy="${baseY + 50}" r="30" fill="#1a1a1a" opacity="0.9"/>
            <circle cx="200" cy="${baseY + 50}" r="8" fill="#4a4a4a"/>
          </g>
        `;
      }
      return `
        <g opacity="${opacity}">
          <defs>
            <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#fbbf24;stop-opacity:1" />
              <stop offset="50%" style="stop-color:#d97706;stop-opacity:1" />
              <stop offset="100%" style="stop-color:#b45309;stop-opacity:1" />
            </linearGradient>
            <radialGradient id="diamondGrad2" cx="50%" cy="50%">
              <stop offset="0%" style="stop-color:#ffffff;stop-opacity:1" />
              <stop offset="100%" style="stop-color:#f0f0f0;stop-opacity:0.9" />
            </radialGradient>
          </defs>
          <g filter="url(#glow)">
            <!-- Ring band -->
            <circle cx="200" cy="${baseY + 50}" r="40" fill="url(#ringGrad)"/>
            <circle cx="200" cy="${baseY + 50}" r="35" fill="#fbbf24" opacity="0.9"/>
            <!-- Inner band -->
            <circle cx="200" cy="${baseY + 50}" r="30" fill="url(#ringGrad)"/>
            <!-- Diamond -->
            <circle cx="200" cy="${baseY + 50}" r="10" fill="url(#diamondGrad2)"/>
            <circle cx="200" cy="${baseY + 50}" r="8" fill="#ffffff" opacity="0.8"/>
            <!-- Sparkles -->
            <circle cx="185" cy="${baseY + 45}" r="2" fill="#ffffff" opacity="0.9"/>
            <circle cx="215" cy="${baseY + 45}" r="2" fill="#ffffff" opacity="0.9"/>
            <circle cx="185" cy="${baseY + 55}" r="2" fill="#ffffff" opacity="0.9"/>
            <circle cx="215" cy="${baseY + 55}" r="2" fill="#ffffff" opacity="0.9"/>
            <!-- Highlight on diamond -->
            <ellipse cx="198" cy="${baseY + 48}" rx="4" ry="3" fill="#ffffff" opacity="0.8"/>
          </g>
        </g>
      `;
    default:
      return '';
  }
};

// Demo image pairs (real photos).
// NOTE: Components still have SVG fallbacks if an image fails to load.
export const featuredDemoImages: DemoImage[] = [
  {
    id: 'demo-1',
    beforeUrl: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&h=1200&fit=crop&q=80',
    afterUrl: 'https://images.unsplash.com/photo-1595425970377-c970029b8e0a?w=800&h=1200&fit=crop&q=80',
    style: 'luxury' as BackgroundStyle,
    category: 'cosmetics',
    brand: 'Luxe Perfumes',
    title: 'Premium Fragrance Collection',
    prompt: 'Professional studio lighting on white marble background with subtle floral accents',
  },
  {
    id: 'demo-2',
    beforeUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=1200&fit=crop&q=80',
    afterUrl: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&h=1200&fit=crop&q=80',
    style: 'nature' as BackgroundStyle,
    category: 'fashion',
    brand: 'Elegant Shoes Co.',
    title: 'Designer Athletic Footwear',
    prompt: 'Natural outdoor setting with soft natural lighting and organic textures',
  },
  {
    id: 'demo-3',
    beforeUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=1200&fit=crop&q=80',
    afterUrl: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&h=1200&fit=crop&q=80',
    style: 'minimalist' as BackgroundStyle,
    category: 'jewelry',
    brand: 'Diamond Collection',
    title: 'Luxury Timepiece',
    prompt: 'Clean minimalist background with dramatic shadows',
  },
  {
    id: 'demo-4',
    beforeUrl: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&h=1200&fit=crop&q=80',
    afterUrl: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&h=1200&fit=crop&q=80',
    style: 'luxury' as BackgroundStyle,
    category: 'cosmetics',
    brand: 'Beauty Essentials',
    title: 'Premium Skincare Set',
    prompt: 'Elegant marble surface with professional studio lighting',
  },
  {
    id: 'demo-5',
    beforeUrl: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&h=1200&fit=crop&q=80',
    afterUrl: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&h=1200&fit=crop&q=80',
    style: 'nature' as BackgroundStyle,
    category: 'food',
    brand: 'Gourmet Delights',
    title: 'Artisan Chocolate Collection',
    prompt: 'Natural wood surface with warm ambient lighting',
  },
  {
    id: 'demo-6',
    beforeUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=1200&fit=crop&q=80',
    afterUrl: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&h=1200&fit=crop&q=80',
    style: 'minimalist' as BackgroundStyle,
    category: 'electronics',
    brand: 'Tech Innovations',
    title: 'Wireless Headphones',
    prompt: 'Clean white background with soft directional lighting',
  },
  {
    id: 'demo-7',
    beforeUrl: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&h=1200&fit=crop&q=80',
    afterUrl: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800&h=1200&fit=crop&q=80',
    style: 'luxury' as BackgroundStyle,
    category: 'jewelry',
    brand: 'Precious Metals',
    title: 'Gold & Diamond Necklace',
    prompt: 'Luxury marble background with professional jewelry lighting',
  },
  {
    id: 'demo-8',
    beforeUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=1200&fit=crop&q=80',
    afterUrl: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&h=1200&fit=crop&q=80',
    style: 'nature' as BackgroundStyle,
    category: 'fashion',
    brand: 'Style Studio',
    title: 'Designer Leather Handbag',
    prompt: 'Natural outdoor setting with botanical elements',
  },
  {
    id: 'demo-9',
    beforeUrl: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&h=1200&fit=crop&q=80',
    afterUrl: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&h=1200&fit=crop&q=80',
    style: 'luxury' as BackgroundStyle,
    category: 'cosmetics',
    brand: 'Elite Beauty',
    title: 'Luxury Makeup Palette',
    prompt: 'High-end marble surface with studio-quality lighting',
  },
  {
    id: 'demo-10',
    beforeUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=1200&fit=crop&q=80',
    afterUrl: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=800&h=1200&fit=crop&q=80',
    style: 'minimalist' as BackgroundStyle,
    category: 'electronics',
    brand: 'Smart Devices',
    title: 'Premium Smartwatch',
    prompt: 'Minimalist white background with clean shadows',
  },
  {
    id: 'demo-11',
    beforeUrl: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&h=1200&fit=crop&q=80',
    afterUrl: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&h=1200&fit=crop&q=80',
    style: 'nature' as BackgroundStyle,
    category: 'food',
    brand: 'Organic Delights',
    title: 'Gourmet Coffee Beans',
    prompt: 'Natural wood and stone background with warm lighting',
  },
  {
    id: 'demo-12',
    beforeUrl: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&h=1200&fit=crop&q=80',
    afterUrl: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&h=1200&fit=crop&q=80',
    style: 'luxury' as BackgroundStyle,
    category: 'jewelry',
    brand: 'Diamond House',
    title: 'Platinum Ring Collection',
    prompt: 'Elegant marble surface with luxury jewelry studio lighting',
  },
];
