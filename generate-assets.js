// generate-assets.js
// Creates crisp, high-resolution industrial SVGs matching HONESTVOLT branding

const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, 'public', 'images');

// Colors
const NAVY = '#102D50';
const BLUE = '#087EBB';
const CYAN = '#079BCB';
const ORANGE = '#F59E0B';
const CHARCOAL = '#202B3A';
const BG = '#F4F7FA';
const WHITE = '#FFFFFF';
const GREY = '#697586';

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function generateSvgTemplate(title, subtitle, type, iconSvg) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" width="100%" height="100%">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F8FAFC" />
      <stop offset="100%" stop-color="#E2E8F0" />
    </linearGradient>
    <linearGradient id="primaryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${NAVY}" />
      <stop offset="100%" stop-color="${CHARCOAL}" />
    </linearGradient>
    <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${BLUE}" />
      <stop offset="100%" stop-color="${CYAN}" />
    </linearGradient>
    <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#CBD5E1" stroke-width="0.8" opacity="0.6"/>
    </pattern>
    <filter id="shadow" x="-5%" y="-5%" width="115%" height="115%">
      <feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#0F172A" flood-opacity="0.12" />
    </filter>
  </defs>

  <!-- Background Canvas -->
  <rect width="600" height="450" fill="url(#bgGrad)" />
  <rect width="600" height="450" fill="url(#grid)" />

  <!-- Industrial Frame / Borders -->
  <rect x="25" y="25" width="550" height="400" rx="16" fill="none" stroke="#CBD5E1" stroke-width="1.5" />
  <circle cx="40" cy="40" r="4" fill="${GREY}" />
  <circle cx="560" cy="40" r="4" fill="${GREY}" />
  <circle cx="40" cy="410" r="4" fill="${GREY}" />
  <circle cx="560" cy="410" r="4" fill="${GREY}" />

  <!-- Header Badge -->
  <rect x="50" y="45" width="130" height="24" rx="4" fill="${NAVY}" />
  <text x="115" y="61" fill="#FFFFFF" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="10" font-weight="700" letter-spacing="1" text-anchor="middle">${type.toUpperCase()}</text>

  <!-- Spec Tag -->
  <rect x="420" y="45" width="130" height="24" rx="4" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1" />
  <circle cx="435" cy="57" r="4" fill="${ORANGE}" />
  <text x="485" y="61" fill="${CHARCOAL}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="9" font-weight="600" text-anchor="middle">HONESTVOLT QA</text>

  <!-- Central Graphic Component -->
  <g transform="translate(0, 5)" filter="url(#shadow)">
    ${iconSvg}
  </g>

  <!-- Technical Footer Bar -->
  <rect x="50" y="365" width="500" height="42" rx="8" fill="url(#primaryGrad)" />
  <rect x="50" y="365" width="6" height="42" fill="${ORANGE}" rx="2"/>
  <text x="70" y="386" fill="#FFFFFF" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="700">${title}</text>
  <text x="70" y="400" fill="#94A3B8" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="10" font-weight="500">${subtitle}</text>
  <rect x="440" y="374" width="95" height="24" rx="4" fill="url(#accentGrad)" />
  <text x="487" y="390" fill="#FFFFFF" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="9" font-weight="700" letter-spacing="0.5" text-anchor="middle">AUTHENTIC B2B</text>
</svg>`;
}

// Generate Product Graphics
const productTemplates = {
  // Switchgear & Protection
  'air-circuit-breaker.svg': {
    title: 'Air Circuit Breaker (ACB)',
    subtitle: 'High Breaking Capacity Low-Voltage Breaker',
    type: 'Switchgear',
    svg: `
      <rect x="180" y="95" width="240" height="250" rx="12" fill="${CHARCOAL}" stroke="#475569" stroke-width="3" />
      <rect x="200" y="115" width="200" height="130" rx="8" fill="${NAVY}" />
      <!-- Terminals Top -->
      <rect x="220" y="75" width="25" height="25" fill="#E2E8F0" stroke="#64748B" stroke-width="2" rx="3"/>
      <rect x="260" y="75" width="25" height="25" fill="#E2E8F0" stroke="#64748B" stroke-width="2" rx="3"/>
      <rect x="315" y="75" width="25" height="25" fill="#E2E8F0" stroke="#64748B" stroke-width="2" rx="3"/>
      <rect x="355" y="75" width="25" height="25" fill="#E2E8F0" stroke="#64748B" stroke-width="2" rx="3"/>
      <!-- Digital Trip Unit -->
      <rect x="220" y="130" width="160" height="75" rx="6" fill="#0F172A" stroke="${CYAN}" stroke-width="1.5" />
      <text x="235" y="155" fill="${CYAN}" font-family="monospace" font-size="14" font-weight="bold">Ir: 1600 A</text>
      <text x="235" y="175" fill="#38BDF8" font-family="monospace" font-size="11">Isd: 6.0 x Ir</text>
      <circle cx="360" cy="150" r="5" fill="#22C55E" />
      <circle cx="360" cy="170" r="5" fill="${ORANGE}" />
      <!-- Breaker Handle / Controls -->
      <rect x="220" y="260" width="70" height="60" rx="6" fill="#1E293B" stroke="#475569" />
      <rect x="235" y="275" width="40" height="28" rx="4" fill="#EF4444" />
      <text x="255" y="294" fill="#FFFFFF" font-family="sans-serif" font-size="10" font-weight="bold" text-anchor="middle">OFF</text>
      <rect x="310" y="260" width="70" height="60" rx="6" fill="#1E293B" stroke="#475569" />
      <rect x="325" y="275" width="40" height="28" rx="4" fill="#22C55E" />
      <text x="345" y="294" fill="#FFFFFF" font-family="sans-serif" font-size="10" font-weight="bold" text-anchor="middle">ON</text>
      <!-- Draw-out Rails -->
      <path d="M 160 330 L 440 330" stroke="${ORANGE}" stroke-width="4" stroke-linecap="round"/>
    `
  },
  'mcb.svg': {
    title: 'M.C.B (Miniature Circuit Breaker)',
    subtitle: 'DIN-Rail Mount Overload & Short Circuit',
    type: 'Switchgear',
    svg: `
      <rect x="230" y="90" width="140" height="260" rx="8" fill="#F1F5F9" stroke="#94A3B8" stroke-width="2"/>
      <rect x="245" y="110" width="110" height="70" rx="4" fill="#E2E8F0"/>
      <!-- Toggle Switch -->
      <rect x="275" y="180" width="50" height="80" rx="6" fill="${NAVY}"/>
      <path d="M 285 200 L 315 200" stroke="${ORANGE}" stroke-width="4" stroke-linecap="round"/>
      <rect x="282" y="210" width="36" height="35" rx="4" fill="${BLUE}"/>
      <!-- Terminals -->
      <circle cx="300" cy="105" r="10" fill="#CBD5E1" stroke="#64748B" stroke-width="2"/>
      <circle cx="300" cy="335" r="10" fill="#CBD5E1" stroke="#64748B" stroke-width="2"/>
      <text x="300" y="145" fill="${CHARCOAL}" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle">C32</text>
      <text x="300" y="165" fill="${GREY}" font-family="sans-serif" font-size="10" text-anchor="middle">10kA 415V</text>
    `
  },
  'mccb.svg': {
    title: 'M.C.C.B (Molded Case Circuit Breaker)',
    subtitle: 'Heavy Feeder Industrial Protection',
    type: 'Switchgear',
    svg: `
      <rect x="200" y="90" width="200" height="260" rx="10" fill="${CHARCOAL}" stroke="#475569" stroke-width="3"/>
      <!-- 3 Phase Terminals -->
      <rect x="220" y="70" width="25" height="25" fill="#E2E8F0" rx="3"/>
      <rect x="288" y="70" width="25" height="25" fill="#E2E8F0" rx="3"/>
      <rect x="355" y="70" width="25" height="25" fill="#E2E8F0" rx="3"/>
      <!-- Front Bezel -->
      <rect x="225" y="125" width="150" height="180" rx="6" fill="#1E293B"/>
      <!-- Rotary Handle -->
      <circle cx="300" cy="200" r="45" fill="${NAVY}" stroke="${BLUE}" stroke-width="3"/>
      <rect x="290" y="165" width="20" height="70" rx="4" fill="${ORANGE}"/>
      <!-- Ratings Info -->
      <text x="300" y="275" fill="#38BDF8" font-family="monospace" font-size="12" font-weight="bold" text-anchor="middle">250A / 36kA</text>
      <text x="300" y="292" fill="#94A3B8" font-family="sans-serif" font-size="10" text-anchor="middle">3 POLE 415V AC</text>
    `
  },
  'mpcb.svg': {
    title: 'MPCB (Motor Protection Circuit Breaker)',
    subtitle: 'Integrated Thermal & Magnetic Motor Starter',
    type: 'Switchgear',
    svg: `
      <rect x="220" y="90" width="160" height="260" rx="8" fill="#F8FAFC" stroke="#64748B" stroke-width="2"/>
      <rect x="240" y="110" width="120" height="220" rx="6" fill="#E2E8F0"/>
      <!-- Rotary Switch -->
      <circle cx="300" cy="180" r="35" fill="${NAVY}"/>
      <rect x="294" y="155" width="12" height="50" rx="3" fill="${ORANGE}"/>
      <!-- Adjustment Dial -->
      <circle cx="300" cy="260" r="22" fill="#FFFFFF" stroke="${BLUE}" stroke-width="2"/>
      <line x1="300" y1="240" x2="300" y2="255" stroke="#EF4444" stroke-width="3"/>
      <text x="300" y="300" fill="${CHARCOAL}" font-family="sans-serif" font-size="10" font-weight="bold" text-anchor="middle">Current Range Setting</text>
    `
  },
  'main-switch.svg': {
    title: 'Industrial Main Switch',
    subtitle: 'Positive Break Isolating Disconnect Switch',
    type: 'Switchgear',
    svg: `
      <rect x="190" y="90" width="220" height="260" rx="10" fill="#E2E8F0" stroke="#64748B" stroke-width="3"/>
      <rect x="210" y="110" width="180" height="220" rx="6" fill="${NAVY}"/>
      <!-- Red/Yellow Safety Handle -->
      <circle cx="300" cy="210" r="50" fill="#EF4444" stroke="#FDE047" stroke-width="6"/>
      <rect x="290" y="170" width="20" height="80" rx="5" fill="#FDE047"/>
      <text x="300" y="305" fill="#FFFFFF" font-family="sans-serif" font-size="12" font-weight="bold" text-anchor="middle">PADLOCKABLE ISOLATOR</text>
    `
  },
  'fuse-disconnector.svg': {
    title: 'Fuse Disconnector Switch',
    subtitle: 'HRC Fuse Switching Unit',
    type: 'Switchgear',
    svg: `
      <rect x="190" y="90" width="220" height="260" rx="8" fill="#1E293B" stroke="#475569" stroke-width="3"/>
      <!-- 3 Fuse Carriers -->
      <rect x="215" y="120" width="45" height="150" rx="4" fill="#F8FAFC" stroke="#94A3B8" stroke-width="2"/>
      <rect x="277" y="120" width="45" height="150" rx="4" fill="#F8FAFC" stroke="#94A3B8" stroke-width="2"/>
      <rect x="340" y="120" width="45" height="150" rx="4" fill="#F8FAFC" stroke="#94A3B8" stroke-width="2"/>
      <!-- Fuse Blades -->
      <rect x="225" y="145" width="25" height="100" fill="#CBD5E1"/>
      <rect x="287" y="145" width="25" height="100" fill="#CBD5E1"/>
      <rect x="350" y="145" width="25" height="100" fill="#CBD5E1"/>
      <text x="300" y="305" fill="${ORANGE}" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle">DIN HRC FUSE CARRIER</text>
    `
  },
  'change-over.svg': {
    title: 'Change Over Switch',
    subtitle: 'Mains & Generator Dual Source Transfer',
    type: 'Switchgear',
    svg: `
      <rect x="180" y="90" width="240" height="260" rx="10" fill="${NAVY}" stroke="#334155" stroke-width="3"/>
      <circle cx="300" cy="200" r="55" fill="#1E293B" stroke="${CYAN}" stroke-width="3"/>
      <!-- Selector Positions -->
      <text x="300" y="135" fill="#22C55E" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle">SOURCE I (MAINS)</text>
      <text x="300" y="275" fill="${ORANGE}" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle">SOURCE II (GEN)</text>
      <text x="215" y="205" fill="#EF4444" font-family="sans-serif" font-size="14" font-weight="bold">OFF</text>
      <!-- Heavy Handle -->
      <rect x="290" y="155" width="20" height="90" rx="5" fill="${BLUE}" transform="rotate(35 300 200)"/>
    `
  },
  'contactor.svg': {
    title: 'Industrial Contactor',
    subtitle: 'AC-3 Duty Heavy Electromagnetic Contactor',
    type: 'Switchgear',
    svg: `
      <rect x="200" y="90" width="200" height="260" rx="10" fill="#1E293B" stroke="#475569" stroke-width="3"/>
      <rect x="220" y="115" width="160" height="70" rx="4" fill="${NAVY}"/>
      <!-- Terminal blocks -->
      <rect x="220" y="70" width="30" height="25" fill="#E2E8F0" rx="2"/>
      <rect x="285" y="70" width="30" height="25" fill="#E2E8F0" rx="2"/>
      <rect x="350" y="70" width="30" height="25" fill="#E2E8F0" rx="2"/>
      <text x="300" y="150" fill="#FFFFFF" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle">HONESTVOLT</text>
      <text x="300" y="170" fill="${CYAN}" font-family="monospace" font-size="11" text-anchor="middle">3P AC3 415V</text>
      <!-- Plunger Indicator -->
      <rect x="260" y="210" width="80" height="50" rx="6" fill="#0F172A" stroke="${ORANGE}" stroke-width="2"/>
      <circle cx="300" cy="235" r="12" fill="${ORANGE}"/>
      <text x="300" y="295" fill="#94A3B8" font-family="sans-serif" font-size="10" text-anchor="middle">COIL: 230V / 24VDC</text>
    `
  },
  'overload-relay.svg': {
    title: 'Thermal Overload Relay',
    subtitle: 'Bimetallic Motor Overheating Protection',
    type: 'Switchgear',
    svg: `
      <rect x="210" y="90" width="180" height="260" rx="8" fill="#F1F5F9" stroke="#64748B" stroke-width="3"/>
      <!-- Contact pins top -->
      <rect x="240" y="70" width="15" height="25" fill="#CBD5E1"/>
      <rect x="292" y="70" width="15" height="25" fill="#CBD5E1"/>
      <rect x="345" y="70" width="15" height="25" fill="#CBD5E1"/>
      <!-- Control Buttons -->
      <rect x="240" y="125" width="50" height="35" rx="4" fill="#EF4444"/>
      <text x="265" y="147" fill="#FFFFFF" font-family="sans-serif" font-size="10" font-weight="bold" text-anchor="middle">STOP</text>
      <rect x="310" y="125" width="50" height="35" rx="4" fill="#3B82F6"/>
      <text x="335" y="147" fill="#FFFFFF" font-family="sans-serif" font-size="10" font-weight="bold" text-anchor="middle">RESET</text>
      <!-- Current Setting Dial -->
      <circle cx="300" cy="210" r="30" fill="${NAVY}" stroke="${ORANGE}" stroke-width="2"/>
      <line x1="300" y1="190" x2="300" y2="205" stroke="#FFFFFF" stroke-width="3"/>
      <text x="300" y="275" fill="${CHARCOAL}" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle">TRIP CLASS 10A</text>
    `
  },
  'vcb-panel.svg': {
    title: 'VCB Panel (Vacuum Circuit Breaker)',
    subtitle: 'Medium Voltage Indoor Switchgear Enclosure',
    type: 'Switchgear',
    svg: `
      <rect x="180" y="80" width="240" height="280" rx="8" fill="#CBD5E1" stroke="#475569" stroke-width="3"/>
      <rect x="200" y="100" width="200" height="90" rx="4" fill="${NAVY}"/>
      <!-- Metering Windows -->
      <rect x="220" y="115" width="45" height="40" fill="#0F172A" stroke="${CYAN}" rx="3"/>
      <rect x="277" y="115" width="45" height="40" fill="#0F172A" stroke="${CYAN}" rx="3"/>
      <rect x="335" y="115" width="45" height="40" fill="#0F172A" stroke="${CYAN}" rx="3"/>
      <!-- VCB Breaker Compartment -->
      <rect x="200" y="205" width="200" height="135" rx="4" fill="#1E293B"/>
      <circle cx="260" cy="255" r="14" fill="#22C55E"/>
      <circle cx="340" cy="255" r="14" fill="#EF4444"/>
      <path d="M 230 310 L 370 310" stroke="${ORANGE}" stroke-width="4"/>
    `
  },
  'panel-board.svg': {
    title: 'Industrial Panel Board',
    subtitle: 'Custom Electrical Distribution & MCC Panel',
    type: 'Switchgear',
    svg: `
      <rect x="160" y="80" width="280" height="280" rx="6" fill="#E2E8F0" stroke="#64748B" stroke-width="4"/>
      <!-- Busbar & Compartments -->
      <rect x="175" y="95" width="250" height="40" fill="${NAVY}" rx="3"/>
      <circle cx="200" cy="115" r="6" fill="#EF4444"/>
      <circle cx="220" cy="115" r="6" fill="#FACC15"/>
      <circle cx="240" cy="115" r="6" fill="#3B82F6"/>
      <text x="350" y="120" fill="#FFFFFF" font-family="monospace" font-size="11" font-weight="bold">MAIN MCCB 630A</text>
      <!-- Sub-feeders -->
      <rect x="175" y="145" width="120" height="85" fill="#F8FAFC" stroke="#94A3B8" rx="3"/>
      <rect x="305" y="145" width="120" height="85" fill="#F8FAFC" stroke="#94A3B8" rx="3"/>
      <rect x="175" y="240" width="120" height="100" fill="#F8FAFC" stroke="#94A3B8" rx="3"/>
      <rect x="305" y="240" width="120" height="100" fill="#F8FAFC" stroke="#94A3B8" rx="3"/>
    `
  },

  // Automation & Control
  'plc.svg': {
    title: 'Programmable Logic Controller (PLC)',
    subtitle: 'High-Speed Modular Automation CPU',
    type: 'Automation',
    svg: `
      <rect x="170" y="95" width="260" height="250" rx="8" fill="#1E293B" stroke="#475569" stroke-width="3"/>
      <!-- CPU Module -->
      <rect x="185" y="110" width="110" height="220" rx="6" fill="${NAVY}"/>
      <text x="240" y="135" fill="${CYAN}" font-family="sans-serif" font-size="12" font-weight="bold" text-anchor="middle">CPU 1500</text>
      <!-- Status LEDs -->
      <circle cx="205" cy="155" r="4" fill="#22C55E"/>
      <text x="220" y="158" fill="#E2E8F0" font-family="monospace" font-size="9">RUN</text>
      <circle cx="205" cy="175" r="4" fill="#EF4444"/>
      <text x="220" y="178" fill="#E2E8F0" font-family="monospace" font-size="9">STOP</text>
      <circle cx="205" cy="195" r="4" fill="${ORANGE}"/>
      <text x="220" y="198" fill="#E2E8F0" font-family="monospace" font-size="9">BUS</text>
      <!-- Ethernet Ports -->
      <rect x="205" y="250" width="30" height="24" rx="2" fill="#0F172A" stroke="#38BDF8"/>
      <rect x="250" y="250" width="30" height="24" rx="2" fill="#0F172A" stroke="#38BDF8"/>
      <!-- I/O Expansion Cards -->
      <rect x="305" y="110" width="55" height="220" rx="4" fill="#334155"/>
      <rect x="365" y="110" width="55" height="220" rx="4" fill="#334155"/>
      <circle cx="332" cy="130" r="3" fill="#22C55E"/>
      <circle cx="332" cy="145" r="3" fill="#22C55E"/>
      <circle cx="392" cy="130" r="3" fill="#22C55E"/>
      <circle cx="392" cy="145" r="3" fill="#22C55E"/>
    `
  },
  'hmi.svg': {
    title: 'HMI (Human Machine Interface)',
    subtitle: 'Industrial Touch Screen Operation Panel',
    type: 'Automation',
    svg: `
      <rect x="160" y="90" width="280" height="260" rx="14" fill="#334155" stroke="#64748B" stroke-width="4"/>
      <!-- High Resolution Screen -->
      <rect x="180" y="110" width="240" height="190" rx="8" fill="#0F172A" stroke="${BLUE}" stroke-width="2"/>
      <!-- Graphical Interface Mockup -->
      <path d="M 200 230 Q 240 160 280 200 T 360 170 T 400 210" fill="none" stroke="${CYAN}" stroke-width="3"/>
      <rect x="200" y="130" width="90" height="30" rx="4" fill="${NAVY}"/>
      <text x="245" y="150" fill="#FFFFFF" font-family="sans-serif" font-size="10" font-weight="bold" text-anchor="middle">PUMP 01: ON</text>
      <rect x="310" y="130" width="90" height="30" rx="4" fill="#1E293B"/>
      <text x="355" y="150" fill="#38BDF8" font-family="monospace" font-size="10" font-weight="bold" text-anchor="middle">RPM: 1450</text>
      <circle cx="300" cy="320" r="6" fill="${ORANGE}"/>
    `
  },
  'module.svg': {
    title: 'I/O & Communication Module',
    subtitle: 'High-Density Digital & Analog Signal Cards',
    type: 'Automation',
    svg: `
      <rect x="210" y="90" width="180" height="260" rx="8" fill="#1E293B" stroke="#475569" stroke-width="3"/>
      <rect x="225" y="105" width="150" height="50" rx="4" fill="${NAVY}"/>
      <text x="300" y="135" fill="${CYAN}" font-family="sans-serif" font-size="12" font-weight="bold" text-anchor="middle">16x DI 24VDC</text>
      <!-- Dual Row Terminal Block -->
      <g fill="#E2E8F0" stroke="#64748B">
        <circle cx="245" cy="180" r="6"/><circle cx="275" cy="180" r="6"/><circle cx="325" cy="180" r="6"/><circle cx="355" cy="180" r="6"/>
        <circle cx="245" cy="210" r="6"/><circle cx="275" cy="210" r="6"/><circle cx="325" cy="210" r="6"/><circle cx="355" cy="210" r="6"/>
        <circle cx="245" cy="240" r="6"/><circle cx="275" cy="240" r="6"/><circle cx="325" cy="240" r="6"/><circle cx="355" cy="240" r="6"/>
        <circle cx="245" cy="270" r="6"/><circle cx="275" cy="270" r="6"/><circle cx="325" cy="270" r="6"/><circle cx="355" cy="270" r="6"/>
      </g>
      <path d="M 230 310 L 370 310" stroke="${ORANGE}" stroke-width="3"/>
    `
  },
  'ac-drive.svg': {
    title: 'Variable Frequency AC Drive (VFD)',
    subtitle: 'Sensorless Vector Motor Speed Inverter',
    type: 'Automation',
    svg: `
      <rect x="200" y="90" width="200" height="260" rx="10" fill="#1E293B" stroke="#475569" stroke-width="3"/>
      <!-- Digital Operator Keypad -->
      <rect x="220" y="110" width="160" height="90" rx="6" fill="#0F172A" stroke="${CYAN}" stroke-width="2"/>
      <text x="300" y="150" fill="${CYAN}" font-family="monospace" font-size="24" font-weight="bold" text-anchor="middle">50.00 Hz</text>
      <!-- Speed Knob -->
      <circle cx="300" cy="240" r="28" fill="${NAVY}" stroke="${BLUE}" stroke-width="3"/>
      <circle cx="300" cy="225" r="4" fill="${ORANGE}"/>
      <!-- Cooling Fins / Vent -->
      <path d="M 220 290 L 380 290 M 220 305 L 380 305 M 220 320 L 380 320" stroke="#475569" stroke-width="2"/>
    `
  },
  'servo-drive.svg': {
    title: 'Precision Servo Drive',
    subtitle: 'Ultra-Fast Dynamic Motion Controller',
    type: 'Automation',
    svg: `
      <rect x="200" y="90" width="200" height="260" rx="10" fill="#0F172A" stroke="${BLUE}" stroke-width="3"/>
      <rect x="220" y="110" width="160" height="60" rx="4" fill="#1E293B"/>
      <text x="300" y="145" fill="#38BDF8" font-family="monospace" font-size="16" font-weight="bold" text-anchor="middle">POS: +120.45</text>
      <!-- Encoder and Power Ports -->
      <rect x="225" y="190" width="45" height="50" rx="4" fill="#334155" stroke="${CYAN}"/>
      <rect x="280" y="190" width="45" height="50" rx="4" fill="#334155" stroke="${CYAN}"/>
      <rect x="335" y="190" width="45" height="50" rx="4" fill="#334155" stroke="${CYAN}"/>
      <text x="300" y="280" fill="${ORANGE}" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle">ETHERCAT SERVO AMP</text>
    `
  },
  'ethernet-switch.svg': {
    title: 'Industrial Ethernet Switch',
    subtitle: 'DIN-Rail Rugged Redundant Switch',
    type: 'Automation',
    svg: `
      <rect x="200" y="90" width="200" height="260" rx="8" fill="#1E293B" stroke="#64748B" stroke-width="3"/>
      <rect x="215" y="105" width="170" height="40" rx="4" fill="${NAVY}"/>
      <text x="300" y="130" fill="#FFFFFF" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle">8-PORT GIGABIT</text>
      <!-- RJ45 Ports Matrix -->
      <g fill="#0F172A" stroke="#38BDF8" stroke-width="1.5">
        <rect x="225" y="160" width="30" height="25" rx="3"/><rect x="265" y="160" width="30" height="25" rx="3"/>
        <rect x="305" y="160" width="30" height="25" rx="3"/><rect x="345" y="160" width="30" height="25" rx="3"/>
        <rect x="225" y="200" width="30" height="25" rx="3"/><rect x="265" y="200" width="30" height="25" rx="3"/>
        <rect x="305" y="200" width="30" height="25" rx="3"/><rect x="345" y="200" width="30" height="25" rx="3"/>
      </g>
      <!-- Activity LEDs -->
      <circle cx="240" cy="152" r="2.5" fill="#22C55E"/><circle cx="280" cy="152" r="2.5" fill="#22C55E"/>
      <circle cx="320" cy="152" r="2.5" fill="#22C55E"/><circle cx="360" cy="152" r="2.5" fill="#22C55E"/>
    `
  },
  'timer.svg': {
    title: 'Industrial Electronic Timer',
    subtitle: 'Multi-Function Timing & Sequencing Relay',
    type: 'Automation',
    svg: `
      <rect x="230" y="90" width="140" height="260" rx="8" fill="#F8FAFC" stroke="#64748B" stroke-width="2"/>
      <rect x="245" y="110" width="110" height="60" rx="4" fill="${NAVY}"/>
      <circle cx="300" cy="210" r="32" fill="#E2E8F0" stroke="${BLUE}" stroke-width="2"/>
      <line x1="300" y1="210" x2="318" y2="195" stroke="#EF4444" stroke-width="3" stroke-linecap="round"/>
      <text x="300" y="145" fill="#FFFFFF" font-family="sans-serif" font-size="12" font-weight="bold" text-anchor="middle">0 - 60 SEC</text>
      <text x="300" y="275" fill="${CHARCOAL}" font-family="sans-serif" font-size="10" font-weight="bold" text-anchor="middle">MULTI-RANGE</text>
    `
  },
  'safety-relay.svg': {
    title: 'Industrial Safety Relay',
    subtitle: 'SIL 3 / Cat 4 Emergency Stop Supervisor',
    type: 'Automation',
    svg: `
      <rect x="210" y="90" width="180" height="260" rx="8" fill="#EF4444" stroke="#991B1B" stroke-width="3"/>
      <rect x="225" y="110" width="150" height="150" rx="6" fill="#FDE047"/>
      <text x="300" y="145" fill="#1E293B" font-family="sans-serif" font-size="13" font-weight="bold" text-anchor="middle">SAFETY MODULE</text>
      <circle cx="260" cy="180" r="5" fill="#22C55E"/>
      <circle cx="300" cy="180" r="5" fill="#22C55E"/>
      <circle cx="340" cy="180" r="5" fill="#22C55E"/>
      <text x="300" y="215" fill="#1E293B" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle">DUAL CHANNEL</text>
      <rect x="225" y="275" width="150" height="50" fill="#1E293B" rx="4"/>
      <text x="300" y="305" fill="#FFFFFF" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle">SIL 3 / PLe</text>
    `
  },
  'monitoring-relay.svg': {
    title: 'Voltage & Phase Monitoring Relay',
    subtitle: 'Line Symmetry, Phase Loss & Asymmetry Relay',
    type: 'Automation',
    svg: `
      <rect x="220" y="90" width="160" height="260" rx="8" fill="#F1F5F9" stroke="#64748B" stroke-width="2"/>
      <rect x="235" y="110" width="130" height="60" rx="4" fill="${NAVY}"/>
      <text x="300" y="145" fill="#FFFFFF" font-family="sans-serif" font-size="12" font-weight="bold" text-anchor="middle">3-PHASE LINE</text>
      <circle cx="300" cy="200" r="22" fill="#FFFFFF" stroke="${ORANGE}" stroke-width="2"/>
      <circle cx="300" cy="260" r="22" fill="#FFFFFF" stroke="${CYAN}" stroke-width="2"/>
      <text x="300" y="310" fill="${CHARCOAL}" font-family="sans-serif" font-size="10" font-weight="bold" text-anchor="middle">Umin / Umax TRMS</text>
    `
  },

  // Motors & Power
  'electric-motor.svg': {
    title: 'Industrial Electric Motor',
    subtitle: 'Heavy-Duty 3-Phase Induction Motor (IE3)',
    type: 'Motors & Power',
    svg: `
      <!-- Motor Body Cylindrical Casing -->
      <rect x="180" y="140" width="200" height="150" rx="16" fill="${NAVY}" stroke="#334155" stroke-width="3"/>
      <!-- Cooling Ribs / Fins -->
      <path d="M 200 130 L 200 300 M 230 130 L 230 300 M 260 130 L 260 300 M 290 130 L 290 300 M 320 130 L 320 300 M 350 130 L 350 300" stroke="#0284C7" stroke-width="3"/>
      <!-- Terminal Box on Top -->
      <rect x="240" y="100" width="80" height="45" rx="4" fill="${CHARCOAL}" stroke="${ORANGE}" stroke-width="2"/>
      <!-- Front Flange / Shaft -->
      <rect x="380" y="195" width="60" height="35" rx="3" fill="#94A3B8" stroke="#475569" stroke-width="2"/>
      <!-- Motor Base Mounting Feet -->
      <rect x="190" y="285" width="45" height="25" fill="#334155" rx="3"/>
      <rect x="325" y="285" width="45" height="25" fill="#334155" rx="3"/>
      <!-- Rear Fan Cowl -->
      <path d="M 180 150 Q 150 215 180 280 Z" fill="#475569"/>
    `
  },
  'motor-pump.svg': {
    title: 'Motor with Pump Assembly',
    subtitle: 'Coupled Centrifugal High-Head Pump System',
    type: 'Motors & Power',
    svg: `
      <!-- Motor Unit Left -->
      <rect x="160" y="150" width="140" height="130" rx="10" fill="${NAVY}"/>
      <!-- Coupling Intermediate -->
      <rect x="300" y="180" width="35" height="70" fill="#475569"/>
      <!-- Volute Casing Right -->
      <circle cx="380" cy="215" r="55" fill="${CHARCOAL}" stroke="${CYAN}" stroke-width="3"/>
      <!-- Discharge Nozzle Top -->
      <rect x="365" y="115" width="30" height="50" fill="#334155"/>
      <rect x="355" y="110" width="50" height="12" fill="${BLUE}" rx="2"/>
      <!-- Base Plate -->
      <rect x="140" y="280" width="310" height="25" rx="4" fill="${ORANGE}"/>
    `
  },
  'generator.svg': {
    title: 'Diesel Generator Set (DG Set)',
    subtitle: 'Acoustic Soundproof Canopy Silent Genset',
    type: 'Motors & Power',
    svg: `
      <!-- Heavy Silent Canopy Enclosure -->
      <rect x="160" y="110" width="280" height="210" rx="14" fill="${CHARCOAL}" stroke="#475569" stroke-width="3"/>
      <!-- Louvered Air Vents -->
      <g stroke="#64748B" stroke-width="3">
        <line x1="190" y1="150" x2="250" y2="150"/>
        <line x1="190" y1="170" x2="250" y2="170"/>
        <line x1="190" y1="190" x2="250" y2="190"/>
        <line x1="190" y1="210" x2="250" y2="210"/>
      </g>
      <!-- AMF Control Panel Window -->
      <rect x="290" y="140" width="120" height="90" rx="6" fill="#0F172A" stroke="${CYAN}" stroke-width="2"/>
      <text x="350" y="170" fill="${CYAN}" font-family="monospace" font-size="12" font-weight="bold" text-anchor="middle">AMF CONTROL</text>
      <circle cx="330" cy="200" r="5" fill="#22C55E"/>
      <circle cx="370" cy="200" r="5" fill="${ORANGE}"/>
      <!-- Heavy Base Skid -->
      <rect x="140" y="315" width="320" height="25" rx="4" fill="${NAVY}"/>
    `
  },
  'cooling-fan.svg': {
    title: 'Industrial Cooling Fan',
    subtitle: 'High CFM Enclosure Exhaust Ventilation Fan',
    type: 'Motors & Power',
    svg: `
      <rect x="180" y="90" width="240" height="240" rx="16" fill="#1E293B" stroke="#475569" stroke-width="3"/>
      <!-- Fan Circular Guard -->
      <circle cx="300" cy="210" r="95" fill="#0F172A" stroke="${CYAN}" stroke-width="3"/>
      <!-- Fan Blades -->
      <path d="M 300 210 Q 340 140 370 180 Z" fill="${BLUE}"/>
      <path d="M 300 210 Q 370 250 330 280 Z" fill="${BLUE}"/>
      <path d="M 300 210 Q 230 270 230 220 Z" fill="${BLUE}"/>
      <path d="M 300 210 Q 240 140 280 130 Z" fill="${BLUE}"/>
      <!-- Center Hub -->
      <circle cx="300" cy="210" r="30" fill="${NAVY}" stroke="${ORANGE}" stroke-width="3"/>
    `
  },

  // Measurement & Sensing
  'digital-meter.svg': {
    title: 'Multi-Function Digital Panel Meter',
    subtitle: 'Precision V / A / Hz / Power Factor Meter',
    type: 'Measurement',
    svg: `
      <rect x="175" y="90" width="250" height="250" rx="10" fill="${CHARCOAL}" stroke="#475569" stroke-width="4"/>
      <!-- Display Bezel -->
      <rect x="195" y="110" width="210" height="150" rx="6" fill="#0F172A" stroke="${CYAN}" stroke-width="2"/>
      <!-- 3 Row Digital Readings -->
      <text x="215" y="145" fill="#EF4444" font-family="monospace" font-size="20" font-weight="bold">V:  415.2 V</text>
      <text x="215" y="185" fill="#FACC15" font-family="monospace" font-size="20" font-weight="bold">A:  248.6 A</text>
      <text x="215" y="225" fill="#38BDF8" font-family="monospace" font-size="20" font-weight="bold">PF: 0.985</text>
      <!-- Keypad Buttons -->
      <circle cx="230" cy="295" r="14" fill="#334155" stroke="#94A3B8"/>
      <circle cx="280" cy="295" r="14" fill="#334155" stroke="#94A3B8"/>
      <circle cx="330" cy="295" r="14" fill="#334155" stroke="#94A3B8"/>
      <circle cx="380" cy="295" r="14" fill="${ORANGE}"/>
    `
  },
  'electric-sensor.svg': {
    title: 'Industrial Electric Proximity Sensor',
    subtitle: 'M18 Shielded Inductive Metal Detector',
    type: 'Measurement',
    svg: `
      <!-- Threaded Sensor Body -->
      <rect x="180" y="185" width="200" height="60" rx="4" fill="#CBD5E1" stroke="#64748B" stroke-width="2"/>
      <!-- Thread ridges -->
      <path d="M 210 185 L 210 245 M 230 185 L 230 245 M 250 185 L 250 245 M 270 185 L 270 245 M 290 185 L 290 245 M 310 185 L 310 245 M 330 185 L 330 245" stroke="#94A3B8" stroke-width="2"/>
      <!-- Sensing Face Blue Front -->
      <rect x="380" y="185" width="35" height="60" rx="3" fill="${BLUE}"/>
      <!-- Output LED Indicator -->
      <circle cx="200" cy="215" r="8" fill="${ORANGE}"/>
      <!-- Cable Output Tail -->
      <path d="M 180 215 Q 130 215 110 280" fill="none" stroke="${CHARCOAL}" stroke-width="12" stroke-linecap="round"/>
    `
  },
  'pressure-switch.svg': {
    title: 'Industrial Pressure Switch',
    subtitle: 'Adjustable Pneumatic & Hydraulic Pressure Trip',
    type: 'Measurement',
    svg: `
      <!-- Housing -->
      <rect x="200" y="90" width="200" height="200" rx="8" fill="${NAVY}" stroke="#334155" stroke-width="3"/>
      <!-- Transparent Scale Window -->
      <rect x="225" y="115" width="150" height="80" rx="4" fill="#0F172A" stroke="${CYAN}"/>
      <line x1="240" y1="155" x2="360" y2="155" stroke="#64748B" stroke-width="2"/>
      <line x1="270" y1="130" x2="270" y2="180" stroke="${ORANGE}" stroke-width="3"/>
      <text x="300" y="175" fill="#38BDF8" font-family="monospace" font-size="12">12.5 BAR</text>
      <!-- Bottom Threaded Port Connection -->
      <rect x="275" y="290" width="50" height="50" fill="#CBD5E1" stroke="#64748B" stroke-width="2"/>
      <path d="M 275 305 L 325 305 M 275 320 L 325 320" stroke="#94A3B8" stroke-width="2"/>
    `
  },
  'pressure-regulator.svg': {
    title: 'Industrial Pressure Regulator',
    subtitle: 'Precision Compressed Air FRL Regulator',
    type: 'Measurement',
    svg: `
      <!-- Regulator Body Die-Cast -->
      <rect x="210" y="160" width="180" height="150" rx="6" fill="#64748B" stroke="#334155" stroke-width="3"/>
      <!-- Integrated Dial Gauge -->
      <circle cx="300" cy="120" r="50" fill="#FFFFFF" stroke="${NAVY}" stroke-width="4"/>
      <circle cx="300" cy="120" r="3" fill="#000000"/>
      <line x1="300" y1="120" x2="325" y2="100" stroke="#EF4444" stroke-width="3" stroke-linecap="round"/>
      <text x="300" y="145" fill="${CHARCOAL}" font-family="sans-serif" font-size="9" font-weight="bold" text-anchor="middle">0 - 16 BAR</text>
      <!-- Adjusting Knob Top -->
      <rect x="275" y="45" width="50" height="40" rx="4" fill="${NAVY}" stroke="${ORANGE}" stroke-width="2"/>
    `
  },
  'solenoid-valve.svg': {
    title: 'Industrial Solenoid Valve',
    subtitle: 'Direct-Acting 2/2-Way Fluid & Gas Valve',
    type: 'Measurement',
    svg: `
      <!-- Brass Valve Body Bottom -->
      <rect x="180" y="240" width="240" height="90" rx="8" fill="#F59E0B" stroke="#B45309" stroke-width="3"/>
      <circle cx="210" cy="285" r="22" fill="#D97706"/>
      <circle cx="390" cy="285" r="22" fill="#D97706"/>
      <!-- Solenoid Coil Top -->
      <rect x="235" y="100" width="130" height="140" rx="8" fill="${CHARCOAL}" stroke="${BLUE}" stroke-width="3"/>
      <rect x="250" y="120" width="100" height="50" rx="4" fill="${NAVY}"/>
      <text x="300" y="150" fill="#FFFFFF" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle">24V DC 15W</text>
      <!-- DIN Connector -->
      <rect x="270" y="70" width="60" height="30" rx="4" fill="#1E293B"/>
    `
  }
};

// Generate Categories SVGs
const categoryTemplates = {
  'switchgear-protection.svg': {
    title: 'Switchgear & Protection',
    subtitle: 'Circuit Breakers, Contactors & Switchboards',
    type: 'Category',
    svg: productTemplates['air-circuit-breaker.svg'].svg
  },
  'automation-control.svg': {
    title: 'Automation & Control',
    subtitle: 'PLCs, HMIs, AC Inverters & Industrial Relays',
    type: 'Category',
    svg: productTemplates['plc.svg'].svg
  },
  'motors-power.svg': {
    title: 'Motors & Power',
    subtitle: '3-Phase Induction Motors, Pumps & Generators',
    type: 'Category',
    svg: productTemplates['electric-motor.svg'].svg
  },
  'measurement-sensing.svg': {
    title: 'Measurement & Sensing',
    subtitle: 'Digital Meters, Proximity Sensors & Valves',
    type: 'Category',
    svg: productTemplates['digital-meter.svg'].svg
  }
};

// Generate Industries SVGs
const industryTemplates = {
  'manufacturing.svg': {
    title: 'Manufacturing Industries',
    subtitle: 'Heavy Machinery & Automated Assembly Lines',
    type: 'Industry',
    svg: `
      <rect x="160" y="110" width="280" height="210" rx="10" fill="${NAVY}"/>
      <path d="M 180 250 L 220 180 L 260 250 L 300 180 L 340 250 L 380 180 L 420 250" stroke="${ORANGE}" stroke-width="4" fill="none"/>
      <circle cx="240" cy="150" r="18" fill="${CYAN}"/>
      <circle cx="340" cy="150" r="18" fill="${CYAN}"/>
    `
  },
  'automation.svg': {
    title: 'Industrial Automation',
    subtitle: 'Robotics & Intelligent PLC Architectures',
    type: 'Industry',
    svg: `
      <rect x="180" y="110" width="240" height="200" rx="12" fill="${CHARCOAL}" stroke="${CYAN}" stroke-width="3"/>
      <circle cx="300" cy="190" r="50" fill="${NAVY}" stroke="${ORANGE}" stroke-width="4"/>
      <path d="M 300 140 L 300 240 M 250 190 L 350 190" stroke="#FFFFFF" stroke-width="3"/>
    `
  },
  'electrical.svg': {
    title: 'Electrical Engineering',
    subtitle: 'Substations, Switchboards & Power Distribution',
    type: 'Industry',
    svg: `
      <rect x="170" y="110" width="260" height="210" rx="8" fill="${NAVY}"/>
      <path d="M 310 130 L 270 210 L 310 210 L 280 290" stroke="${ORANGE}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    `
  },
  'machinery.svg': {
    title: 'Machinery & Equipment',
    subtitle: 'OEM Machine Builders, CNC & Material Handling',
    type: 'Industry',
    svg: `
      <circle cx="260" cy="200" r="60" fill="${CHARCOAL}" stroke="${BLUE}" stroke-width="6"/>
      <circle cx="340" cy="240" r="40" fill="${NAVY}" stroke="${CYAN}" stroke-width="5"/>
      <circle cx="260" cy="200" r="20" fill="${ORANGE}"/>
    `
  },
  'infrastructure.svg': {
    title: 'Commercial Infrastructure',
    subtitle: 'Data Centers, Hospitals & Commercial Hubs',
    type: 'Industry',
    svg: `
      <rect x="190" y="130" width="90" height="190" fill="${NAVY}"/>
      <rect x="300" y="100" width="110" height="220" fill="${CHARCOAL}"/>
      <g fill="${CYAN}">
        <rect x="210" y="150" width="18" height="18"/><rect x="245" y="150" width="18" height="18"/>
        <rect x="210" y="190" width="18" height="18"/><rect x="245" y="190" width="18" height="18"/>
        <rect x="320" y="130" width="22" height="22"/><rect x="365" y="130" width="22" height="22"/>
        <rect x="320" y="170" width="22" height="22"/><rect x="365" y="170" width="22" height="22"/>
      </g>
    `
  },
  'energy.svg': {
    title: 'Power & Energy',
    subtitle: 'Grid Infrastructure, DG Synchronizing & Renewables',
    type: 'Industry',
    svg: `
      <rect x="170" y="110" width="260" height="200" rx="10" fill="${NAVY}"/>
      <circle cx="300" cy="210" r="60" fill="none" stroke="${CYAN}" stroke-width="4" stroke-dasharray="10 6"/>
      <path d="M 300 160 L 300 260 M 250 210 L 350 210" stroke="${ORANGE}" stroke-width="4"/>
    `
  }
};

// Generate Hero Visual
const heroSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="100%" height="100%">
  <defs>
    <linearGradient id="heroBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#102D50" />
      <stop offset="50%" stop-color="#0F172A" />
      <stop offset="100%" stop-color="#202B3A" />
    </linearGradient>
    <linearGradient id="cyanLine" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#087EBB" />
      <stop offset="100%" stop-color="#079BCB" />
    </linearGradient>
    <pattern id="dotGrid" width="30" height="30" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.5" fill="#38BDF8" opacity="0.15" />
    </pattern>
  </defs>

  <rect width="800" height="600" rx="20" fill="url(#heroBg)" />
  <rect width="800" height="600" rx="20" fill="url(#dotGrid)" />

  <!-- Industrial High Tech Control Console Frame -->
  <rect x="60" y="50" width="680" height="500" rx="16" fill="none" stroke="#1E293B" stroke-width="2" />
  
  <!-- Glowing Circuit Traces -->
  <path d="M 60 200 L 220 200 L 260 260 L 520 260 L 580 180 L 740 180" fill="none" stroke="url(#cyanLine)" stroke-width="3" opacity="0.8" />
  <path d="M 60 400 L 280 400 L 330 340 L 600 340 L 650 420 L 740 420" fill="none" stroke="${ORANGE}" stroke-width="2" opacity="0.7" stroke-dasharray="8 6" />

  <!-- 3D Heavy Enclosure / Main Switchgear Unit -->
  <g transform="translate(100, 110)">
    <rect x="0" y="0" width="220" height="340" rx="10" fill="#0F172A" stroke="#334155" stroke-width="3"/>
    <rect x="15" y="20" width="190" height="70" rx="6" fill="${NAVY}"/>
    <text x="110" y="50" fill="#38BDF8" font-family="monospace" font-size="13" font-weight="bold" text-anchor="middle">AIR CIRCUIT BREAKER</text>
    <text x="110" y="70" fill="#F8FAFC" font-family="sans-serif" font-size="10" text-anchor="middle">1600A 415V MAIN INCOMER</text>
    
    <!-- Breaker Status -->
    <rect x="30" y="110" width="65" height="40" rx="4" fill="#22C55E"/>
    <text x="62" y="135" fill="#FFFFFF" font-family="sans-serif" font-size="12" font-weight="bold" text-anchor="middle">CLOSED</text>
    <rect x="125" y="110" width="65" height="40" rx="4" fill="#334155"/>
    <text x="157" y="135" fill="#94A3B8" font-family="sans-serif" font-size="12" font-weight="bold" text-anchor="middle">TRIP</text>

    <!-- Metering Screen -->
    <rect x="25" y="175" width="170" height="90" rx="6" fill="#020617" stroke="${CYAN}"/>
    <text x="35" y="205" fill="#38BDF8" font-family="monospace" font-size="14" font-weight="bold">L1: 416.4 V</text>
    <text x="35" y="225" fill="#38BDF8" font-family="monospace" font-size="14" font-weight="bold">L2: 415.8 V</text>
    <text x="35" y="245" fill="#38BDF8" font-family="monospace" font-size="14" font-weight="bold">L3: 416.1 V</text>
    
    <path d="M 20 300 L 200 300" stroke="${ORANGE}" stroke-width="4"/>
  </g>

  <!-- Central PLC & Drive Center -->
  <g transform="translate(350, 110)">
    <rect x="0" y="0" width="350" height="340" rx="10" fill="#0B132B" stroke="#1E293B" stroke-width="3"/>
    
    <!-- PLC Rack -->
    <rect x="20" y="20" width="140" height="150" rx="6" fill="${NAVY}"/>
    <text x="90" y="45" fill="#FFFFFF" font-family="sans-serif" font-size="12" font-weight="bold" text-anchor="middle">PLC AUTOMATION</text>
    <circle cx="45" cy="70" r="5" fill="#22C55E"/>
    <circle cx="70" cy="70" r="5" fill="#22C55E"/>
    <circle cx="95" cy="70" r="5" fill="${ORANGE}"/>
    <circle cx="120" cy="70" r="5" fill="#22C55E"/>
    
    <!-- VFD Drive -->
    <rect x="180" y="20" width="145" height="150" rx="6" fill="#1C2541" stroke="${BLUE}"/>
    <text x="252" y="45" fill="${CYAN}" font-family="monospace" font-size="11" font-weight="bold" text-anchor="middle">VFD INVERTER</text>
    <circle cx="252" cy="95" r="30" fill="#0B132B" stroke="${ORANGE}" stroke-width="3"/>
    <text x="252" y="100" fill="#FFFFFF" font-family="monospace" font-size="12" text-anchor="middle">50 Hz</text>

    <!-- Industrial Motor Symbol Bottom -->
    <rect x="20" y="190" width="305" height="125" rx="8" fill="#102D50" stroke="#334155"/>
    <text x="40" y="220" fill="#FFFFFF" font-family="sans-serif" font-size="14" font-weight="bold">3-PHASE HEAVY MOTOR & MACHINERY</text>
    <text x="40" y="245" fill="#94A3B8" font-family="sans-serif" font-size="11">IE3 High-Efficiency Premium Industrial Induction Motor</text>
    <rect x="40" y="265" width="120" height="28" rx="4" fill="${ORANGE}"/>
    <text x="100" y="283" fill="#FFFFFF" font-family="sans-serif" font-size="10" font-weight="bold" text-anchor="middle">ACTIVE TELEMETRY</text>
    <rect x="175" y="265" width="120" height="28" rx="4" fill="${BLUE}"/>
    <text x="235" y="283" fill="#FFFFFF" font-family="sans-serif" font-size="10" font-weight="bold" text-anchor="middle">WHATSAPP QUOTE</text>
  </g>

  <!-- Brand Signature Floating Card -->
  <g transform="translate(180, 480)">
    <rect x="0" y="0" width="440" height="50" rx="25" fill="#0F172A" stroke="${CYAN}" stroke-width="2"/>
    <circle cx="25" cy="25" r="8" fill="${ORANGE}"/>
    <text x="220" y="31" fill="#FFFFFF" font-family="sans-serif" font-size="13" font-weight="bold" letter-spacing="1" text-anchor="middle">HONESTVOLT — AUTOMATION &amp; MACHINERY</text>
  </g>
</svg>`;

// Write all assets
console.log('Generating industrial SVG assets...');

// Product SVGs
ensureDir(path.join(publicDir, 'products'));
for (const [filename, data] of Object.entries(productTemplates)) {
  const content = generateSvgTemplate(data.title, data.subtitle, data.type, data.svg);
  fs.writeFileSync(path.join(publicDir, 'products', filename), content, 'utf8');
}

// Category SVGs
ensureDir(path.join(publicDir, 'categories'));
for (const [filename, data] of Object.entries(categoryTemplates)) {
  const content = generateSvgTemplate(data.title, data.subtitle, data.type, data.svg);
  fs.writeFileSync(path.join(publicDir, 'categories', filename), content, 'utf8');
}

// Industry SVGs
ensureDir(path.join(publicDir, 'industries'));
for (const [filename, data] of Object.entries(industryTemplates)) {
  const content = generateSvgTemplate(data.title, data.subtitle, data.type, data.svg);
  fs.writeFileSync(path.join(publicDir, 'industries', filename), content, 'utf8');
}

// Hero SVG
ensureDir(path.join(publicDir, 'hero'));
fs.writeFileSync(path.join(publicDir, 'hero', 'hero-industrial.svg'), heroSvg, 'utf8');

console.log('All industrial visual assets generated successfully!');
