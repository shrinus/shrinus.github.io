// The website's copy of the master CV (~/Documents/Resume/resume.typ).
// Keep the two in step by hand: when you add something there, add it here.
// Inline markup in strings: **bold**, _italic_, [text](url). Rendered by src/lib/inline.ts.
//
// `areas` drive the filters on /projects and the spectrum on the home page:
//   quantum = photonics, devices, cleanroom    hw = RF, analog, embedded
//   ml = signals, ML/AI, software              art = music, media art, making

export type Area = 'quantum' | 'hw' | 'ml' | 'art';

export const AREA_LABELS: Record<Area, string> = {
  quantum: 'Quantum & photonics',
  hw: 'RF, analog & embedded',
  ml: 'Signals & AI',
  art: 'Music & making',
};

export const person = {
  name: 'Srinivasan Arumugham',
  short: 'Srinivasan',
  location: 'Goleta, CA',
  email: 'sarumugham@ucsb.edu',
  github: 'https://github.com/shrinus',
  linkedin: 'https://www.linkedin.com/in/srinivasan-arumugham/',
  callsign: 'KO6HLE',
  // One line under the name on the home page.
  tagline:
    'Electrical engineer at UCSB working on quantum dots, photonics, RF circuits, and machine learning. I also play piano, flute, and guitar, and take photos.',
};

export interface Entry {
  id: string;
  title: string; // role or degree
  org: string;
  where?: string;
  dates: string;
  url?: string;
  areas?: Area[];
  bullets: string[];
}

export const education: Entry[] = [
  {
    id: 'ms',
    title: 'M.S., Electrical & Computer Engineering (Electronics & Photonics)',
    org: 'University of California, Santa Barbara',
    dates: 'Sep 2026 – Aug 2027 (expected)',
    bullets: [
      'Thesis: _Deterministic Microwave–Optical Quantum Transduction with Quantum Dot Molecules_. Advisor: Prof. Richard Mirin.',
      '_Coursework:_ Engineering Quantum Mechanics, MBE & Bandgap Engineering, Single-Photon Sources & Detectors, Device Physics, Communication Electronics I–III, VLSI Project Design, Matrix Analysis & Computation.',
    ],
  },
  {
    id: 'bs',
    title: 'B.S., Electrical Engineering',
    org: 'University of California, Santa Barbara',
    dates: 'Sep 2022 – Jun 2026',
    bullets: [
      'GPA 3.94/4.00 · Tau Beta Pi · College of Engineering Honors Program · Dean’s Honors List',
      '_Coursework:_ Quantum Photonics, Optoelectronic Materials & Devices, Solid State Physics, Quantum Computing, IC Fabrication, Analog Circuits I–II, Electromagnetic Fields & Waves I–II, Probabilistic Machine Learning, Deep Learning, Optimization & Learning, Signal Analysis.',
    ],
  },
];

export const research: Entry[] = [
  {
    id: 'mirin',
    title: 'Graduate Researcher: Quantum Transduction',
    org: 'Mirin group (formerly Bowers lab), UCSB',
    where: 'Santa Barbara, CA',
    dates: 'Jul 2026 – Present',
    areas: ['quantum', 'hw', 'ml'],
    bullets: [
      'Developing a **deterministic, bidirectional transducer** between **transmon qubits** and **photonic time-bin qubits**: a Stark-tuned **InAs quantum dot molecule** absorbs a photon and emits a microwave photon into a superconducting cavity (after the scheme in [PRB 96, 165312](https://doi.org/10.1103/PhysRevB.96.165312)).',
      'Building the full process for QDM **p-i-n tunnel-junction diodes** in the UCSB Nanofab: MLA 150 lithography, PECVD SiO₂ and ALD Al₂O₃ hard masks, ICP-RIE, vapor HF, and e-beam evaporation / liftoff of contacts.',
      'Developed a **slow, controlled ICP-RIE GaAs etch** with optical endpoint detection to land vias on 20–40 nm contact layers: etch rate cut from >500 nm/min to ~50 nm/min, with 80° sidewalls.',
      'Helped commission the group’s new **MBE system**; training as a grower from Jan 2027.',
      'Building an **8-band k·p solver with strain** to model QDM levels and Stark tuning, as the engine for a **machine-learning inverse-design** loop over dot placement, composition, and bias.',
      'Setting up a free-space optics bench with **SPADs**, and characterizing QD emission with **cryogenic photoluminescence**. Publication planned for 2027.',
    ],
  },
  {
    id: 'capstone',
    title: 'Visible Light Communication with GaN µLEDs',
    org: 'SSLEEC, DenBaars group, UCSB (ECE Capstone, ongoing)',
    where: 'Santa Barbara, CA',
    dates: 'Sep 2025 – Present',
    areas: ['quantum', 'hw'],
    bullets: [
      'Demonstrated a **bidirectional** free-space optical link where 100 µm **GaN µLEDs** act as both emitter and photodetector. Led electronics on a 5-person team; manuscript drafted.',
      'Designed a **mixed-signal PCB** (Manchester-encoded OOK with a transimpedance-amplifier front end) and an **FPGA board** (Lattice ECP5, open toolchain): near-zero bit error rate at ~10 Mbps over 30 cm.',
      'Built a **closed-loop auto-alignment** system and am designing sidewall DBRs and metasurfaces in Lumerical for lens-free fiber coupling.',
    ],
  },
  {
    id: 'blumenthal',
    title: 'Undergraduate Researcher: Visible Integrated Photonics for Trapped Ions',
    org: 'Prof. Daniel Blumenthal’s group, UCSB',
    where: 'Santa Barbara, CA',
    dates: 'Jul 2025 – Dec 2025',
    areas: ['quantum'],
    bullets: [
      'Co-designed **144 silicon nitride and thin-film lithium niobate PICs** at 493/532 nm for Ba⁺ trapped-ion quantum computing, fabricated in a foundry run: **5.2 × 10⁶ intrinsic Q** ring resonators, 5 dB fiber-to-fiber loss. Co-author, manuscript in preparation.',
      'Designed ring resonators and electro-optic phase shifters to modulate the light addressing ion qubits.',
    ],
  },
  {
    id: 'theogarajan',
    title: 'Undergraduate Researcher: Probabilistic Computing',
    org: 'Prof. Luke Theogarajan’s lab, UCSB',
    where: 'Santa Barbara, CA',
    dates: 'Sep 2023 – Dec 2024',
    areas: ['ml', 'hw'],
    bullets: [
      'Researched **Dynamic Boltzmann Machines** and other probabilistic models for time-series generation; wrote a parallelized Python library for **energy transformers** used as an internal lab tool.',
      'Tested an integrated **SPAD** chip as hardware for probabilistic Ising and Potts models, and implemented p-bits on a Zynq FPGA.',
    ],
  },
];

export const work: Entry[] = [
  {
    id: 'toyon',
    title: 'ISR Algorithms Intern (Co-Op)',
    org: 'Toyon Research Corporation',
    where: 'Goleta, CA',
    dates: 'Jan 2023 – Oct 2025',
    areas: ['ml', 'hw'],
    bullets: [
      '**Multi-target tracking:** implemented a Joint Probabilistic Data Association Filter in **Rust** for space-based sensing software.',
      '**LiDAR autonomy:** designed navigation for subterranean environments from point clouds; benchmarked semantic segmentation and deployed on NVIDIA Jetson.',
      '**SAR:** co-registered SAR with electro-optical imagery to build labeled datasets, then trained deep-learning detectors.',
    ],
  },
  {
    id: 'apl',
    title: 'Applied Mathematics Intern',
    org: 'Johns Hopkins University Applied Physics Laboratory',
    where: 'Laurel, MD',
    dates: 'Jun 2023 – Sep 2023',
    areas: ['ml'],
    bullets: [
      'Built a closed-loop **SAR simulation suite** generating photorealistic SAR and EO training data for autonomous systems.',
      'Derived a parallel, BLAS-style kinematics-to-quaternion algorithm, and wrote **CUDA** image formation with 10 ms end-to-end latency.',
    ],
  },
  {
    id: 'tcr',
    title: 'Cleanroom Lab Assistant',
    org: 'UCSB ECE Teaching Cleanroom',
    where: 'Santa Barbara, CA',
    dates: 'Jan 2026 – Present',
    areas: ['quantum', 'hw'],
    bullets: [
      'Commissioned a quartz tube furnace for **thermal boron doping**, taking the teaching lab from NMOS-only to **CMOS**; support ECE 120A/B and 220A/B.',
    ],
  },
];

export interface Project {
  id: string;
  name: string;
  dates: string;
  status?: 'ongoing' | 'done';
  url?: string;
  areas: Area[];
  summary: string; // one line, shown on cards
  bullets?: string[];
}

// Newest first. Ongoing projects at the top.
export const projects: Project[] = [
  {
    id: 'vlbi',
    name: 'Amateur VLBI Array: California Baselines',
    dates: '2026 – Present',
    status: 'ongoing',
    url: 'https://github.com/shrinus/amateur-vlbi',
    areas: ['hw', 'ml'],
    summary: 'Three 21 cm radio-telescope stations ~140 km apart, aiming for fringes on 3C84.',
    bullets: [
      'Derived the station spec from first principles (SEFD, coherence time, correlated-flux budgets): OCXO GPSDO for 10 s coherent integration, VDIF 2-bit recording for DiFX correlation.',
      'Designed a ~$650 timing chain (bladeRF + GPS-PPS-triggered noise marker) in place of a $2,400 USRP: the once-per-second marker measures dropped USB samples instead of being corrupted by them.',
    ],
  },
  {
    id: 'thebench',
    name: 'The Bench: Open-Source Semiconductor Test Equipment',
    dates: '2026 – Present',
    status: 'ongoing',
    areas: ['hw', 'quantum'],
    summary: 'Modular open-source lab instruments: power supply, VNA, oscilloscope, C-V plotter.',
    bullets: ['Designed the switching power supply, now in bench testing.'],
  },
  {
    id: 'synth',
    name: 'Modular Analog Synthesizer',
    dates: 'In progress',
    status: 'ongoing',
    areas: ['hw', 'art'],
    summary: 'My own oscillators, filters, and envelopes that patch together with 3.5 mm jacks.',
  },
  {
    id: 'plotter',
    name: 'A0 CoreXY Plotter / Cutter',
    dates: 'In progress',
    status: 'ongoing',
    areas: ['hw', 'art'],
    summary: 'A 1 m-travel gantry for pen plotting, paper cutting, and laser cutting generative-art posters.',
    bullets: ['Moving to 1×2 and 2×2 in aluminum extrusion to remove frame sag and accumulated position error.'],
  },
  {
    id: 'vlsi',
    name: 'Kogge–Stone Adder in 7 nm FinFET',
    dates: 'Fall 2026',
    areas: ['hw'],
    summary: '16-bit adder in ASAP7 through place and route: 167 ps post-layout, DRC/LVS clean.',
    bullets: [
      'Scripted netlist → Innovus place and route → HSPICE with extracted parasitics; met timing at all three corners.',
      'Traced the post-layout slowdown mostly to parasitics inside the cells, not the wiring between them.',
    ],
  },
  {
    id: 'pa',
    name: '10 GHz Class-F Power Amplifier',
    dates: 'Spring 2026',
    areas: ['hw'],
    summary: 'SiGe BiCMOS class-F PA, simulated 25 dBm at 10 GHz with 28% peak PAE (ADS).',
  },
  {
    id: 'receiver',
    name: 'Ku-Band SATCOM Receiver Front End',
    dates: 'Winter 2026',
    areas: ['hw'],
    summary: 'Two-stage SiGe LNA for 12–18 GHz: 25 dB gain, 2.6 dB noise figure (simulated).',
  },
  {
    id: 'hom',
    name: 'Quantum Optics Experiments',
    dates: 'Spring 2025',
    areas: ['quantum'],
    summary: 'Free-space Hong–Ou–Mandel interference and g⁽²⁾ photon-correlation setups.',
  },
  {
    id: 'mat200c',
    name: 'Audiovisual Installations',
    dates: 'Spring 2025',
    areas: ['art', 'ml'],
    summary: 'Three real-time TouchDesigner installations driven by gesture and clap detection; shown at the UCSB MAT end-of-year show.',
  },
  {
    id: 'audio-amps',
    name: 'Audio Amplifiers',
    dates: 'Winter–Spring 2025',
    areas: ['hw', 'art'],
    summary: 'A compensated multi-stage op amp and a class-D amplifier with custom gate driver.',
  },
  {
    id: 'mosfet',
    name: 'MOSFET Fabrication & Characterization',
    dates: 'Winter 2025',
    areas: ['quantum', 'hw'],
    summary: 'Working MOSFETs made end-to-end in the cleanroom, with deviations traced to process steps.',
  },
  {
    id: 'trading',
    name: 'Transformer-Based Trading Model',
    dates: 'Spring 2024',
    areas: ['ml'],
    summary: 'A transformer with a custom time-series embedder, trained from scratch.',
  },
  {
    id: 'minesweeper',
    name: 'Minesweeper Solver & SAT Solver',
    dates: 'Jan 2024',
    areas: ['ml'],
    summary: 'A Rust minesweeper solver, accelerated in CUDA, then my own SAT solver for it.',
  },
  {
    id: 'vga',
    name: 'VGA Video from an Arduino Uno',
    dates: 'Fall 2022',
    url: 'https://github.com/shrinus/ECE5-Piano-Tiles',
    areas: ['hw'],
    summary: '720p VGA timing and 6-bit color from a stock 16 MHz Uno. Won Most Complex Software at ECE 5.',
  },
];

export const teaching: Entry[] = [
  {
    id: 'ece5',
    title: 'Student → Learning Assistant → Teaching Assistant',
    org: 'ECE 5: Introduction to ECE (project-based)',
    dates: 'Fall 2022 – Present',
    bullets: [
      '**TA** (Fall 2026 – Winter 2027): lead 2 lab sections of ~30 students through guided labs and a 5-week open project.',
      '**Undergraduate Learning Assistant** for 3 years; ran the end-of-quarter project showcase.',
    ],
  },
  {
    id: 'ece120',
    title: 'Student → Cleanroom Lab Assistant',
    org: 'ECE 120A/B: Integrated Circuit Fabrication',
    dates: 'Winter 2025 – Present',
    bullets: ['Took the course (A+), then came back to commission the boron-doping furnace that makes its CMOS lab possible.'],
  },
];

export const service: Entry[] = [
  {
    id: 'ieee',
    title: 'Projects Vice President',
    org: 'UCSB IEEE',
    dates: 'Sep 2022 – Present',
    bullets: [
      'Led 4 guided projects and 10 university-wide ECE workshops; presented _Modular Analog Audio_ at IEEE Rising Stars 2025.',
    ],
  },
  {
    id: 'scioly',
    title: 'Volunteer Teacher & Test Writer',
    org: 'Science Olympiad',
    dates: 'High school – Present',
    bullets: ['Teach middle schoolers circuits, physics, and astronomy; write tests for LA Regionals and SoCal State at Caltech.'],
  },
];

export const writing = [
  '_Superconducting qubit hardware:_ Josephson junctions and thin-film / topological superconductors.',
  '_480 nm DFB lasers for underwater visible light communication._',
  '_Strain-engineered site control of quantum dots in MBE_: research proposal.',
  '_Fourier optics via complex analysis:_ conformal maps for waveguide and wave simulation.',
];

export const skills: [string, string][] = [
  ['Fabrication', 'Lithography (MLA 150, contact), ICP-RIE recipe development, PECVD, ALD, vapor HF, e-beam evaporation & liftoff, RTA, diffusion furnaces, MBE commissioning'],
  ['Characterization', 'SEM, AFM, profilometry, ellipsometry, probe-station I-V / C-V, cryogenic PL, SPAD photon counting, HOM / g⁽²⁾'],
  ['Photonic & EM design', 'Lumerical FDTD, Tidy3D, COMSOL, HFSS, gdspy, KLayout'],
  ['RF & analog', 'VNA, spectrum and noise-figure measurement, Cadence Virtuoso, Innovus, Calibre, HSPICE, Keysight ADS, LTspice, SDR / GNU Radio'],
  ['Embedded & PCB', 'KiCad, SMD rework, Vivado, Lattice ECP5, STM32 / ARM C, SPI / I²C / UART'],
  ['ML & signals', 'PyTorch, TensorFlow, SAR / LiDAR deep learning, JPDAF tracking, probabilistic models, Jetson'],
  ['Programming', 'Python, C/C++, Rust, CUDA, Julia, MATLAB, Verilog, Zig, Haskell'],
  ['Making', 'CAD, 3D printing, laser cutting, CNC, woodworking'],
];

export const arts = [
  '**Music:** piano (12 years), flute (8 years), guitar. I play in a band and the UCSB Pops Orchestra, and produce in Ableton.',
  '**Art:** interactive installations at the UCSB Media Arts & Technology show; photography; generative art in TouchDesigner and p5.js.',
];
