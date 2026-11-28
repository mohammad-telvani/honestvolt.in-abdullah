// src/data/products.js
// Complete catalogue of HONESTVOLT industrial automation and electrical products

export const products = [
  // ==========================================
  // CATEGORY 1: SWITCHGEAR & PROTECTION (11 Products)
  // ==========================================
  {
    id: "air-circuit-breaker-acb",
    name: "Air Circuit Breaker (ACB)",
    slug: "air-circuit-breaker-acb",
    category: "switchgear-protection",
    categoryName: "Switchgear & Protection",
    image: "/images/products/air-circuit-breaker.jpg",
    featured: true,
    shortDescription: "High-capacity air circuit breakers engineered for low-voltage power distribution protection and main incomers.",
    description: "Air Circuit Breakers (ACBs) provide robust overcurrent, short-circuit, and ground fault protection for main low-voltage power distribution switchboards. Designed for continuous industrial duty in manufacturing plants, substations, and critical infrastructure installations.",
    features: [
      "Fixed and draw-out execution options",
      "Microprocessor-based trip units for selective coordination",
      "Manual and motorized charging mechanisms",
      "Comprehensive auxiliary contact and interlocking options",
      "Engineered for high breaking capacity and short-time withstand"
    ],
    specificationsMessage: "Contact our team for detailed technical specifications.",
    specifications: [
      { label: "Product Type", value: "Air Circuit Breaker (ACB)" },
      { label: "Application", value: "Main Incomer / Power Distribution Protection" },
      { label: "Execution Options", value: "Draw-out / Fixed mounting" },
      { label: "Poles Available", value: "3 Pole / 4 Pole" },
      { label: "Quotation Details", value: "Available upon WhatsApp enquiry with required ratings" }
    ],
    relatedProducts: ["mccb-molded-case-circuit-breaker", "industrial-contactor", "vcb-panel", "panel-board"]
  },
  {
    id: "mcb-miniature-circuit-breaker",
    name: "M.C.B (Miniature Circuit Breaker)",
    slug: "mcb-miniature-circuit-breaker",
    category: "switchgear-protection",
    categoryName: "Switchgear & Protection",
    image: "/images/products/mcb.jpg",
    featured: false,
    shortDescription: "Precision miniature circuit breakers for branch circuit protection against overload and short circuits.",
    description: "Miniature Circuit Breakers (MCBs) protect wiring installations, machinery sub-circuits, and control panels against thermal overload and electromagnetic short-circuit conditions.",
    features: [
      "Available in Single Pole (1P), 2P, 3P, and 4P configurations",
      "B, C, and D tripping curve characteristics for diverse industrial loads",
      "DIN-rail mounting with positive contact indicator",
      "High breaking capacity for industrial control panels"
    ],
    specificationsMessage: "Contact our team for detailed technical specifications.",
    specifications: [
      { label: "Product Type", value: "Miniature Circuit Breaker (MCB)" },
      { label: "Mounting", value: "Standard 35mm DIN Rail" },
      { label: "Configuration", value: "1P, 2P, 3P, 4P" },
      { label: "Curve Types", value: "B / C / D Curves" }
    ],
    relatedProducts: ["mccb-molded-case-circuit-breaker", "mpcb-motor-protection-circuit-breaker", "main-switch"]
  },
  {
    id: "mccb-molded-case-circuit-breaker",
    name: "M.C.C.B (Molded Case Circuit Breaker)",
    slug: "mccb-molded-case-circuit-breaker",
    category: "switchgear-protection",
    categoryName: "Switchgear & Protection",
    image: "/images/products/mccb.jpg",
    featured: false,
    shortDescription: "Heavy-duty molded case circuit breakers for feeder protection, motor feeders, and distribution panels.",
    description: "Molded Case Circuit Breakers (MCCBs) deliver reliable switching and thermal-magnetic or electronic trip protection across industrial distribution networks and machinery control panels.",
    features: [
      "Thermal-magnetic and electronic trip unit selections",
      "Adjustable overload and instantaneous trip settings",
      "Wide range of rotary handles, motor operators, and shunt trips",
      "High breaking capacity suitable for demanding fault levels"
    ],
    specificationsMessage: "Contact our team for detailed technical specifications.",
    specifications: [
      { label: "Product Type", value: "Molded Case Circuit Breaker (MCCB)" },
      { label: "Poles", value: "3 Pole / 4 Pole" },
      { label: "Trip Unit Options", value: "Thermal-Magnetic / Electronic" },
      { label: "Application", value: "Feeder & Motor Distribution Protection" }
    ],
    relatedProducts: ["air-circuit-breaker-acb", "mpcb-motor-protection-circuit-breaker", "industrial-contactor"]
  },
  {
    id: "mpcb-motor-protection-circuit-breaker",
    name: "MPCB (Motor Protection Circuit Breaker)",
    slug: "mpcb-motor-protection-circuit-breaker",
    category: "switchgear-protection",
    categoryName: "Switchgear & Protection",
    image: "/images/products/mpcb.svg",
    featured: true,
    shortDescription: "Specialized motor starter circuit breakers providing integrated short-circuit, overload, and phase-failure protection.",
    description: "Motor Protection Circuit Breakers (MPCBs) integrate isolation, manual switching, short-circuit protection, and adjustable bimetallic thermal overload protection into a compact DIN-rail unit.",
    features: [
      "Integrated thermal and magnetic release",
      "Phase-loss sensitivity protection",
      "Adjustable current setting dials for precise motor full-load matching",
      "Rotary or push-button operator with lockable off-position"
    ],
    specificationsMessage: "Contact our team for detailed technical specifications.",
    specifications: [
      { label: "Product Type", value: "Motor Protection Circuit Breaker (MPCB)" },
      { label: "Protection", value: "Overload, Short Circuit, Phase Failure" },
      { label: "Mounting", value: "DIN Rail / Panel Mount" },
      { label: "Standard", value: "Industrial Motor Duty" }
    ],
    relatedProducts: ["industrial-contactor", "overload-relay", "industrial-electric-motor"]
  },
  {
    id: "main-switch",
    name: "Main Switch",
    slug: "main-switch",
    category: "switchgear-protection",
    categoryName: "Switchgear & Protection",
    image: "/images/products/main-switch.svg",
    featured: false,
    shortDescription: "Robust industrial main isolating switches for incoming power isolation and machinery safety disconnect.",
    description: "Heavy-duty main switches provide safe and reliable galvanic isolation of industrial power panels and machinery, ensuring maintenance personnel can lock out electrical hazards.",
    features: [
      "Positive break indication and padlockable handle in OFF position",
      "Available in sheet steel or polycarbonate enclosures",
      "High making and breaking capacities for inductive loads",
      "Front door mounting or base mounting with door coupling"
    ],
    specificationsMessage: "Contact our team for detailed technical specifications.",
    specifications: [
      { label: "Product Type", value: "Main Isolator Switch" },
      { label: "Poles", value: "TPN / 4 Pole" },
      { label: "Enclosure", value: "Panel Door / Base Mounting / Enclosed" }
    ],
    relatedProducts: ["fuse-disconnector-switch", "change-over-switch", "panel-board"]
  },
  {
    id: "fuse-disconnector-switch",
    name: "Fuse Disconnector Switch",
    slug: "fuse-disconnector-switch",
    category: "switchgear-protection",
    categoryName: "Switchgear & Protection",
    image: "/images/products/fuse-disconnector.svg",
    featured: false,
    shortDescription: "Switch disconnector fuse units delivering high breaking capacity and visible isolation for power circuits.",
    description: "Switch Disconnector Fuses combine load-break switching with high-rupturing-capacity (HRC) fuse protection for electrical distribution systems requiring high fault clearance.",
    features: [
      "Double break contacts per phase",
      "Accommodates DIN or BS type HRC fuse links",
      "Interlocked operating handle prevents door opening when ON",
      "High short-circuit withstand capability"
    ],
    specificationsMessage: "Contact our team for detailed technical specifications.",
    specifications: [
      { label: "Product Type", value: "Switch Disconnector Fuse (SDF)" },
      { label: "Fuse Compatibility", value: "HRC Fuse Links" },
      { label: "Poles", value: "3 Pole / 4 Pole" }
    ],
    relatedProducts: ["main-switch", "change-over-switch", "mccb-molded-case-circuit-breaker"]
  },
  {
    id: "change-over-switch",
    name: "Change Over Switch",
    slug: "change-over-switch",
    category: "switchgear-protection",
    categoryName: "Switchgear & Protection",
    image: "/images/products/change-over.svg",
    featured: true,
    shortDescription: "Manual and motorized transfer switches for seamless changeover between utility grid and generator power.",
    description: "Industrial Change Over Switches enable safe, reliable transfer of electrical loads between two power sources, such as mains and backup diesel generator sets, preventing backfeeding.",
    features: [
      "Available in Manual and Automatic / Motorized variants",
      "Break-before-make contact sequencing to prevent parallel sourcing",
      "High mechanical and electrical endurance",
      "Clear position indicators (Source 1 - OFF - Source 2)"
    ],
    specificationsMessage: "Contact our team for detailed technical specifications.",
    specifications: [
      { label: "Product Type", value: "Change Over / Transfer Switch" },
      { label: "Operation", value: "Manual / Motorized / Automatic" },
      { label: "Poles", value: "4 Pole (3 Phase + Neutral)" },
      { label: "Application", value: "Mains / DG Set Transfer" }
    ],
    relatedProducts: ["diesel-generator-dg-set", "main-switch", "panel-board"]
  },
  {
    id: "industrial-contactor",
    name: "Industrial Contactor",
    slug: "industrial-contactor",
    category: "switchgear-protection",
    categoryName: "Switchgear & Protection",
    image: "/images/products/contactor.svg",
    featured: true,
    shortDescription: "Heavy-duty electromagnetic contactors for motor starting, capacitor switching, and automated load control.",
    description: "Engineered for millions of switching cycles in severe industrial environments. Industrial contactors handle motor control circuits (AC-3 duty), resistive heating elements, and automated power switching.",
    features: [
      "Optimized for frequent switching in harsh industrial conditions",
      "Wide coil operating voltages (24VDC, 110VAC, 230VAC, 415VAC)",
      "Built-in auxiliary contacts with snap-on accessory blocks",
      "Direct mounting with thermal overload relays"
    ],
    specificationsMessage: "Contact our team for detailed technical specifications.",
    specifications: [
      { label: "Product Type", value: "Industrial Electromagnetic Contactor" },
      { label: "Utilization Category", value: "AC-1 / AC-3 / AC-4 Duty" },
      { label: "Coil Voltages", value: "24V, 110V, 230V, 415V (AC/DC)" },
      { label: "Mounting", value: "DIN Rail / Screw Mount" }
    ],
    relatedProducts: ["overload-relay", "mpcb-motor-protection-circuit-breaker", "industrial-electric-motor"]
  },
  {
    id: "overload-relay",
    name: "Overload Relay",
    slug: "overload-relay",
    category: "switchgear-protection",
    categoryName: "Switchgear & Protection",
    image: "/images/products/overload-relay.jpg",
    featured: false,
    shortDescription: "Thermal bimetallic and electronic overload relays for reliable motor thermal protection.",
    description: "Overload Relays safeguard electric motors against overheating resulting from mechanical overload, prolonged starting times, or phase unbalance in industrial machinery.",
    features: [
      "Direct plug-in mounting onto matching contactors",
      "Differential phase-failure protection mechanism",
      "Selectable manual or automatic reset modes",
      "Ambient temperature compensation"
    ],
    specificationsMessage: "Contact our team for detailed technical specifications.",
    specifications: [
      { label: "Product Type", value: "Thermal / Electronic Overload Relay" },
      { label: "Protection", value: "Thermal Overload & Phase Failure" },
      { label: "Mounting", value: "Direct Contactor Mount / Standalone Base" }
    ],
    relatedProducts: ["industrial-contactor", "mpcb-motor-protection-circuit-breaker", "industrial-electric-motor"]
  },
  {
    id: "vcb-panel",
    name: "VCB Panel (Vacuum Circuit Breaker Panel)",
    slug: "vcb-panel",
    category: "switchgear-protection",
    categoryName: "Switchgear & Protection",
    image: "/images/products/vcb-panel.jpg",
    featured: false,
    shortDescription: "Medium voltage vacuum circuit breaker panels engineered for industrial substations and power plants.",
    description: "Vacuum Circuit Breaker (VCB) Panels provide advanced medium-voltage switching and fault interruption using vacuum interrupters, ensuring safety, low maintenance, and long service life.",
    features: [
      "High dielectric strength vacuum interrupters",
      "Fully compartmentalized metal-clad structure",
      "Comprehensive mechanical and electrical safety interlocks",
      "Compatible with digital numerical protection relays"
    ],
    specificationsMessage: "Contact our team for detailed technical specifications.",
    specifications: [
      { label: "Product Type", value: "Vacuum Circuit Breaker (VCB) Panel" },
      { label: "Application", value: "Medium Voltage Power Distribution / Substation" },
      { label: "Enclosure", value: "Metal Clad / Floor Mounted" }
    ],
    relatedProducts: ["air-circuit-breaker-acb", "panel-board", "digital-panel-meter"]
  },
  {
    id: "panel-board",
    name: "Panel Board",
    slug: "panel-board",
    category: "switchgear-protection",
    categoryName: "Switchgear & Protection",
    image: "/images/products/panel-board.jpg",
    featured: false,
    shortDescription: "Customized electrical power distribution boards, motor control centers (MCC), and feeder panels.",
    description: "Industrial Panel Boards serve as the central nervous system for plant power distribution and automated process control, housing switchgear, protection devices, and monitoring meters.",
    features: [
      "Custom engineered enclosures with IP protection ratings",
      "Modular busbar arrangements with electrolytic grade copper/aluminium",
      "Organized cable ducting, terminal blocks, and earth bonding",
      "Clear layout for easy maintenance and field expansion"
    ],
    specificationsMessage: "Contact our team for detailed technical specifications.",
    specifications: [
      { label: "Product Type", value: "Industrial Distribution / MCC Panel Board" },
      { label: "Fabrication", value: "CRCA Sheet Steel Powder Coated" },
      { label: "Protection Level", value: "IP42 / IP54 / IP55 / IP65 available" }
    ],
    relatedProducts: ["air-circuit-breaker-acb", "vcb-panel", "industrial-contactor"]
  },

  // ==========================================
  // CATEGORY 2: AUTOMATION & CONTROL (9 Products)
  // ==========================================
  {
    id: "programmable-logic-controller-plc",
    name: "PLC (Programmable Logic Controller)",
    slug: "programmable-logic-controller-plc",
    category: "automation-control",
    categoryName: "Automation & Control",
    image: "/images/products/plc.jpg",
    featured: true,
    shortDescription: "High-speed modular and compact PLCs for industrial process automation, machine control, and SCADA.",
    description: "Programmable Logic Controllers (PLCs) form the core of modern factory automation, executing fast logic, arithmetic, motion control, and multi-protocol industrial communication for machinery.",
    features: [
      "High-speed processor execution with deterministic cycle times",
      "Expandable digital and analog I/O architecture",
      "Multiple communication protocols (Modbus, Profinet, EtherNet/IP)",
      "Standard IEC 61131-3 programming support (Ladder, Structured Text)"
    ],
    specificationsMessage: "Contact our team for detailed technical specifications.",
    specifications: [
      { label: "Product Type", value: "Programmable Logic Controller (PLC)" },
      { label: "Architecture", value: "Compact / Modular Expandable" },
      { label: "Communications", value: "Ethernet, RS485, RS232, Fieldbus" },
      { label: "Programming", value: "IEC 61131-3 Compliant" }
    ],
    relatedProducts: ["human-machine-interface-hmi", "automation-io-module", "variable-frequency-ac-drive"]
  },
  {
    id: "human-machine-interface-hmi",
    name: "HMI (Human Machine Interface)",
    slug: "human-machine-interface-hmi",
    category: "automation-control",
    categoryName: "Automation & Control",
    image: "/images/products/hmi.svg",
    featured: false,
    shortDescription: "Industrial touch screen panels for intuitive machine operation, alarm management, and real-time monitoring.",
    description: "Human Machine Interfaces (HMIs) bridge plant operators and automated machinery through responsive high-resolution color touchscreens, data logging, and graphical process visualization.",
    features: [
      "Bright TFT LCD displays with durable resistive or capacitive touch",
      "Extensive communication drivers for leading PLC and controller brands",
      "Real-time trending, recipe management, and alarm logging",
      "IP65 / NEMA 4 rated front bezel for washdown environments"
    ],
    specificationsMessage: "Contact our team for detailed technical specifications.",
    specifications: [
      { label: "Product Type", value: "Industrial HMI Touch Screen" },
      { label: "Screen Sizes", value: "4.3\", 7\", 10\", 12\", 15\" Options" },
      { label: "Connectivity", value: "Ethernet, USB, RS232/485" },
      { label: "Protection", value: "IP65 Front Panel" }
    ],
    relatedProducts: ["programmable-logic-controller-plc", "variable-frequency-ac-drive", "industrial-ethernet-switch"]
  },
  {
    id: "automation-io-module",
    name: "Module (I/O & Communication Modules)",
    slug: "automation-io-module",
    category: "automation-control",
    categoryName: "Automation & Control",
    image: "/images/products/module.svg",
    featured: false,
    shortDescription: "Digital, analog, thermocouple, and fieldbus communication expansion modules for automation systems.",
    description: "Automation I/O and Communication Modules expand controller capacity to acquire field signals from sensors, transmitters, and limit switches while transmitting commands to actuators.",
    features: [
      "High-density digital input and output modules (sink/source)",
      "Precision 16-bit analog voltage and current I/O",
      "RTD and Thermocouple temperature measurement cards",
      "Optically isolated channels to shield controllers from electrical noise"
    ],
    specificationsMessage: "Contact our team for detailed technical specifications.",
    specifications: [
      { label: "Product Type", value: "Automation Expansion I/O Module" },
      { label: "Signal Types", value: "Digital 24VDC / Analog 4-20mA / 0-10V" },
      { label: "Mounting", value: "DIN Rail Module / Backplane Bus" }
    ],
    relatedProducts: ["programmable-logic-controller-plc", "electric-sensor", "industrial-ethernet-switch"]
  },
  {
    id: "variable-frequency-ac-drive",
    name: "AC Drive (Variable Frequency Drive / VFD)",
    slug: "variable-frequency-ac-drive",
    category: "automation-control",
    categoryName: "Automation & Control",
    image: "/images/products/ac-drive.svg",
    featured: true,
    shortDescription: "Energy-efficient variable frequency AC drives for precise motor speed, torque, and process control.",
    description: "AC Drives (VFDs) regulate induction and permanent magnet motor speed and torque, delivering substantial energy savings in pump, fan, conveyor, and heavy industrial machinery applications.",
    features: [
      "Sensorless vector control and V/F control algorithms",
      "Built-in EMC filter and DC choke for harmonic suppression",
      "Safe Torque Off (STO) integrated safety functionality",
      "Fieldbus communication modules (Modbus, Profinet, CANopen)"
    ],
    specificationsMessage: "Contact our team for detailed technical specifications.",
    specifications: [
      { label: "Product Type", value: "Variable Frequency AC Drive (VFD)" },
      { label: "Control Methods", value: "V/F, Sensorless Vector, Closed Loop" },
      { label: "Input Voltage", value: "Single Phase 230V / Three Phase 415V" },
      { label: "Target Application", value: "Pumps, Fans, Conveyors, Machinery" }
    ],
    relatedProducts: ["servo-drive-system", "industrial-electric-motor", "programmable-logic-controller-plc"]
  },
  {
    id: "servo-drive-system",
    name: "Servo Drive",
    slug: "servo-drive-system",
    category: "automation-control",
    categoryName: "Automation & Control",
    image: "/images/products/servo-drive.svg",
    featured: false,
    shortDescription: "Ultra-fast dynamic servo drives and amplifiers for high-precision motion positioning and CNC machinery.",
    description: "Servo Drives provide microsecond response times and closed-loop positioning accuracy for automated packaging, robotics, CNC machine tools, and multi-axis coordinated motion systems.",
    features: [
      "High-resolution encoder feedback support (absolute/incremental)",
      "High frequency velocity response for tight dynamic synchronization",
      "Integrated vibration suppression and auto-tuning filters",
      "EtherCAT, CANopen, and pulse/direction control interfaces"
    ],
    specificationsMessage: "Contact our team for detailed technical specifications.",
    specifications: [
      { label: "Product Type", value: "Precision Servo Drive Amplifier" },
      { label: "Control Modes", value: "Position, Speed, Torque Control" },
      { label: "Feedback", value: "High Resolution Optical / Magnetic Encoder" }
    ],
    relatedProducts: ["variable-frequency-ac-drive", "programmable-logic-controller-plc", "human-machine-interface-hmi"]
  },
  {
    id: "industrial-ethernet-switch",
    name: "Ethernet Switch",
    slug: "industrial-ethernet-switch",
    category: "automation-control",
    categoryName: "Automation & Control",
    image: "/images/products/ethernet-switch.svg",
    featured: false,
    shortDescription: "Ruggedized managed and unmanaged DIN-rail industrial Ethernet switches for resilient plant networking.",
    description: "Industrial Ethernet Switches ensure reliable data exchange between PLCs, HMIs, drives, and control room servers in electromagnetically harsh factory floor environments.",
    features: [
      "Robust metal casing with fanless passive heat dissipation",
      "Redundant power inputs with reverse polarity protection",
      "Ring redundancy protocols with sub-20ms failover recovery",
      "Extended operating temperature range (-40°C to +75°C)"
    ],
    specificationsMessage: "Contact our team for detailed technical specifications.",
    specifications: [
      { label: "Product Type", value: "Industrial Ethernet Switch" },
      { label: "Management", value: "Unmanaged / Managed Layer 2/3" },
      { label: "Mounting", value: "35mm DIN Rail Mount" },
      { label: "Ports", value: "RJ45 Copper / Fiber SFP Slots" }
    ],
    relatedProducts: ["programmable-logic-controller-plc", "human-machine-interface-hmi", "automation-io-module"]
  },
  {
    id: "industrial-timer",
    name: "Timer (Industrial Electronic Timer)",
    slug: "industrial-timer",
    category: "automation-control",
    categoryName: "Automation & Control",
    image: "/images/products/timer.svg",
    featured: false,
    shortDescription: "Multi-function digital and analog DIN-rail timers for automated sequencing and delay control.",
    description: "Electronic Industrial Timers provide exact time delays, cyclical switching, star-delta transition timing, and pulse generation across industrial machinery control panels.",
    features: [
      "Multi-function operational modes (On-delay, Off-delay, Interval, Cyclic)",
      "Wide timing range selectable from fractions of a second to hours",
      "Universal AC/DC supply voltage compatibility",
      "Clear front-facing LED indicators for power and relay output status"
    ],
    specificationsMessage: "Contact our team for detailed technical specifications.",
    specifications: [
      { label: "Product Type", value: "Electronic Industrial Timer" },
      { label: "Functions", value: "On-Delay, Off-Delay, Star-Delta, Cyclic" },
      { label: "Mounting", value: "DIN Rail / 11-pin Plug-in" }
    ],
    relatedProducts: ["safety-relay", "monitoring-relay", "industrial-contactor"]
  },
  {
    id: "safety-relay",
    name: "Safety Relay",
    slug: "safety-relay",
    category: "automation-control",
    categoryName: "Automation & Control",
    image: "/images/products/safety-relay.svg",
    featured: false,
    shortDescription: "Certified industrial safety relays for emergency stops, light curtains, and safety gate interlocks.",
    description: "Safety Relays supervise machine safety circuits (E-stops, safety doors, optical curtains), verifying proper circuit closure and disconnecting power safely when a hazard is detected.",
    features: [
      "Positively driven mechanically linked contacts",
      "Dual-channel architecture with cross-fault monitoring",
      "Meets stringent ISO 13849-1 (PLe) and IEC 62061 (SIL 3) requirements",
      "Removable terminal blocks for swift servicing"
    ],
    specificationsMessage: "Contact our team for detailed technical specifications.",
    specifications: [
      { label: "Product Type", value: "Industrial Safety Relay" },
      { label: "Safety Level", value: "Up to Cat 4, PL e / SIL 3" },
      { label: "Applications", value: "Emergency Stop, Light Curtain, Safety Gate" }
    ],
    relatedProducts: ["monitoring-relay", "programmable-logic-controller-plc", "industrial-contactor"]
  },
  {
    id: "monitoring-relay",
    name: "Monitoring Relay",
    slug: "monitoring-relay",
    category: "automation-control",
    categoryName: "Automation & Control",
    image: "/images/products/monitoring-relay.svg",
    featured: false,
    shortDescription: "Voltage, current, phase-sequence, and frequency monitoring relays for electrical line supervision.",
    description: "Monitoring Relays continuously supervise critical electrical parameters—including phase failure, phase asymmetry, overvoltage, undervoltage, and earth leakage—to prevent machine damage.",
    features: [
      "True RMS measurement for accurate readings in non-sinusoidal lines",
      "Adjustable trip thresholds and tripping delay timers",
      "Compact DIN-rail modular form factor",
      "Diagnostic status LEDs for rapid fault troubleshooting"
    ],
    specificationsMessage: "Contact our team for detailed technical specifications.",
    specifications: [
      { label: "Product Type", value: "Line Monitoring Relay" },
      { label: "Supervised Parameters", value: "Voltage, Phase Sequence, Asymmetry, Current" },
      { label: "Mounting", value: "DIN Rail Modular" }
    ],
    relatedProducts: ["safety-relay", "industrial-contactor", "overload-relay"]
  },

  // ==========================================
  // CATEGORY 3: MOTORS & POWER (4 Products)
  // ==========================================
  {
    id: "industrial-electric-motor",
    name: "Industrial Electric Motor",
    slug: "industrial-electric-motor",
    category: "motors-power",
    categoryName: "Motors & Power",
    image: "/images/products/electric-motor.svg",
    featured: true,
    shortDescription: "High-efficiency 3-phase squirrel cage induction motors for continuous industrial drive duties.",
    description: "Heavy-duty 3-phase industrial induction motors engineered with cast iron or aluminum enclosures, premium insulation, and balanced rotors for fans, pumps, compressors, and factory machinery.",
    features: [
      "High energy efficiency ratings (IE2, IE3, IE4 available)",
      "Cast iron or cast aluminum frame with IP55 protection",
      "Class F insulation with Class B temperature rise margin",
      "Dynamically balanced rotor ensuring low vibration and quiet operation"
    ],
    specificationsMessage: "Contact our team for detailed technical specifications.",
    specifications: [
      { label: "Product Type", value: "3-Phase Induction Motor" },
      { label: "Enclosure / Protection", value: "TEFC / IP55 Rating" },
      { label: "Mounting Styles", value: "Foot (B3), Flange (B5), Face (B14)" },
      { label: "Insulation Class", value: "Class F (VPI treated)" }
    ],
    relatedProducts: ["motor-with-pump-system", "variable-frequency-ac-drive", "mpcb-motor-protection-circuit-breaker"]
  },
  {
    id: "motor-with-pump-system",
    name: "Motor with Pump",
    slug: "motor-with-pump-system",
    category: "motors-power",
    categoryName: "Motors & Power",
    image: "/images/products/motor-pump.jpg",
    featured: false,
    shortDescription: "Integrated centrifugal and booster pump sets coupled with high-performance electric motors.",
    description: "Pre-engineered motor-pump assemblies designed for industrial fluid handling, boiler feeding, cooling tower circulation, wastewater treatment, and chemical processing plants.",
    features: [
      "Precision coupled monoblock or base-plate mounted configurations",
      "Corrosion-resistant stainless steel or bronze impellers",
      "Mechanical seal designed for leak-free continuous operation",
      "High hydraulic efficiency with low cavitation risk"
    ],
    specificationsMessage: "Contact our team for detailed technical specifications.",
    specifications: [
      { label: "Product Type", value: "Industrial Motor-Pump Set" },
      { label: "Configurations", value: "Monoblock / Coupled End-Suction / Multistage" },
      { label: "Fluid Duty", value: "Water, Glycol, Industrial Process Fluids" }
    ],
    relatedProducts: ["industrial-electric-motor", "variable-frequency-ac-drive", "solenoid-valve"]
  },
  {
    id: "diesel-generator-dg-set",
    name: "Diesel Generator (DG Set)",
    slug: "diesel-generator-dg-set",
    category: "motors-power",
    categoryName: "Motors & Power",
    image: "/images/products/generator.svg",
    featured: false,
    shortDescription: "Silent acoustic canopy diesel generators for prime and standby industrial emergency backup power.",
    description: "Industrial Diesel Generator Sets provide reliable continuous or emergency power backup for industrial manufacturing facilities, commercial complexes, hospitals, and critical infrastructure.",
    features: [
      "Heavy-duty turbocharged diesel engines with electronic governor",
      "Soundproof and weather-resistant acoustic canopy",
      "Brushless alternator with digital Automatic Voltage Regulator (AVR)",
      "Digital AMF (Auto Mains Failure) controller for auto start/stop"
    ],
    specificationsMessage: "Contact our team for detailed technical specifications.",
    specifications: [
      { label: "Product Type", value: "Diesel Generator Set (DG Set)" },
      { label: "Duty Cycle", value: "Prime Power / Standby Backup" },
      { label: "Enclosure", value: "Acoustic Sound-Attenuated Canopy" },
      { label: "Starting System", value: "Electric Start with AMF Support" }
    ],
    relatedProducts: ["change-over-switch", "air-circuit-breaker-acb", "panel-board"]
  },
  {
    id: "industrial-cooling-fan",
    name: "Cooling Fan",
    slug: "industrial-cooling-fan",
    category: "motors-power",
    categoryName: "Motors & Power",
    image: "/images/products/cooling-fan.svg",
    featured: false,
    shortDescription: "Industrial panel exhaust fans, blower assemblies, and ventilation cooling units for electrical panels.",
    description: "Industrial Cooling Fans prevent heat buildup in electrical enclosures, switchboards, and drive cabinets, prolonging the lifespan of sensitive electronic components and circuit breakers.",
    features: [
      "Ball bearing construction for long-term continuous operation",
      "High airflow output with low acoustic noise profile",
      "Quick snap-in filter fan grills with washable dust filter mats",
      "Available in 24VDC, 115VAC, and 230VAC configurations"
    ],
    specificationsMessage: "Contact our team for detailed technical specifications.",
    specifications: [
      { label: "Product Type", value: "Enclosure Exhaust Cooling Fan" },
      { label: "Bearing Type", value: "Dual Precision Ball Bearings" },
      { label: "Supply Voltages", value: "24VDC, 110VAC, 230VAC" },
      { label: "Grill & Filter", value: "IP54 / IP55 Filter Assembly" }
    ],
    relatedProducts: ["panel-board", "variable-frequency-ac-drive", "vcb-panel"]
  },

  // ==========================================
  // CATEGORY 4: MEASUREMENT & SENSING (5 Products)
  // ==========================================
  {
    id: "digital-panel-meter",
    name: "Digital Meter (Digital Panel Meter)",
    slug: "digital-panel-meter",
    category: "measurement-sensing",
    categoryName: "Measurement & Sensing",
    image: "/images/products/digital-meter.svg",
    featured: true,
    shortDescription: "Multi-function digital power meters, voltmeters, ammeters, and energy monitoring indicators.",
    description: "Digital Panel Meters deliver high-accuracy monitoring of V, A, Hz, PF, kW, kVA, and kWh in industrial panels, featuring clear LED/LCD digital displays and RS485 Modbus connectivity for energy management.",
    features: [
      "Multi-parameter metering (Voltage, Current, Frequency, Power Factor, Energy)",
      "High accuracy Class 0.5S / Class 1.0 measurement",
      "RS485 Modbus RTU communication for energy management systems",
      "Standard 96x96mm panel cutout with bright LED/LCD readout"
    ],
    specificationsMessage: "Contact our team for detailed technical specifications.",
    specifications: [
      { label: "Product Type", value: "Multi-Function Digital Panel Meter" },
      { label: "Parameters", value: "V, I, Hz, PF, kW, kVA, kWh, Harmonics" },
      { label: "Communication", value: "RS-485 Modbus RTU" },
      { label: "Cutout Size", value: "96 x 96 mm DIN Standard" }
    ],
    relatedProducts: ["panel-board", "air-circuit-breaker-acb", "programmable-logic-controller-plc"]
  },
  {
    id: "electric-sensor",
    name: "Electric Sensor",
    slug: "electric-sensor",
    category: "measurement-sensing",
    categoryName: "Measurement & Sensing",
    image: "/images/products/electric-sensor.svg",
    featured: false,
    shortDescription: "Industrial inductive, capacitive, photoelectric, and ultrasonic proximity sensors for automated detection.",
    description: "Precision Industrial Electric Sensors provide reliable non-contact part detection, position verification, level sensing, and object counting in high-speed automated packaging and assembly machinery.",
    features: [
      "Inductive proximity sensors for ferrous and non-ferrous metal detection",
      "Photoelectric sensors (through-beam, retro-reflective, diffuse)",
      "Rugged nickel-plated brass or stainless steel threaded barrels",
      "High switching frequency with short-circuit and reverse polarity protection"
    ],
    specificationsMessage: "Contact our team for detailed technical specifications.",
    specifications: [
      { label: "Product Type", value: "Industrial Proximity / Optical Sensor" },
      { label: "Sensor Types", value: "Inductive, Photoelectric, Capacitive" },
      { label: "Output Mode", value: "NPN / PNP, NO / NC selectable" },
      { label: "Protection Rating", value: "IP67 / IP68 Washdown Proof" }
    ],
    relatedProducts: ["programmable-logic-controller-plc", "automation-io-module", "pressure-switch"]
  },
  {
    id: "industrial-pressure-switch",
    name: "Pressure Switch",
    slug: "industrial-pressure-switch",
    category: "measurement-sensing",
    categoryName: "Measurement & Sensing",
    image: "/images/products/pressure-switch.svg",
    featured: false,
    shortDescription: "Electromechanical and electronic pressure switches for pneumatic and hydraulic system monitoring.",
    description: "Industrial Pressure Switches open or close electrical contacts upon reaching a preset fluid or air pressure threshold, guarding pumps, compressors, and hydraulic lines against abnormal pressure.",
    features: [
      "Adjustable setpoint and hysteresis deadband dials",
      "Suitable for air, water, oil, and non-corrosive industrial liquids",
      "High proof pressure rating to tolerate hydraulic pressure spikes",
      "Weatherproof IP65 enclosure for harsh machine environments"
    ],
    specificationsMessage: "Contact our team for detailed technical specifications.",
    specifications: [
      { label: "Product Type", value: "Industrial Pressure Switch" },
      { label: "Media Compatibility", value: "Air, Hydraulic Fluids, Water, Steam" },
      { label: "Contact Output", value: "SPDT / DPDT Snap Action Relay" },
      { label: "Process Connection", value: "1/4\" or 1/2\" BSP / NPT" }
    ],
    relatedProducts: ["industrial-pressure-regulator", "solenoid-valve", "motor-with-pump-system"]
  },
  {
    id: "industrial-pressure-regulator",
    name: "Pressure Regulator",
    slug: "industrial-pressure-regulator",
    category: "measurement-sensing",
    categoryName: "Measurement & Sensing",
    image: "/images/products/pressure-regulator.svg",
    featured: false,
    shortDescription: "Precision pneumatic and fluid pressure regulators with integrated pressure gauges.",
    description: "Pneumatic Pressure Regulators (FRL components) maintain consistent secondary air pressure to pneumatic cylinders, valve actuators, and pneumatic automation tools despite primary line fluctuations.",
    features: [
      "Balanced poppet design for precise secondary pressure stability",
      "Locking adjustment knob to prevent unauthorized pressure changes",
      "Integrated analog or digital pressure readout gauge",
      "Modular mounting compatible with air filter and lubricator units"
    ],
    specificationsMessage: "Contact our team for detailed technical specifications.",
    specifications: [
      { label: "Product Type", value: "Pneumatic Pressure Regulator" },
      { label: "Media", value: "Compressed Air / Inert Industrial Gases" },
      { label: "Gauge", value: "Integrated Dual-Scale Pressure Gauge" },
      { label: "Body Material", value: "Die-Cast Aluminum Alloy" }
    ],
    relatedProducts: ["industrial-pressure-switch", "solenoid-valve", "electric-sensor"]
  },
  {
    id: "solenoid-valve",
    name: "Solenoid Valve",
    slug: "solenoid-valve",
    category: "measurement-sensing",
    categoryName: "Measurement & Sensing",
    image: "/images/products/solenoid-valve.svg",
    featured: false,
    shortDescription: "Direct-acting and pilot-operated solenoid valves for automated control of air, water, steam, and gases.",
    description: "Electromagnetically operated Solenoid Valves provide fast, repeatable on/off fluid and pneumatic flow control, seamlessly controlled by PLC output signals in industrial process systems.",
    features: [
      "2/2-way, 3/2-way, and 5/2-way pneumatic and fluid valve designs",
      "Epoxy-encapsulated coils with IP65 DIN connector ratings",
      "Fast response opening and closing cycles (under 20 milliseconds)",
      "High grade brass or stainless steel valve body construction"
    ],
    specificationsMessage: "Contact our team for detailed technical specifications.",
    specifications: [
      { label: "Product Type", value: "Electromagnetic Solenoid Valve" },
      { label: "Operation Type", value: "Direct Acting / Pilot Operated" },
      { label: "Coil Voltages", value: "24VDC, 110VAC, 230VAC" },
      { label: "Seal Materials", value: "NBR, FKM (Viton), EPDM, PTFE" }
    ],
    relatedProducts: ["industrial-pressure-regulator", "industrial-pressure-switch", "motor-with-pump-system"]
  }
];

export default products;
