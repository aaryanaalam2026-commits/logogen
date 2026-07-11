/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LogoConfig, LogoResult } from "../types";

// Helper to get color hexes based on selection
export function getColorHexes(color: string): { primary: string; secondary: string; darkBg: string; lightBg: string } {
  switch (color.toLowerCase()) {
    case "blue":
      return { primary: "#2563eb", secondary: "#06b6d4", darkBg: "#0f172a", lightBg: "#f0fdfa" };
    case "purple":
      return { primary: "#8b5cf6", secondary: "#ec4899", darkBg: "#1e1b4b", lightBg: "#fdf2f8" };
    case "green":
      return { primary: "#10b981", secondary: "#84cc16", darkBg: "#062f1d", lightBg: "#f0fdf4" };
    case "orange":
      return { primary: "#f97316", secondary: "#eab308", darkBg: "#2d1606", lightBg: "#fffbeb" };
    case "red":
      return { primary: "#ef4444", secondary: "#f43f5e", darkBg: "#310c0c", lightBg: "#fff1f2" };
    case "black":
      return { primary: "#1e293b", secondary: "#64748b", darkBg: "#030712", lightBg: "#f8fafc" };
    case "gold":
      return { primary: "#d4af37", secondary: "#aa771c", darkBg: "#1c1917", lightBg: "#fefcbf" };
    case "silver":
      return { primary: "#9ca3af", secondary: "#cbd5e1", darkBg: "#1e293b", lightBg: "#f1f5f9" };
    case "rainbow":
      return { primary: "#ec4899", secondary: "#3b82f6", darkBg: "#0f172a", lightBg: "#faf5ff" };
    default:
      return { primary: "#6366f1", secondary: "#a855f7", darkBg: "#0f172a", lightBg: "#f5f3ff" };
  }
}

// Maps fonts to Google Fonts styling
export function getFontFamily(font: string): { name: string; importUrl: string } {
  switch (font.toLowerCase()) {
    case "serif":
    case "cinzel":
    case "playfair display":
      return {
        name: "'Cinzel', 'Playfair Display', serif",
        importUrl: "https://fonts.googleapis.com/css2?family=Cinzel:wght@600;800&family=Playfair+Display:ital,wght@0,600;1,500&display=swap"
      };
    case "mono":
    case "jetbrains mono":
    case "fira code":
      return {
        name: "'JetBrains Mono', 'Fira Code', monospace",
        importUrl: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@600;800&display=swap"
      };
    case "tech":
    case "space grotesk":
    case "outfit":
      return {
        name: "'Space Grotesk', 'Outfit', sans-serif",
        importUrl: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600;700&family=Outfit:wght@600;800&display=swap"
      };
    case "modern":
    case "syne":
    case "unbounded":
      return {
        name: "'Syne', 'Unbounded', sans-serif",
        importUrl: "https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Unbounded:wght@700;900&display=swap"
      };
    case "classic":
    case "montserrat":
    case "inter":
    default:
      return {
        name: "'Montserrat', 'Inter', sans-serif",
        importUrl: "https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800&family=Inter:wght@600;800&display=swap"
      };
  }
}

// Generates highly intricate vector path outlines representing each industry
function getIndustryVectorPath(industry: string, primary: string, secondary: string): string {
  const norm = industry.toLowerCase();
  
  if (norm.includes("tech") || norm.includes("crypto") || norm.includes("finance") || norm.includes("agency")) {
    // Cyber geometric cube, nodes and circuits
    return `
      <!-- Hexagonal circuit array -->
      <polygon points="250,135 315,172.5 315,247.5 250,285 185,247.5 185,172.5" fill="none" stroke="url(#primaryGrad)" stroke-width="4" stroke-linejoin="round" opacity="0.4" />
      <polygon points="250,150 298,178 298,234 250,262 202,234 202,178" fill="none" stroke="url(#primaryGrad)" stroke-width="3" stroke-linejoin="round" />
      
      <!-- Connective circuits -->
      <line x1="250" y1="150" x2="250" y2="262" stroke="url(#secondaryGrad)" stroke-width="2" />
      <line x1="202" y1="178" x2="298" y2="234" stroke="url(#secondaryGrad)" stroke-width="2" />
      <line x1="202" y1="234" x2="298" y2="178" stroke="url(#secondaryGrad)" stroke-width="2" />
      
      <!-- Central core glowing node -->
      <circle cx="250" cy="210" r="14" fill="url(#primaryGrad)" />
      <circle cx="250" cy="210" r="24" fill="none" stroke="url(#secondaryGrad)" stroke-width="1.5" stroke-dasharray="4,4" />
      
      <!-- Perimeter nodes -->
      <circle cx="250" cy="135" r="5" fill="${primary}" />
      <circle cx="315" cy="172.5" r="5" fill="${secondary}" />
      <circle cx="315" cy="247.5" r="5" fill="${primary}" />
      <circle cx="250" cy="285" r="5" fill="${secondary}" />
      <circle cx="185" cy="247.5" r="5" fill="${primary}" />
      <circle cx="185" cy="172.5" r="5" fill="${secondary}" />
    `;
  }
  
  if (norm.includes("gaming") || norm.includes("sports") || norm.includes("youtube")) {
    // Dynamic esports gaming crest (controller + wings / abstract power star)
    return `
      <!-- Crest background shield border -->
      <path d="M210,135 L290,135 L320,180 L250,280 L180,180 Z" fill="none" stroke="url(#primaryGrad)" stroke-width="4" stroke-linejoin="round" />
      
      <!-- Inner glowing energy lines -->
      <path d="M220,145 L280,145 L305,183 L250,260 L195,183 Z" fill="none" stroke="url(#secondaryGrad)" stroke-width="1.5" opacity="0.6" />
      
      <!-- Abstract sleek Controller/Fighter vectors -->
      <path d="M215,180 C215,160 230,165 250,165 C270,165 285,160 285,180 C285,200 270,225 250,225 C230,225 215,200 215,180 Z" fill="url(#primaryGrad)" opacity="0.9" />
      <path d="M225,180 L240,180 M232,172 L232,188" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" />
      
      <!-- Action gaming buttons -->
      <circle cx="266" cy="174" r="3" fill="#ffffff" />
      <circle cx="274" cy="180" r="3" fill="#ffffff" />
      <circle cx="266" cy="186" r="3" fill="#ffffff" />
      
      <!-- Dynamic Speed Wings -->
      <path d="M160,160 L190,175 L175,190 L200,200" fill="none" stroke="url(#secondaryGrad)" stroke-width="3" stroke-linecap="round" />
      <path d="M340,160 L310,175 L325,190 L300,200" fill="none" stroke="url(#secondaryGrad)" stroke-width="3" stroke-linecap="round" />
    `;
  }
  
  if (norm.includes("restaurant") || norm.includes("medical") || norm.includes("healthcare") || norm.includes("fitness")) {
    // Wellness organic leaf, lotus, or elegant botanical flame crest
    return `
      <!-- Intertwining organic loops representing health, growth or gourmet ingredients -->
      <path d="M250,125 C280,160 300,190 300,220 C300,255 275,275 250,275 C225,275 200,255 200,220 C200,190 220,160 250,125 Z" fill="none" stroke="url(#primaryGrad)" stroke-width="4.5" />
      
      <!-- Elegant inner seedling / flame -->
      <path d="M250,150 C265,180 280,200 280,220 C280,240 265,255 250,255 C235,255 220,240 220,220 C220,200 235,180 250,150 Z" fill="url(#secondaryGrad)" opacity="0.85" />
      
      <!-- Organic cross or star accents -->
      <path d="M250,200 L250,230 M235,215 L265,215" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.9" />
      
      <!-- Surrounding circular wellness border -->
      <circle cx="250" cy="205" r="75" fill="none" stroke="url(#primaryGrad)" stroke-width="1" stroke-dasharray="8,6" opacity="0.5" />
    `;
  }
  
  if (norm.includes("fashion") || norm.includes("personal") || norm.includes("luxury")) {
    // Classic geometry, diamond, fine jewelry monogram frame
    return `
      <!-- Diamond faceted geometry -->
      <polygon points="250,130 305,170 285,260 215,260 195,170" fill="none" stroke="url(#primaryGrad)" stroke-width="3" stroke-linejoin="round" />
      <polygon points="250,130 275,170 250,260 225,170" fill="none" stroke="url(#secondaryGrad)" stroke-width="1.5" stroke-linejoin="round" />
      <line x1="195" y1="170" x2="305" y2="170" stroke="url(#primaryGrad)" stroke-width="2" />
      
      <!-- Top reflections -->
      <line x1="225" y1="170" x2="215" y2="260" stroke="url(#secondaryGrad)" stroke-width="1" />
      <line x1="275" y1="170" x2="285" y2="260" stroke="url(#secondaryGrad)" stroke-width="1" />
      
      <!-- Surrounding luxury halo ring -->
      <circle cx="250" cy="200" r="78" fill="none" stroke="url(#primaryGrad)" stroke-width="2" opacity="0.4" />
      <circle cx="250" cy="200" r="82" fill="none" stroke="url(#secondaryGrad)" stroke-width="0.75" opacity="0.7" />
    `;
  }

  if (norm.includes("estate") || norm.includes("construction") || norm.includes("travel")) {
    // Dynamic modular architecture blocks, peak peaks, and global arches
    return `
      <!-- Origami real estate rooflines/peaks -->
      <path d="M175,230 L225,170 L275,230" fill="none" stroke="url(#primaryGrad)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M225,170 L275,115 L325,175 L300,175" fill="none" stroke="url(#secondaryGrad)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
      
      <!-- Modern tall building prism -->
      <path d="M205,250 L205,200 L245,200 L245,250 Z" fill="url(#primaryGrad)" opacity="0.3" stroke="url(#primaryGrad)" stroke-width="2" />
      <path d="M255,250 L255,185 L295,185 L295,250 Z" fill="url(#secondaryGrad)" opacity="0.3" stroke="url(#secondaryGrad)" stroke-width="2" />
      
      <!-- Multi-story window details -->
      <line x1="215" y1="215" x2="220" y2="215" stroke="#ffffff" stroke-width="2" stroke-linecap="round" />
      <line x1="215" y1="230" x2="220" y2="230" stroke="#ffffff" stroke-width="2" stroke-linecap="round" />
      <line x1="230" y1="215" x2="235" y2="215" stroke="#ffffff" stroke-width="2" stroke-linecap="round" />
      <line x1="230" y1="230" x2="235" y2="230" stroke="#ffffff" stroke-width="2" stroke-linecap="round" />
      
      <line x1="265" y1="200" x2="270" y2="200" stroke="#ffffff" stroke-width="2" stroke-linecap="round" />
      <line x1="265" y1="220" x2="270" y2="220" stroke="#ffffff" stroke-width="2" stroke-linecap="round" />
      <line x1="280" y1="200" x2="285" y2="200" stroke="#ffffff" stroke-width="2" stroke-linecap="round" />
      <line x1="280" y1="220" x2="285" y2="220" stroke="#ffffff" stroke-width="2" stroke-linecap="round" />
      
      <!-- Ground horizon baseline -->
      <line x1="160" y1="255" x2="340" y2="255" stroke="url(#primaryGrad)" stroke-width="2" stroke-linecap="round" />
    `;
  }

  // DEFAULT Abstract Corporate/Geometric (Dynamic Concentric Multi-faceted Star/Sphere)
  return `
    <g transform="translate(0, 5)">
      <!-- Spiraling starburst -->
      <path d="M250,120 L270,170 L320,170 L280,200 L300,250 L250,220 L200,250 L220,200 L180,170 L230,170 Z" fill="url(#primaryGrad)" stroke="url(#secondaryGrad)" stroke-width="1.5" stroke-linejoin="round" />
      <!-- Concentric aesthetic orbits -->
      <circle cx="250" cy="190" r="50" fill="none" stroke="url(#secondaryGrad)" stroke-width="2" stroke-dasharray="10,5" />
      <circle cx="250" cy="190" r="70" fill="none" stroke="url(#primaryGrad)" stroke-width="1.5" opacity="0.6" />
      <circle cx="250" cy="190" r="20" fill="url(#secondaryGrad)" opacity="0.8" />
    </g>
  `;
}

// Generates an elegant SVG logo string
export function generateSvgLogo(config: LogoConfig, variationIndex: number = 0): string {
  const {
    businessName,
    businessSlogan,
    industry,
    logoStyle,
    primaryColor,
    secondaryColor,
    typography,
    logoShape,
    transparent,
    background
  } = config;

  const hexes = getColorHexes(primaryColor);
  const secondaryHexes = getColorHexes(secondaryColor);
  const finalPrimary = hexes.primary;
  const finalSecondary = secondaryHexes.primary;

  const font = getFontFamily(typography);
  
  // Clean values
  const cleanName = businessName ? businessName.toUpperCase() : "LOGOVERSE";
  const cleanSlogan = businessSlogan ? businessSlogan : "CREATE FUTURE TODAY";
  const firstLetter = cleanName.charAt(0);

  // Background and Canvas configs
  const isDark = background.toLowerCase() === "dark";
  const canvasBg = transparent 
    ? "none" 
    : (isDark ? hexes.darkBg : hexes.lightBg);
  
  const textPrimaryColor = isDark ? "#ffffff" : "#0f172a";
  const textSecondaryColor = isDark ? "rgba(255, 255, 255, 0.65)" : "rgba(15, 23, 42, 0.65)";

  // Layout Variation definitions
  // 0: The Emblem (Icon Top)
  // 1: Modern Side (Icon Left, Text Right)
  // 2: Premium Badge (Circle Crest Frame)
  // 3: Minimalist Monogram (Stylized Initial focus)

  let contentHtml = "";

  // Dynamic Neon/Glow Filter
  const filterGlow = `
    <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="6" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  `;

  // Draw background frame based on logoShape
  let shapeContainer = "";
  if (logoShape.toLowerCase() !== "none") {
    const shapeStroke = `url(#primaryGrad)`;
    const shapeFill = isDark ? "rgba(255, 255, 255, 0.03)" : "rgba(15, 23, 42, 0.02)";
    
    if (logoShape.toLowerCase() === "circle") {
      shapeContainer = `<circle cx="250" cy="210" r="110" fill="${shapeFill}" stroke="${shapeStroke}" stroke-width="2" stroke-dasharray="1,1" opacity="0.6"/>
                        <circle cx="250" cy="210" r="118" fill="none" stroke="${shapeStroke}" stroke-width="0.75" opacity="0.3" />`;
    } else if (logoShape.toLowerCase() === "hexagon") {
      shapeContainer = `<polygon points="250,95 350,152 350,268 250,325 150,268 150,152" fill="${shapeFill}" stroke="${shapeStroke}" stroke-width="2" stroke-dasharray="3,3" opacity="0.5"/>`;
    } else if (logoShape.toLowerCase() === "triangle") {
      shapeContainer = `<polygon points="250,90 355,272 145,272" fill="${shapeFill}" stroke="${shapeStroke}" stroke-width="2" opacity="0.4" stroke-linejoin="round"/>`;
    } else if (logoShape.toLowerCase() === "square") {
      shapeContainer = `<rect x="140" y="100" width="220" height="220" rx="32" fill="${shapeFill}" stroke="${shapeStroke}" stroke-width="2" opacity="0.4"/>`;
    }
  }

  const iconVector = getIndustryVectorPath(industry, finalPrimary, finalSecondary);

  if (variationIndex === 0) {
    // VARIATION 0: The Balanced Emblem (Icon Top, Stacked Text)
    contentHtml = `
      <!-- Shape boundary -->
      ${shapeContainer}

      <!-- Custom Vector Graphic -->
      <g transform="translate(0, 5)">
        ${iconVector}
      </g>

      <!-- Branding Typography -->
      <g transform="translate(250, 365)">
        <text class="brand-title" x="0" y="0" text-anchor="middle">${cleanName}</text>
        <text class="brand-slogan" x="0" y="28" text-anchor="middle">${cleanSlogan.toUpperCase()}</text>
      </g>
    `;
  } else if (variationIndex === 1) {
    // VARIATION 1: Modern Side-by-Side (Sleek offset)
    contentHtml = `
      <g transform="translate(-15, 0)">
        <!-- Scale and shift icon to left -->
        <g transform="translate(-85, 30) scale(0.9)">
          ${iconVector}
        </g>
        
        <!-- Shift and align text to right -->
        <g transform="translate(260, 240)">
          <text class="brand-title" x="0" y="0" text-anchor="start">${cleanName}</text>
          <text class="brand-slogan" x="0" y="28" text-anchor="start">${cleanSlogan.toUpperCase()}</text>
          
          <!-- Modern side decoration line -->
          <line x1="0" y1="-50" x2="0" y2="40" stroke="url(#primaryGrad)" stroke-width="3" opacity="0.7" />
        </g>
      </g>
    `;
  } else if (variationIndex === 2) {
    // VARIATION 2: Premium Round Crest / Badge
    contentHtml = `
      <!-- Double Badge Rings -->
      <circle cx="250" cy="250" r="190" fill="none" stroke="url(#primaryGrad)" stroke-width="4" />
      <circle cx="250" cy="250" r="178" fill="none" stroke="url(#secondaryGrad)" stroke-width="1.5" stroke-dasharray="6,4" />
      
      <!-- Glowing backing -->
      <circle cx="250" cy="250" r="170" fill="none" stroke="url(#primaryGrad)" stroke-width="1" opacity="0.2" />

      <!-- Center Icon -->
      <g transform="translate(0, 40) scale(0.95)">
        <g transform="translate(0, -10)">
          ${iconVector}
        </g>
      </g>

      <!-- Circular Badge Typography Paths -->
      <defs>
        <path id="textPathTop" d="M90,250 A160,160 0 0,1 410,250" />
        <path id="textPathBottom" d="M410,250 A160,160 0 0,1 90,250" />
      </defs>

      <text class="badge-curved-text" fill="${textPrimaryColor}">
        <textPath href="#textPathTop" startOffset="50%" text-anchor="middle">
          ${cleanName}
        </textPath>
      </text>

      <text class="badge-curved-text-slogan" fill="${textSecondaryColor}">
        <textPath href="#textPathBottom" startOffset="50%" text-anchor="middle">
          ✦ ${cleanSlogan.toUpperCase()} ✦
        </textPath>
      </text>
    `;
  } else {
    // VARIATION 3: Elegant Monogram Crest (Focus on large aesthetic initial)
    const monogramFont = typography.toLowerCase() === "serif" || typography.toLowerCase() === "cinzel" ? "'Cinzel', serif" : "'Space Grotesk', sans-serif";
    contentHtml = `
      <!-- Shield/Crest Frame -->
      <path d="M250,90 C310,90 350,120 350,180 C350,270 250,330 250,350 C250,330 150,270 150,180 C150,120 190,90 250,90 Z" fill="none" stroke="url(#primaryGrad)" stroke-width="4.5" stroke-linejoin="round" />
      <path d="M250,105 C300,105 335,130 335,180 C335,255 250,312 250,332 C250,312 165,255 165,180 C165,130 200,105 250,105 Z" fill="none" stroke="url(#secondaryGrad)" stroke-width="1.5" opacity="0.6" stroke-linejoin="round" />
      
      <!-- Subtle internal star nodes -->
      <circle cx="250" cy="130" r="3" fill="${finalSecondary}" />
      <circle cx="205" cy="180" r="3" fill="${finalPrimary}" />
      <circle cx="295" cy="180" r="3" fill="${finalPrimary}" />
      
      <!-- Big Decorative Initial Letter -->
      <text class="monogram-letter" x="250" y="245" text-anchor="middle" font-family="${monogramFont}" fill="url(#primaryGrad)">${firstLetter}</text>
      
      <!-- Business Name on lower banner -->
      <g transform="translate(250, 395)">
        <text class="brand-title" x="0" y="0" text-anchor="middle" font-size="24">${cleanName}</text>
        <text class="brand-slogan" x="0" y="24" text-anchor="middle" font-size="11" letter-spacing="4">${cleanSlogan.toUpperCase()}</text>
      </g>
    `;
  }

  // Entire SVG Code block
  return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <style>
    @import url('${font.importUrl}');
    
    .brand-title {
      font-family: ${font.name};
      font-weight: 800;
      font-size: 28px;
      letter-spacing: ${logoStyle.toLowerCase() === "minimal" ? "8px" : "3px"};
      fill: ${textPrimaryColor};
      text-shadow: ${logoStyle.toLowerCase() === "neon" ? "0 0 10px " + finalPrimary : "none"};
    }
    
    .brand-slogan {
      font-family: 'JetBrains Mono', 'Space Grotesk', sans-serif;
      font-weight: 500;
      font-size: 11px;
      letter-spacing: 5px;
      fill: ${textSecondaryColor};
      opacity: 0.85;
    }

    .badge-curved-text {
      font-family: ${font.name};
      font-weight: 700;
      font-size: 18px;
      letter-spacing: 6px;
    }

    .badge-curved-text-slogan {
      font-family: 'JetBrains Mono', sans-serif;
      font-weight: 600;
      font-size: 9px;
      letter-spacing: 4px;
    }

    .monogram-letter {
      font-weight: 900;
      font-size: 110px;
      letter-spacing: -2px;
    }
  </style>

  <defs>
    <!-- Primary Multi-stop Gradients -->
    <linearGradient id="primaryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${finalPrimary}" />
      <stop offset="100%" stop-color="${finalSecondary}" />
    </linearGradient>

    <linearGradient id="secondaryGrad" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${finalSecondary}" />
      <stop offset="100%" stop-color="${finalPrimary}" opacity="0.6" />
    </linearGradient>

    <!-- Radial backing glow filter -->
    <radialGradient id="glowBacking" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${finalPrimary}" stop-opacity="0.15" />
      <stop offset="100%" stop-color="${finalPrimary}" stop-opacity="0" />
    </radialGradient>

    ${filterGlow}
  </defs>

  <!-- Background Base Canvas -->
  <rect width="100%" height="100%" fill="${canvasBg}" rx="24" />

  <!-- Ambient Glow Background Radial -->
  <circle cx="250" cy="210" r="200" fill="url(#glowBacking)" />

  <!-- Render dynamically calculated content -->
  ${contentHtml}
</svg>
  `.trim();
}

// Generate static sample database logos for the gallery
export function generateMockGalleryLogos(): LogoResult[] {
  const sampleCompanies = [
    { name: "Boxput", slogan: "MODULAR SMART HARDWARE", industry: "Technology", style: "Minimal", primary: "blue", secondary: "silver", typography: "modern", shape: "hexagon" },
    { name: "Zenix", slogan: "DECENTRALIZED QUANT ANALYTICS", industry: "Crypto", style: "Neon", primary: "purple", secondary: "blue", typography: "tech", shape: "circle" },
    { name: "ApexFit", slogan: "UNLEASH THE ATHLETE WITHIN", industry: "Fitness", style: "Modern", primary: "orange", secondary: "red", typography: "classic", shape: "triangle" },
    { name: "Veridian", slogan: "ECO-FRIENDLY ORGANIC FARMING", industry: "Restaurant", style: "Elegant", primary: "green", secondary: "gold", typography: "serif", shape: "circle" },
    { name: "Goldman", slogan: "PRIVATE WEALTH ADVISORY", industry: "Finance", style: "Luxury", primary: "gold", secondary: "black", typography: "serif", shape: "square" },
    { name: "AeroGo", slogan: "EXPLORE THE UNKNOWN BOUNDARIES", industry: "Travel", style: "Modern", primary: "blue", secondary: "orange", typography: "tech", shape: "none" },
    { name: "VibeWear", slogan: "STREETWEAR MEETS TECHNO", industry: "Fashion", style: "Abstract", primary: "red", secondary: "purple", typography: "modern", shape: "circle" },
    { name: "DinoPlay", slogan: "ARCADE GAMES REDEFINED", industry: "Gaming", style: "Retro", primary: "green", secondary: "orange", typography: "mono", shape: "square" },
    { name: "PulseMD", slogan: "AUTONOMOUS HEALTH COMPANION", industry: "Medical", style: "Corporate", primary: "blue", secondary: "green", typography: "classic", shape: "circle" },
    { name: "Sovereign", slogan: "DEFI LIQUIDITY ACCELERATOR", industry: "Crypto", style: "Luxury", primary: "gold", secondary: "silver", typography: "serif", shape: "hexagon" },
    { name: "Stellar", slogan: "FULL SERVICE REBRANDING AGENCY", industry: "Agency", style: "Gradient", primary: "purple", secondary: "red", typography: "modern", shape: "none" },
    { name: "NovaAcad", slogan: "AI-POWERED COGNITIVE EDUCATION", industry: "Education", style: "Corporate", primary: "blue", secondary: "purple", typography: "classic", shape: "triangle" },
    { name: "Construct", slogan: "INDUSTRIAL PROPERTY ARCHITECTS", industry: "Construction", style: "Geometric", primary: "black", secondary: "orange", typography: "mono", shape: "square" },
    { name: "PlayWave", slogan: "CREATOR MEDIA NETWORK", industry: "YouTube", style: "3D", primary: "red", secondary: "blue", typography: "modern", shape: "circle" },
    { name: "Altis", slogan: "HIGH REAL ESTATE INVESTMENT", industry: "Real Estate", style: "Luxury", primary: "gold", secondary: "black", typography: "serif", shape: "square" }
  ];

  const galleryList: LogoResult[] = [];
  
  sampleCompanies.forEach((comp, idx) => {
    const config: LogoConfig = {
      businessName: comp.name,
      businessSlogan: comp.slogan,
      industry: comp.industry,
      logoStyle: comp.style,
      primaryColor: comp.primary,
      secondaryColor: comp.secondary,
      typography: comp.typography,
      iconStyle: "minimal",
      logoShape: comp.shape,
      logoSize: 512,
      transparent: false,
      background: "dark"
    };

    // Store a variety of variation indexes
    const variation = idx % 4;
    const svg = generateSvgLogo(config, variation);
    
    galleryList.push({
      id: `mock-logo-${idx}`,
      svgContent: svg,
      name: comp.name,
      slogan: comp.slogan,
      style: comp.style,
      industry: comp.industry,
      primaryColor: comp.primary,
      secondaryColor: comp.secondary,
      prompt: `Design a premium ${comp.style.toLowerCase()} ${comp.industry.toLowerCase()} logo for "${comp.name}" using ${comp.primary} and ${comp.secondary} colors, featuring custom gradients and ${comp.typography} typography.`,
      explanation: `Created a custom ${comp.style} styled design featuring organic curves matching the ${comp.industry} industry standard.`,
      isFavorite: false,
      timestamp: new Date(Date.now() - idx * 3600000).toISOString()
    });
  });

  return galleryList;
}

// Generate the automatic prompt for the logo result
export function generateLogoPrompt(config: LogoConfig): string {
  const { businessName, industry, logoStyle, primaryColor, secondaryColor, typography, logoShape } = config;
  return `Design a premium high-end ${logoStyle.toLowerCase()} ${industry.toLowerCase()} logo for "${businessName}" featuring a balanced icon with elegant ${primaryColor} and ${secondaryColor} gradient tones, built on custom ${typography} typography and packaged in a sleek ${logoShape !== "none" ? logoShape : "unbounded"} shape layout, optimized for premium dark SaaS interfaces, vector SVG clean paths, high-contrast, no background noise, flat elements.`;
}
