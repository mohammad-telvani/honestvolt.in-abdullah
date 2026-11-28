// src/data/categories.js
// Product categories configuration matching reference materials

export const categories = [
  {
    id: "switchgear-protection",
    name: "Switchgear & Protection",
    slug: "switchgear-protection",
    shortDescription: "Complete switchgear, circuit breakers, protective relays, and industrial distribution boards.",
    productCount: 11,
    icon: "ShieldAlert",
    image: "/images/categories/switchgear-protection.jpg",
    keyProducts: [
      "Air Circuit Breaker (ACB)",
      "M.C.B",
      "M.C.C.B",
      "MPCB",
      "Main Switch",
      "Fuse Disconnector Switch",
      "Change Over",
      "Contactor",
      "Overload Relay",
      "VCB Panel",
      "Panel Board"
    ]
  },
  {
    id: "automation-control",
    name: "Automation & Control",
    slug: "automation-control",
    shortDescription: "Intelligent industrial controllers, HMIs, variable speed AC/Servo drives, and networking switches.",
    productCount: 9,
    icon: "Cpu",
    image: "/images/categories/automation-control.svg",
    keyProducts: [
      "PLC",
      "HMI",
      "Module",
      "AC Drive",
      "Servo Drive",
      "Ethernet Switch",
      "Timer",
      "Safety Relay",
      "Monitoring Relay"
    ]
  },
  {
    id: "motors-power",
    name: "Motors & Power",
    slug: "motors-power",
    shortDescription: "Heavy-duty 3-phase electric motors, motor pump sets, diesel generators, and industrial ventilation.",
    productCount: 4,
    icon: "Zap",
    image: "/images/categories/motors-power.svg",
    keyProducts: [
      "Motor",
      "Motor with Pump",
      "Diesel Generator (DG Set)",
      "Cooling Fan"
    ]
  },
  {
    id: "measurement-sensing",
    name: "Measurement & Sensing",
    slug: "measurement-sensing",
    shortDescription: "Precision electrical panel meters, industrial sensors, pressure switches, regulators, and solenoid valves.",
    productCount: 5,
    icon: "Gauge",
    image: "/images/categories/measurement-sensing.svg",
    keyProducts: [
      "Digital Meter",
      "Electric Sensor",
      "Pressure Switch",
      "Pressure Regulator",
      "Solenoid Valve"
    ]
  }
];

export default categories;
