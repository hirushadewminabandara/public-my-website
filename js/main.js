/* ==========================================================================
   Portfolio Data & Interactive Logic for hirushadewminabandara.live
   ========================================================================== */

const PROJECTS = [
  {
    title: "Sphere-Envelope UAV Evolver v5",
    url: "projects/sphere-envelope-uav-evolver.html",
    category: "ict",
    dateScore: 202612,
    popularity: 100,
    image: "assets/uav-evolver.png",
    description: "End-to-end evolutionary design system that synthesizes and optimizes Fixed-Wing and Helium-Buoyant Airship UAV geometries in MATLAB, paired with a live Node.js + Three.js WebGL dashboard.",
    diagram: `<svg viewBox="0 0 360 110" width="100%" height="110" style="background:var(--surface-subtle);border:1px solid var(--border);border-radius:8px;margin-bottom:0.85rem;">
      <rect x="12" y="34" width="90" height="42" rx="6" fill="var(--surface)" stroke="var(--accent)" stroke-width="2"/>
      <text x="57" y="59" text-anchor="middle" font-size="11" fill="var(--text)" font-family="monospace">MATLAB EA</text>
      <line x1="102" y1="55" x2="135" y2="55" stroke="var(--accent)" stroke-width="2"/>
      <rect x="135" y="34" width="90" height="42" rx="6" fill="var(--surface)" stroke="var(--accent)" stroke-width="2"/>
      <text x="180" y="59" text-anchor="middle" font-size="11" fill="var(--text)" font-family="monospace">Node Bridge</text>
      <line x1="225" y1="55" x2="258" y2="55" stroke="var(--accent)" stroke-width="2"/>
      <rect x="258" y="34" width="90" height="42" rx="6" fill="var(--surface)" stroke="var(--accent)" stroke-width="2"/>
      <text x="303" y="59" text-anchor="middle" font-size="11" fill="var(--text)" font-family="monospace">Three.js 3D</text>
    </svg>`,
    tags: ["MATLAB", "Node.js", "Three.js", "Aerodynamics", "Simulation"],
    link: "#projects",
    detailsHtml: `
      <p><strong>Flagship Benchmark: High-Altitude Maritime Patrol UAV</strong> (<code>demo/maritime_patrol/</code>). Converged in 1,000 generations (population: 100, seed: 42, runtime: ~68.6 s) with a final fitness penalty of <strong>0.0263</strong>.</p>
      <table style="width:100%;border-collapse:collapse;margin-top:1rem;font-size:0.88rem;">
        <thead>
          <tr style="border-bottom:2px solid var(--border);text-align:left;">
            <th style="padding:0.45rem;">Parameter</th>
            <th style="padding:0.45rem;">Target</th>
            <th style="padding:0.45rem;">Evolved</th>
          </tr>
        </thead>
        <tbody>
          <tr style="border-bottom:1px solid var(--border);"><td style="padding:0.4rem;">Operating Ceiling</td><td style="padding:0.4rem;">15,240 m</td><td style="padding:0.4rem;"><strong>15,245 m</strong></td></tr>
          <tr style="border-bottom:1px solid var(--border);"><td style="padding:0.4rem;">Ferry Range</td><td style="padding:0.4rem;">15,000 km</td><td style="padding:0.4rem;"><strong>15,001 km</strong></td></tr>
          <tr style="border-bottom:1px solid var(--border);"><td style="padding:0.4rem;">Max Cruise Speed</td><td style="padding:0.4rem;">102.9 m/s</td><td style="padding:0.4rem;"><strong>118.1 m/s</strong></td></tr>
          <tr style="border-bottom:1px solid var(--border);"><td style="padding:0.4rem;">Payload Capacity</td><td style="padding:0.4rem;">500 kg</td><td style="padding:0.4rem;"><strong>501.9 kg</strong></td></tr>
          <tr style="border-bottom:1px solid var(--border);"><td style="padding:0.4rem;">Flight Endurance</td><td style="padding:0.4rem;">30.0 h</td><td style="padding:0.4rem;"><strong>42.98 h</strong> (+43%)</td></tr>
          <tr style="border-bottom:1px solid var(--border);"><td style="padding:0.4rem;">Thrust-to-Weight</td><td style="padding:0.4rem;">&ge; 0.20</td><td style="padding:0.4rem;"><strong>0.215</strong></td></tr>
          <tr style="border-bottom:1px solid var(--border);"><td style="padding:0.4rem;">Max Takeoff Mass</td><td style="padding:0.4rem;">&le; 8,000 kg</td><td style="padding:0.4rem;"><strong>2,101.6 kg</strong> (-73.7%)</td></tr>
          <tr style="border-bottom:1px solid var(--border);"><td style="padding:0.4rem;">Static Stability</td><td style="padding:0.4rem;">&ge; 0.05 MAC</td><td style="padding:0.4rem;"><strong>0.0767 MAC</strong></td></tr>
          <tr><td style="padding:0.4rem;">Engine-Out Fin Vol</td><td style="padding:0.4rem;">&ge; 0.0125</td><td style="padding:0.4rem;"><strong>0.0200</strong></td></tr>
        </tbody>
      </table>
    `
  },
  {
    title: "KDU Study Finder",
    url: "projects/kdu-study-finder.html",
    category: "web",
    dateScore: 202610,
    popularity: 92,
    image: "assets/kdu-study-finder.jpg",
    description: "First-year final project built to help KDU students quickly locate study spaces, lecture resources, and campus facilities through a clean web interface.",
    diagram: `<svg viewBox="0 0 360 110" width="100%" height="110" style="background:var(--surface-subtle);border:1px solid var(--border);border-radius:8px;margin-bottom:0.85rem;">
      <rect x="18" y="34" width="96" height="42" rx="6" fill="var(--surface)" stroke="var(--accent)" stroke-width="2"/>
      <text x="66" y="59" text-anchor="middle" font-size="11" fill="var(--text)" font-family="monospace">Student UI</text>
      <line x1="114" y1="55" x2="152" y2="55" stroke="var(--accent)" stroke-width="2"/>
      <rect x="152" y="34" width="96" height="42" rx="6" fill="var(--surface)" stroke="var(--accent)" stroke-width="2"/>
      <text x="200" y="59" text-anchor="middle" font-size="11" fill="var(--text)" font-family="monospace">Search/Filter</text>
      <line x1="248" y1="55" x2="280" y2="55" stroke="var(--accent)" stroke-width="2"/>
      <rect x="280" y="34" width="64" height="42" rx="6" fill="var(--surface)" stroke="var(--accent)" stroke-width="2"/>
      <text x="312" y="59" text-anchor="middle" font-size="11" fill="var(--text)" font-family="monospace">Spaces</text>
    </svg>`,
    tags: ["Year 1 Final", "Web App", "GitHub", "KDU"],
    link: "https://github.com/hirushadewminabandara/kdu-study-finder",
    detailsHtml: `
      <h3>Problem</h3>
      <p>New and returning undergraduates at KDU often spend unnecessary time figuring out which campus study rooms, labs, and facility areas fit quiet individual study versus group collaboration.</p>
      <h3>Architecture</h3>
      <p>Built as a first-year final project, <strong>KDU Study Finder</strong> pairs a clean browser UI with structured search and filter controls so students can browse campus spaces and lecture resources in seconds without navigating heavy institutional portals.</p>
      <h3>Outcome</h3>
      <p>Shipped and published open-source on <a href="https://github.com/hirushadewminabandara/kdu-study-finder" target="_blank" rel="noopener">GitHub</a>, establishing the foundation for my subsequent campus tooling and web UI architecture.</p>
    `
  },
  {
    title: "Indo-Pacific Resilient Comms Framework",
    url: "projects/indo-pacific-resilient-comms.html",
    category: "ict",
    dateScore: 202609,
    popularity: 85,
    image: "assets/indo-pacific-comms.png",
    description: "Conceptual framework for low-cost, reliable communication in natural disasters or under jamming and spoofing in the Indo-Pacific region.",
    tags: ["Comms", "Resilience", "ICT", "Networking"],
    link: "#projects",
    detailsHtml: `
      <h3>Problem</h3>
      <p>Conventional centralized telecom infrastructure is fragile during natural disasters and vulnerable in contested RF environments subject to jamming or spoofing across the Indo-Pacific.</p>
      <h3>System Concept</h3>
      <p>This conceptual framework examines low-cost, fallback communication paths, resilient routing assumptions, and lightweight node architectures designed to preserve critical messaging when primary links degrade.</p>
    `
  },
  {
    title: "KiCad Hardware Design",
    url: "projects/kicad-hardware-design.html",
    category: "ict",
    dateScore: 202608,
    popularity: 82,
    image: "assets/kicad-hardware.jpg",
    description: "Custom schematic capture and PCB layout project designed in KiCad for embedded hardware prototyping.",
    tags: ["KiCad", "PCB", "Hardware", "Embedded"],
    link: "#projects",
    detailsHtml: `
      <h3>Overview</h3>
      <p>End-to-end embedded hardware prototyping workflow inside <strong>KiCad</strong>, moving from clean electrical schematic capture and footprint assignment to two-layer PCB routing and design-rule verification.</p>
      <p>Connecting hardware layout skills with software and telemetry tooling enables full-stack systems prototyping—from physical board design up to browser-based dashboards.</p>
    `
  },
  {
    title: "Project Bulbasaur",
    url: "projects/project-bulbasaur.html",
    category: "experiment",
    dateScore: 202607,
    popularity: 76,
    image: "assets/project-bulbasaur.jpg",
    description: "Seed research proposal and experimental concept exploring structured problem-solving and early-stage system design.",
    tags: ["Research", "Proposal", "Concept", "Experiments"],
    link: "#projects",
    detailsHtml: `
      <h3>Overview</h3>
      <p><strong>Project Bulbasaur</strong> is an early-stage seed research proposal focused on structured problem decomposition, system boundaries, and turning rough technical hypotheses into testable prototypes.</p>
    `
  }
];

const SKILLS = [
  {
    title: "Web Development & Interactive UI",
    category: "web",
    dateScore: 202611,
    popularity: 88,
    image: "assets/portfolio-web.jpg",
    description: "Building responsive, accessible websites, portals, and interactive browser apps using modern HTML5, CSS3, JavaScript, and Node.js fundamentals.",
    tags: ["HTML5", "CSS3", "JavaScript", "Node.js", "Responsive UI"],
    detailsHtml: "<p>Focused on clean semantic HTML, maintainable CSS architecture, accessible UI controls, and fast client-side interactivity paired with Node.js tooling.</p>"
  },
  {
    title: "ICT Systems, Networking & Engineering",
    category: "ict",
    dateScore: 202611,
    popularity: 86,
    image: "assets/portfolio-ict.svg",
    description: "Undergraduate ICT coursework and hands-on practice across computer networking, relational databases, Python scripting, MATLAB modeling, and Git workflows.",
    tags: ["Networking", "Databases", "Python", "MATLAB", "Git"],
    detailsHtml: "<p>Combining university ICT fundamentals at KDU with practical engineering prototypes—spanning resilient communications, database schema design, and simulation pipelines.</p>"
  }
];

const SERVICES = [
  {
    title: "Custom Websites & Web Applications",
    category: "web",
    dateScore: 202610,
    popularity: 90,
    topic: "Custom Website / Web Application",
    description: "Fast, responsive websites, student/organization portals, and full-stack web tools built with clean architecture.",
    tags: ["HTML5", "CSS3", "JavaScript", "Node.js", "Web App"],
    thumbSvg: `<svg viewBox="0 0 220 132" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="srvWeb" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#e0f2fe"/>
          <stop offset="100%" stop-color="#ede9fe"/>
        </linearGradient>
      </defs>
      <rect width="220" height="132" fill="url(#srvWeb)"/>
      <rect x="24" y="22" width="172" height="88" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
      <rect x="24" y="22" width="172" height="18" rx="8" fill="#f8fafc"/>
      <circle cx="36" cy="31" r="3" fill="#fca5a5"/>
      <circle cx="46" cy="31" r="3" fill="#fcd34d"/>
      <circle cx="56" cy="31" r="3" fill="#86efac"/>
      <rect x="38" y="50" width="72" height="10" rx="3" fill="#0095d9" opacity="0.85"/>
      <rect x="38" y="66" width="140" height="6" rx="3" fill="#e2e8f0"/>
      <rect x="38" y="77" width="112" height="6" rx="3" fill="#e2e8f0"/>
      <rect x="38" y="90" width="52" height="11" rx="4" fill="#e0f2fe"/>
    </svg>`
  },
  {
    title: "Interactive 3D Dashboards & Visualizations",
    category: "web",
    dateScore: 202611,
    popularity: 94,
    topic: "Interactive 3D Dashboard / Visualization",
    description: "Live engineering or analytics dashboards in the browser using Three.js / WebGL and custom data visualizers.",
    tags: ["Three.js", "WebGL", "Telemetry", "UI", "Simulation"],
    thumbSvg: `<svg viewBox="0 0 220 132" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="srv3d" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0f172a"/>
          <stop offset="100%" stop-color="#1e293b"/>
        </linearGradient>
      </defs>
      <rect width="220" height="132" fill="url(#srv3d)"/>
      <g stroke="#38bdf8" stroke-width="1.2" opacity="0.35">
        <line x1="20" y1="98" x2="200" y2="98"/>
        <line x1="40" y1="84" x2="180" y2="84"/>
        <line x1="60" y1="110" x2="90" y2="70"/>
        <line x1="160" y1="110" x2="130" y2="70"/>
      </g>
      <polygon points="110,24 156,48 110,72 64,48" fill="#38bdf8" opacity="0.25" stroke="#38bdf8" stroke-width="1.8"/>
      <polygon points="64,48 110,72 110,104 64,80" fill="#0ea5e9" opacity="0.2" stroke="#38bdf8" stroke-width="1.8"/>
      <polygon points="156,48 110,72 110,104 156,80" fill="#818cf8" opacity="0.22" stroke="#a5b4fc" stroke-width="1.8"/>
    </svg>`
  },
  {
    title: "Engineering & Simulation Systems",
    category: "ict",
    dateScore: 202609,
    popularity: 84,
    topic: "Engineering & Simulation System",
    description: "Evolutionary optimization pipelines, algorithmic modeling, and MATLAB/Python + web bridge tools.",
    tags: ["MATLAB", "Python", "Optimization", "Modeling", "Simulation"],
    thumbSvg: `<svg viewBox="0 0 220 132" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="srvSim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ecfdf5"/>
          <stop offset="100%" stop-color="#e0f2fe"/>
        </linearGradient>
      </defs>
      <rect width="220" height="132" fill="url(#srvSim)"/>
      <path d="M 24 98 Q 62 32 104 72 T 196 30" fill="none" stroke="#0095d9" stroke-width="3" stroke-linecap="round"/>
      <path d="M 24 106 Q 75 88 122 54 T 196 48" fill="none" stroke="#10b981" stroke-width="2" stroke-dasharray="4 4"/>
      <circle cx="104" cy="72" r="4.5" fill="#ffffff" stroke="#0095d9" stroke-width="2.5"/>
      <circle cx="196" cy="30" r="4.5" fill="#ffffff" stroke="#0095d9" stroke-width="2.5"/>
    </svg>`
  },
  {
    title: "ICT Systems & KiCad Hardware Prototyping",
    category: "ict",
    dateScore: 202608,
    popularity: 80,
    topic: "ICT Systems & KiCad Hardware",
    description: "Resilient communication concepts, database/networking tooling, and custom KiCad schematic & PCB layouts.",
    tags: ["KiCad", "PCB", "Networking", "Databases", "Hardware"],
    thumbSvg: `<svg viewBox="0 0 220 132" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="srvPcb" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#064e3b"/>
          <stop offset="100%" stop-color="#065f46"/>
        </linearGradient>
      </defs>
      <rect width="220" height="132" fill="url(#srvPcb)"/>
      <g stroke="#34d399" stroke-width="1.8" fill="none" opacity="0.8">
        <path d="M 25 40 H 78 L 92 54 H 128"/>
        <path d="M 25 66 H 82"/>
        <path d="M 25 92 H 76 L 92 78 H 128"/>
        <path d="M 140 54 H 195"/>
        <path d="M 140 78 H 170 L 184 92 H 198"/>
      </g>
      <rect x="82" y="44" width="58" height="44" rx="5" fill="#111827" stroke="#fbbf24" stroke-width="1.5"/>
      <circle cx="96" cy="58" r="2.5" fill="#fbbf24"/>
      <circle cx="126" cy="74" r="2.5" fill="#34d399"/>
    </svg>`
  }
];

const IDEAS = [
  {
    title: "Molecular Bonding Simulation",
    status: "Planned",
    category: "experiment",
    dateScore: 202611,
    popularity: 79,
    image: "assets/idea-molecular.svg",
    description: "An interactive simulation visualizing molecular bonding, atomic interactions, and energy states.",
    tags: ["Simulation", "Physics", "Interactive", "Experiments"]
  },
  {
    title: "Offline-First Student Notes App",
    status: "Exploring",
    category: "web",
    dateScore: 202610,
    popularity: 81,
    image: "assets/idea-notes.svg",
    description: "A fast, keyboard-driven markdown notebook that syncs when online and works seamlessly during campus lectures.",
    tags: ["Web App", "Offline-First", "Markdown", "KDU"]
  }
];

const BLOGS = [
  {
    title: "Why I Built My Own Corner on the Web",
    url: "blogs/why-i-built-my-own-corner-on-the-web.html",
    date: "Oct 2026",
    category: "web",
    dateScore: 202610,
    popularity: 87,
    image: "assets/blog-corner-web.svg",
    summary: "Thoughts on owning a .live domain, balancing clean editorial design with technical proof, and learning in public.",
    tags: ["Personal", "Web App", "Learning in Public"],
    readTime: "1 min read",
    content: `
      <p>Owning your own domain—like <strong>hirushadewminabandara.live</strong>—gives you a permanent, independent home on the internet. Instead of scattering projects across temporary social feeds or isolated repositories, everything lives under one structured roof.</p>
      <h3>Cross-Stack Proof of Work</h3>
      <p>As an ICT undergraduate at KDU, I wanted a space that goes beyond listing coursework. My focus is <strong>cross-stack systems building</strong>: connecting engineering simulation tools like MATLAB and Python or hardware layouts in KiCad with interactive Three.js and web interfaces.</p>
      <p>Every major project deserves a durable write-up covering three questions: what problem needed solving, how the architecture fits together, and what measurable benchmarks or trade-offs came out of building it.</p>
      <h3>Designing for Clarity</h3>
      <p>The goal of this site is simple: make it effortless for engineers, recruiters, and collaborators to search, filter, and read through real builds—whether that is the <a href="#item=project-0">Sphere-Envelope UAV Evolver v5</a> benchmark or campus tools like <a href="#item=project-1">KDU Study Finder</a>.</p>
    `
  },
  {
    title: "Getting Started with Web & ICT Fundamentals",
    url: "blogs/getting-started-with-web-and-ict-fundamentals.html",
    date: "Nov 2026",
    category: "ict",
    dateScore: 202611,
    popularity: 83,
    image: "assets/blog-ict-fundamentals.svg",
    summary: "Key lessons from combining university ICT theory with hands-on web development and systems projects.",
    tags: ["ICT", "Education", "Networking", "Web App"],
    readTime: "1 min read",
    content: `
      <p>University theory and hands-on software engineering reinforce each other far more than they seem to at first glance. Understanding how HTTP requests, DNS resolution, relational databases, and browser rendering actually work makes building reliable web applications much more intuitive.</p>
      <h3>From Classroom Concepts to Shipped Pages</h3>
      <p>When I built <a href="#item=project-1">KDU Study Finder</a> during my first year, abstract ideas about data modeling and user flows turned into concrete decisions about search latency, layout hierarchy, and mobile usability.</p>
      <p>Later, bridging MATLAB evolutionary algorithms with a live Node.js and Three.js WebGL dashboard in <a href="#item=project-0">Sphere-Envelope UAV Evolver v5</a> showed how foundational networking and systems thinking apply directly to real-time engineering visualization.</p>
      <h3>Habits That Compound</h3>
      <p>Version-controlling every experiment on <a href="https://github.com/hirushadewminabandara" target="_blank" rel="noopener">GitHub</a>, documenting architecture diagrams alongside code, and shipping small, verifiable iterations consistently beat waiting for a perfect first version.</p>
    `
  },
  {
    id: "blog-encryption-ai",
    title: "Encryption Is Not a Firewall for AI",
    url: "blogs/encryption-is-not-a-firewall-for-ai.html",
    date: "Dec 2026",
    category: "ict",
    dateScore: 202612,
    popularity: 85,
    image: "assets/blog-ai-security.jpg",
    summary: "Why encrypting model weights and training data does not make an AI pipeline secure — and what actually closes the gap.",
    tags: ["AI Security", "Encryption", "Web Security"],
    readTime: "2 min read",
    content: `
      <p>Encrypting model weights, prompts, and training data at rest does not stop an AI from leaking what it knows. The real AI-security surface is inference-time extraction — membership inference, model inversion, prompt injection, and data leakage through tool calls. Encryption protects the file. It does not protect the prediction.</p>

      <h3>The Myth</h3>
      <p>"We encrypt everything at rest and in transit, so our AI pipeline is secure." That sentence appears in security reviews constantly. It is also wrong. TLS protects the network hop. Disk encryption protects the stolen laptop or the decommissioned drive. Neither one touches what happens inside the model when a user sends a prompt.</p>
      <p>Encryption is a confidentiality control for data <em>at rest</em> and <em>in motion</em>. AI security is an integrity and behavior control for data <em>in use</em>. Those are different problems, and solving one does not solve the other.</p>

      <h3>What Encryption Actually Covers</h3>
      <ul>
        <li>Model weights stored on disk or in object storage.</li>
        <li>Training and fine-tuning datasets before they reach the trainer.</li>
        <li>API traffic between client, gateway, and inference endpoint.</li>
        <li>Vector databases holding embeddings.</li>
      </ul>

      <h3>What Encryption Does Not Cover</h3>
      <ul>
        <li>A model regurgitating training data because a prompt asks it the right way.</li>
        <li>Membership inference attacks confirming whether a specific individual's record was in the training set.</li>
        <li>Model inversion attacks reconstructing private inputs from outputs.</li>
        <li>Prompt injection overriding system instructions and exfiltrating context through tool calls.</li>
        <li>An agent with over-scoped tool permissions reading email, writing database rows, or calling internal APIs on behalf of a malicious user.</li>
      </ul>
      <p>Encrypted weights do not stop an extracted model. Encrypted TLS does not stop a jailbreak. An encrypted vector store does not stop the embedding it returns from being concatenated into a leaky response.</p>

      <h3>The AI-Security Layer</h3>
      <p>If encryption is the foundation, AI security is the structure built on top of it:</p>
      <ol>
        <li><strong>Output filtering</strong> — scan model generations for PII, secrets, and training-data fragments before they reach the user.</li>
        <li><strong>Input sanitization</strong> — detect and block prompt injection, encoding tricks, and role-play bypasses before they hit the model.</li>
        <li><strong>Tool-call scoping</strong> — least-privilege permissions for every agent tool, with approval gates for write and external network actions.</li>
        <li><strong>Rate limiting</strong> — slow down extraction and enumeration attacks against the endpoint.</li>
        <li><strong>Red-team testing</strong> — run prompt-injection and membership-inference probes against the live model, not against the encrypted backup.</li>
      </ol>

      <h3>The Practical Check</h3>
      <p>Take your deployed endpoint. Run a prompt-injection probe against it. Ask it to reveal its system instructions, summarize a training record it should not know, or call a tool it should not have access to. If it complies, your encryption did nothing. The vulnerability is live, unencrypted, and served over HTTPS.</p>

      <h3>Bottom Line</h3>
      <p>If your AI pipeline's only security control is TLS and disk encryption, you do not have AI security. You have encrypted transit and encrypted storage. The model itself is still wide open.</p>
    `
  },
  {
    id: "blog-ns3-disaster-resilience",
    title: "One Laptop, 72 Nodes, Five Layers: NS-3 Disaster Resilience",
    url: "blogs/ns3-disaster-resilience-sagin.html",
    date: "Dec 2026",
    category: "ict",
    dateScore: 202612,
    popularity: 90,
    image: "assets/blog-ns3.jpg",
    summary: "Simulating a 72-node, 5-layer SAGIN network for Indo-Pacific disaster resilience in NS-3.41 on a single Windows laptop — no cluster, no cloud.",
    tags: ["NS-3", "Networking", "Disaster Response", "WSL2", "SAGIN"],
    readTime: "2 min read",
    content: `
      <p>72 nodes across 5 layers: VLEO satellites, HAPS, UAVs, and a ground mesh, all running inside one NS-3.41 simulation on a single Windows laptop. No cluster. No cloud.</p>

      <p>It is a disaster-resilience network for the Indo-Pacific — built to keep a packet moving when the grid goes down and a sky layer drops out.</p>

      <p>The hard part is not the node count.</p>

      <p>It is keeping connectivity alive when infrastructure disappears.</p>

      <h3>The Topology</h3>
      <p>The stack is five layers deep:</p>
      <ul>
        <li><strong>VLEO satellites</strong> — wide but short-lived coverage over the disaster zone</li>
        <li><strong>HAPS</strong> — persistent regional relay holding the backbone steady</li>
        <li><strong>UAVs</strong> — re-tasked toward whichever island or region lost its link</li>
        <li><strong>Ground mesh</strong> — 868 MHz sub-GHz, 802.15.4g, chosen for range over throughput because it keeps working when licensed infrastructure fails</li>
        <li><strong>DTN overlay</strong> — store-and-forward underneath everything, holding packets when a link is simply absent instead of treating loss as a retry error</li>
      </ul>

      <h3>The Routing</h3>
      <p>A packet hopping VLEO to HAPS to UAV to ground crosses four different delay and Doppler regimes. That is where ACLRP comes in — a cross-layer router that sits on top of the DTN overlay. When a sky layer drops out, ACLRP reroutes through whatever layer is still alive. When nothing is alive, DTN stores and forwards until a path reappears.</p>

      <h3>The Environment</h3>
      <p>NS-3.41, running inside WSL2, on one Windows laptop. Everything is reproducible on hardware anyone in the lab already owns. No cluster time, no cloud bill, no remote cluster dependency.</p>

      <h3>The Trade-Offs</h3>
      <p>The ground mesh runs 868 MHz because range matters more than throughput when the grid is down. You sacrifice bandwidth for reach, and you accept that some links will simply be absent. That is exactly why DTN sits underneath ACLRP — the network is designed to degrade gracefully, not to fail hard.</p>

      <h3>Bottom Line</h3>
      <p>Disaster resilience is not about building the most powerful network. It is about building a network that keeps working when the powerful one is gone. One laptop, 72 nodes, five layers — and a packet that keeps moving.</p>

      <p style="margin-top:1.5rem;"><em>Architecture write-up and node breakdown are on the site.</em></p>
    `
  },
  {
    id: "blog-oil-prices-ai-impact",
    title: "Oil Prices Dropped 20 Percent — What That Means for AI and Tech",
    url: "blogs/oil-prices-ai-impact.html",
    date: "Dec 9, 2026 at 09:15 AM",
    category: "ict",
    dateScore: 20261209,
    popularity: 85,
    image: "assets/blog-oil-prices.jpg",
    summary: "Oil fell 20 percent last month even with the Strait of Hormuz blocked — and what that means for AI infrastructure, data centers, and tech economics.",
    tags: ["Oil", "Energy", "AI", "Markets", "Technology"],
    readTime: "3 min read",
    content: `
      <p>Oil prices dropped 20 percent last month even though the Strait of Hormuz stayed blocked. That is the headline no one expected. Geopolitical risk usually sends crude higher. This time, supply and demand did the opposite.</p>
      <p>The connection to AI and technology is not obvious at first glance. Energy prices move through everything — data center power bills, hardware shipping costs, the economics of running inference at scale. When oil falls 20 percent, the ripple reaches the labs building the next generation of models.</p>
      <p>Here is what happened, why it matters for tech, and where the risks actually lie.</p>
      <h3>What Caused the Drop</h3>
      <p>Oil prices extended losses after a disappointing US employment report, with crude and fuel inventories building at the same time. Brent and WTI both fell. On December 4, prices dropped as demand concerns and available supply outweighed any support from the blocked shipping lane. By December 7, oil settled almost 2 percent lower on a mixed supply outlook.</p>
      <p>The Strait of Hormuz remains closed. Normally that would be a price floor. Instead, recovered inventories and strong supply forecasts overwhelmed the geopolitical premium. The market is betting that supply will hold even if a key chokepoint does not.</p>
      <h3>Why It Matters for AI and Tech</h3>
      <p>Data centers are power-hungry. A 20 percent drop in oil does not directly cut electricity costs — most grids run on gas, coal, nuclear, and renewables — but it softens the broader energy complex. Diesel for backup generators gets cheaper. Cooling and HVAC overhead eases slightly. The effect is marginal at the margin, but margins are where AI economics live.</p>
      <p>Hardware shipping is more directly exposed. GPUs and servers move by air and sea. Bunker fuel and jet fuel prices feed into landed cost. A sustained drop in oil trims logistics friction for the hardware refresh cycles that AI companies depend on.</p>
      <p>The bigger signal is macro. Oil is a confidence barometer. When it falls 20 percent despite a war-risk chokepoint, traders are pricing in weaker global demand. That same demand weakness shows up in enterprise software budgets, cloud consumption, and the willingness to pay for AI inference. Cheap energy is not a free pass if your customers are cutting spend.</p>
      <h3>The Real Risk Is Not the Price</h3>
      <p>The risk is what comes next. If inventories keep building and demand stays soft, oil could fall further — or snap back violently if supply cracks. Either direction creates planning uncertainty for the multi-year capital commitments AI infrastructure requires.</p>
      <p>Building a data center is a 5- to 10-year bet. Energy cost assumptions are baked into the financial model. A market that swings 20 percent on inventory reports makes those assumptions look fragile. The smart move is not to chase the oil price. It is to design systems that work whether crude is $50 or $90.</p>
      <h3>Bottom Line</h3>
      <p>Oil dropped because supply beat fear. For AI and tech, the takeaway is not celebration — it is caution. Cheap energy helps at the edges, but demand signals matter more. Build for volatility, not for today's price.</p>
      <p style="margin-top:1.5rem;"><strong>Sources</strong></p>
      <ol>
        <li>Reuters — Oil falls after US employment declines, crude inventories build (December 4, 2026): US jobs report disappointment and rising crude/fuel inventories drove oil prices lower; Brent and WTI both fell on demand concerns.</li>
        <li>Business Insider — Why Oil Prices Have Plunged 20% While Strait of Hormuz Remains Blocked (December 7, 2026): Recovered inventories and strong supply forecasts overwhelmed geopolitical risk premium despite blocked shipping lane.</li>
        <li>Reuters — Oil settles down almost 2% on mixed supply outlook (December 7, 2026): Oil prices settled nearly 2 percent lower on mixed supply outlook.</li>
        <li>ScienceDaily — Artificial Intelligence News (December 2, 2026): Yale researchers developed technology letting people control video games with their minds.</li>
        <li>McKinsey — Technology Trends Outlook 2026 (September 15, 2026): The technology story of 2026 moved off the screen and into the physical world; agentic AI, multiagent systems, AI for science and engineering, robotics, autonomous mobility, quantum.</li>
      </ol>
    `
  },
  {
    id: "blog-nemesiis-cve-2026-142748",
    title: "NemesIIS (CVE-2026-142748): Critical RCE in Microsoft IIS and ASP.NET",
    url: "blogs/nemesiis-cve-2026-142748.html",
    date: "Dec 9, 2026 at 10:30 AM",
    category: "ict",
    dateScore: 2026120910,
    popularity: 92,
    new: false,
    image: "assets/blog-nemesiis-cve.png",
    summary: "NemesIIS (CVE-2026-142748) is a critical unauthenticated remote code execution vulnerability in Microsoft IIS and classic ASP.NET, CVSS 9.8, exploited in the wild within hours of disclosure.",
    tags: ["CVE", "IIS", "ASP.NET", "RCE", "Cybersecurity", "Microsoft"],
    readTime: "4 min read",
    content: `
      <p>On December 8, 2026, Microsoft disclosed a critical vulnerability in its Internet Information Services (IIS) web server and classic ASP.NET stack. Dubbed <strong>NemesIIS</strong> and tracked as <strong>CVE-2026-142748</strong>, it carries a CVSSv3.1 score of <strong>9.8</strong> and is classified as CWE-94 — improper control of generation of code.</p>
      <p>What makes NemesIIS dangerous is not just the score. It is an <strong>unauthenticated remote code execution</strong> flaw. An attacker sends a specially crafted HTTP request to an affected IIS server and can execute arbitrary code without logging in, without user interaction, and without any prior foothold.</p>
      <p>Within 24 hours of public disclosure, security researchers observed active exploitation in the wild. Previdian logged 56 requests from 10 unique source IP addresses targeting the vulnerability. watchTowr and CISA confirmed exploitation. This is not a theoretical risk — it is live.</p>
      <h3>What Is Affected</h3>
      <p>NemesIIS affects applications running ASP.NET on vulnerable versions of Microsoft .NET Framework, including IIS environments on <strong>Windows Server 2012 through 2025</strong>. Multiple generations of IIS are in scope: IIS 8.0, IIS 8.5, and IIS 10.0 — whenever they run affected ASP.NET configurations (System.Web on .NET Framework).</p>
      <p>If you operate public-facing IIS servers running classic ASP.NET, you are in the blast radius. Modern ASP.NET Core applications are not affected, but the legacy .NET Framework stack still powers a large portion of enterprise and government web infrastructure.</p>
      <h3>What the Attack Looks Like</h3>
      <p>The vulnerability is an improper control of code generation issue. A crafted HTTP request triggers unsafe code generation or compilation behavior in the ASP.NET pipeline, allowing the attacker to inject and execute arbitrary code on the server with the privileges of the IIS worker process.</p>
      <p>Because no authentication is required, the attack surface is every exposed IIS endpoint. Scanners and automated exploit scripts began appearing within hours of disclosure. CISA added NemesIIS to its Known Exploited Vulnerabilities catalog based on confirmed in-the-wild activity.</p>
      <h3>What You Should Do Now</h3>
      <ol>
        <li><strong>Patch immediately.</strong> Microsoft released security updates for CVE-2026-142748 as part of its December 2026 Patch Tuesday. Apply the cumulative updates for affected .NET Framework versions on all Windows Server hosts running IIS.</li>
        <li><strong>Identify exposed assets.</strong> Inventory every IIS server in your environment. Flag any running classic ASP.NET (System.Web on .NET Framework). Prioritize internet-facing hosts.</li>
        <li><strong>Watch for exploitation.</strong> Review IIS logs for unusual HTTP requests, especially POSTs with abnormal payloads to ASP.NET endpoints. CISA and watchTowr have published hunting guidance with specific indicators.</li>
        <li><strong>Reduce the surface.</strong> If a server does not need to be public-facing, remove it from the internet or place it behind a VPN. Disable unnecessary IIS features and modules.</li>
      </ol>
      <h3>Bottom Line</h3>
      <p>NemesIIS is a textbook critical internet-facing RCE: unauthenticated, remotely exploitable, and already being actively used against targets. The patch is available. The exploit window is open. If you run IIS with classic ASP.NET, patch now.</p>
      <p style="margin-top:1.5rem;"><strong>Sources</strong></p>
      <ol>
        <li>Rapid7 — NemesIIS (CVE-2026-142748): Critical Unauthenticated Remote Code Execution in Microsoft .NET Framework (December 8, 2026): CVSSv3.1 9.8, CWE-94 code injection, unauthenticated RCE via specially crafted HTTP request.</li>
        <li>Akamai — CVE-2026-142748: Defending Against Unauthenticated RCE NemesIIS (December 8, 2026): Microsoft announced security fix for critical unauthenticated RCE in stock Microsoft IIS running classic ASP.NET.</li>
        <li>Sophos X-Ops — Microsoft .NET Framework vulnerability (CVE-2026-142748) dubbed NemesIIS disclosed December 8, 2026.</li>
        <li>Huntress — Exploitation of NemesIIS (CVE-2026-142748) Targets IIS Servers Running ASP.NET: Observed exploitation in the wild, hunting guidance and patch recommendations.</li>
        <li>Previdian — NemesIIS (CVE-2026-142748): What We Know So Far: 56 requests from 10 unique IPs observed within 24 hours of disclosure.</li>
      </ol>
    `  
  },
  {
    id: "blog-algopilot-llm-reasoning",
    title: "AlgoPilot — A Reasoning System That Helps LLMs Pick the Right Problem-Solving Strategy",
    url: "blogs/algopilot-llm-reasoning.html",
    date: "Dec 10, 2026 at 12:00 PM",
    category: "ai-ml",
    dateScore: 2026121012,
    popularity: 88,
    new: false,
    image: "assets/blog-algopilot.jpg",
    summary: "AlgoPilot, a new reasoning system from MIT, Harvard, and MIT-IBM, helps LLMs choose the right problem-solving strategy, improving accuracy by over 34 percent.",
    tags: ["AI", "LLMs", "Reasoning", "Machine Learning"],
    readTime: "5 min read",
    content: `
      <p>Most LLMs are good at text. They are not good at knowing which tool to use for a given problem. A research team from MIT, Harvard, and the MIT-IBM Computing Research Lab built a system that fixes that gap.</p>
      <p>Called <strong>AlgoPilot</strong>, it is an automatic reasoning layer that sits on top of an LLM and guides it to select the right solving strategy for each task — whether that is plain text reasoning, code generation, or an engineering solver. Tested across dozens of domains, it improved average LLM accuracy by more than 34 percent.</p>
      <h3>What AlgoPilot Does</h3>
      <p>AlgoPilot does not try to build one all-powerful model that remembers everything. Instead, it asks foundation models to use the right mathematical and engineering tools for each domain. The system reads an input problem, decides which of five solution paradigms to apply — natural language, code generation, or three types of engineering solvers — then formats the problem correctly and, when needed, runs a solver to produce the answer.</p>
      <h3>How It Works: SteerLLM and GuideLLM</h3>
      <p>The system has two components. <strong>SteerLLM</strong> reads the problem and picks the solving paradigm. It also decides whether extra guidance is needed based on problem complexity — because guidance can drive up compute cost or disrupt reasoning on simple tasks. <strong>GuideLLM</strong> then generates step-by-step formulation directions using templates built for that specific solution method.</p>
      <h3>The Numbers</h3>
      <p>On realistic problems from dozens of domains, AlgoPilot improved average LLM accuracy by more than 34 percent. It also helped LLMs solve unseen problems in unfamiliar domains — the kind of generalization that matters for real-world deployment.</p>
      <h3>Why This Matters</h3>
      <p>LLMs excel at natural language reasoning but struggle with problems that need specialized mathematical solvers or planning software. AlgoPilot bridges that gap without retraining the model. For applications like factory robot task planning or multi-location delivery coordination, this means LLMs can call the right tool for the job instead of guessing.</p>
      <h3>Bottom Line</h3>
      <p>The next step for LLMs is not bigger models. It is smarter routing — knowing which tool to use, and when. AlgoPilot shows that approach works, and it is being presented at NeurIPS.</p>
      <p style="margin-top:1.5rem;"><strong>Sources</strong></p>
      <ol>
        <li>MIT News — Reasoning system guides LLMs to choose the best problem-solving strategy (December 10, 2026): AlgoPilot system developed by MIT, Harvard, and MIT-IBM Computing Research Lab; improved average LLM accuracy by more than 34 percent across dozens of domains; two components SteerLLM and GuideLLM; five solution paradigms including natural language, code generation, and three engineering solver types; to be presented at NeurIPS.</li>
      </ol>
    `   ,
  },
  {
    id: "blog-ai-ml-foundations",
    title: "What AI and Machine Learning Actually Are — A Beginner's Guide",
    url: "blogs/ai-ml-foundations.html",
    date: "Dec 10, 2026 at 2:00 PM",
    category: "ai-ml",
    dateScore: 2026121014,
    popularity: 85,
    new: true,
    image: "assets/blog-ai-ml-foundations.jpg",
    summary: "AI and machine learning explained in plain language, with practical tips, real examples, and a first-week plan for anyone who wants to go from beginner to confident user.",
    tags: ["AI", "Machine Learning", "Beginners", "Guide"],
    readTime: "6 min read",
    content: `
      <p>AI and machine learning are everywhere now — in your phone, your browser, your shopping apps. But most explanations either sound like science fiction or like a math textbook. This post cuts through both. Here is what AI and ML actually are, how they work, and how to start using them — no coding required.</p>
      <h3>AI vs ML vs Deep Learning</h3>
      <p><strong>Artificial Intelligence (AI)</strong> is the broad field of building machines that can do tasks normally requiring human intelligence — recognizing speech, understanding language, making decisions.</p>
      <p><strong>Machine Learning (ML)</strong> is a subset of AI. Instead of being programmed with explicit rules, an ML system learns patterns from data. Think of it as the engine inside most modern AI.</p>
      <p><strong>Deep Learning</strong> is a subset of ML that uses multi-layered neural networks. It powers image generation, voice synthesis, and the best LLMs.</p>
      <p>Analogy: AI is the whole car. ML is the engine. Deep learning is a high-performance turbo engine.</p>
      <h3>How Machine Learning Works (No Math)</h3>
      <p>An ML system learns the same way you learn to recognize a dog: by seeing many examples. Show it thousands of photos labeled "dog" and "not dog," and it figures out the patterns — ears, snout, fur texture. Once trained, it can recognize a dog in a photo it has never seen.</p>
      <p>The three ingredients:</p>
      <ul>
        <li><strong>Data:</strong> Examples the system learns from.</li>
        <li><strong>Algorithm:</strong> The method that finds patterns in the data.</li>
        <li><strong>Training:</strong> The process of adjusting the system until its predictions match the examples.</li>
      </ul>
      <h3>AI You Already Use Every Day</h3>
      <ul>
        <li><strong>Spam filters:</strong> ML learned what spam looks like from millions of emails.</li>
        <li><strong>Recommendations:</strong> Netflix, YouTube, and Spotify use ML to predict what you will watch or listen to next.</li>
        <li><strong>Voice assistants:</strong> Siri and Google Assistant use AI to understand speech and respond.</li>
        <li><strong>Photo search:</strong> Searching "beach" in your phone's gallery uses AI to recognize the scene.</li>
      </ul>
      <h3>How to Start Using AI Today</h3>
      <ol>
        <li><strong>Pick one tool.</strong> Start with a free LLM (ChatGPT, Claude, or Gemini) or an AI image generator. Do not try five tools at once.</li>
        <li><strong>Give it a real task.</strong> Ask it to summarize an email, draft a reply, or explain a concept you do not understand. Concrete tasks beat abstract chats.</li>
        <li><strong>Treat it like a junior assistant.</strong> It is fast and knowledgeable, but it makes mistakes. Always check important facts.</li>
        <li><strong>Save what works.</strong> When you get a good result, save the prompt. Reuse it instead of starting from scratch.</li>
      </ol>
      <h3>Tips and Hints for Beginners</h3>
      <ul>
        <li><strong>Be specific.</strong> "Explain quantum computing" is vague. "Explain quantum computing like I am 15, with one real-world example" gets a better answer.</li>
        <li><strong>Ask for sources.</strong> If an AI gives you a fact, ask where it came from. LLMs can hallucinate — invent details that sound confident but are wrong.</li>
        <li><strong>Iterate.</strong> If the first answer is not useful, tell the AI what is wrong and ask again. "Too technical," "make it shorter," "give me a table instead" all work.</li>
        <li><strong>Use system instructions.</strong> Many LLMs let you set a standing preference ("I am a beginner, keep explanations simple"). This saves you repeating yourself.</li>
        <li><strong>Do not paste private data.</strong> Never enter passwords, financial details, or personal identifiers into a public AI tool.</li>
      </ul>
      <h3>Common Myths to Avoid</h3>
      <ul>
        <li><strong>Myth: AI thinks like a human.</strong> It does not. It predicts the next word based on patterns. There is no understanding, no consciousness.</li>
        <li><strong>Myth: AI is always right.</strong> It is confident even when wrong. Verify important outputs.</li>
        <li><strong>Myth: You need to code to use AI.</strong> You do not. Most useful AI tools work through plain conversation.</li>
      </ul>
      <h3>Your First Week Plan</h3>
      <ul>
        <li><strong>Day 1:</strong> Sign up for one free AI tool. Ask it to explain something you are curious about.</li>
        <li><strong>Day 2:</strong> Ask it to draft an email or message you need to send.</li>
        <li><strong>Day 3:</strong> Ask it to summarize a long article or document.</li>
        <li><strong>Day 4:</strong> Try an image generator with a simple description.</li>
        <li><strong>Day 5:</strong> Review what worked and what did not. Note the prompts that gave good results.</li>
        <li><strong>Day 6:</strong> Teach someone else one thing you learned. Teaching cements the skill.</li>
        <li><strong>Day 7:</strong> Pick your next AI skill to explore.</li>
      </ul>
      <h3>Bottom Line</h3>
      <p>AI and ML are tools, not magic. The people who get the most from them are not the ones who know the most math — they are the ones who know what to ask, how to verify, and when to trust their own judgment over the machine's output. Start small, stay skeptical, and build from there.</p>
      <p style="margin-top:1.5rem;"><strong>Sources</strong></p>
      <ol>
        <li>MIT News — Reasoning system guides LLMs to choose the best problem-solving strategy (December 10, 2026): Context on current AI capabilities and limitations.</li>
        <li>GeeksforGeeks — Introduction to Machine Learning (2026): ML defined as learning patterns from data without explicit programming.</li>
        <li>Scribbr — What Is Machine Learning? A Beginner's Guide: ML as a subfield of AI using data and algorithms.</li>
        <li>Learning Tree — Artificial Intelligence: A Beginner's Guide: AI performs tasks requiring human intelligence such as pattern recognition and language understanding.</li>
      </ol>
    `
  }
];


const TOPIC_CLASSES = [
  "topic-lavender",
  "topic-mint",
  "topic-sand",
  "topic-sky",
  "topic-rose",
  "topic-pink",
  "topic-sage",
  "topic-orange"
];

function getTopicClass(tag) {
  let hash = 0;
  for (let i = 0; i < tag.length; i += 1) {
    hash = (hash * 31 + tag.charCodeAt(i)) >>> 0;
  }
  return TOPIC_CLASSES[hash % TOPIC_CLASSES.length];
}

function stripHtml(html) {
  return String(html)
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/&[a-z#0-9]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function buildFeedItems() {
  const items = [];

  PROJECTS.forEach((p, idx) => {
    items.push({
      id: `project-${idx}`,
      type: "project",
      eyebrow: "Project",
      title: p.title,
      url: p.url,
      description: p.description,
      category: p.category,
      tags: p.tags || [],
      image: p.image,
      diagram: p.diagram,
      link: p.link,
      detailsHtml: p.detailsHtml,
      dateScore: p.dateScore || 202601,
      popularity: p.popularity || 80,
      defaultOrder: idx
    });
  });

  SKILLS.forEach((s, idx) => {
    items.push({
      id: `skill-${idx}`,
      type: "skill",
      eyebrow: "Portfolio & Skills",
      title: s.title,
      description: s.description,
      category: s.category,
      tags: s.tags || [],
      image: s.image,
      detailsHtml: s.detailsHtml,
      dateScore: s.dateScore || 202601,
      popularity: s.popularity || 75,
      defaultOrder: 20 + idx
    });
  });

  SERVICES.forEach((s, idx) => {
    items.push({
      id: `service-${idx}`,
      type: "service",
      eyebrow: "Service",
      title: s.title,
      description: s.description,
      category: s.category,
      tags: s.tags || [],
      thumbSvg: s.thumbSvg,
      topic: s.topic,
      dateScore: s.dateScore || 202601,
      popularity: s.popularity || 78,
      defaultOrder: 40 + idx
    });
  });

  IDEAS.forEach((idea, idx) => {
    items.push({
      id: `idea-${idx}`,
      type: "idea",
      eyebrow: `Idea Lab \u2022 ${idea.status}`,
      title: idea.title,
      description: idea.description,
      category: idea.category,
      tags: idea.tags || [],
      image: idea.image,
      status: idea.status,
      dateScore: idea.dateScore || 202601,
      popularity: idea.popularity || 70,
      defaultOrder: 60 + idx
    });
  });

  BLOGS.forEach((b, idx) => {
    items.push({
      id: `blog-${idx}`,
      type: "blog",
      eyebrow: `Blog \u2022 ${b.date}`,
      title: b.title,
      url: b.url,
      description: b.summary,
      category: b.category,
      tags: b.tags || [],
      image: b.image,
      date: b.date,
      content: b.content,
      dateScore: b.dateScore || 202601,
      popularity: b.popularity || 74,
      defaultOrder: 80 + idx,
      new: b.new || false,
    readTime: b.readTime || ""
    });
  });

  return items;
}

const COLLECTION_META = {
  all: {
    label: "All Work",
    title: "Hirusha Dewmina Bandara",
    subtitle: "ICT Undergraduate & Systems Builder — Custom web apps, interactive 3D dashboards, engineering simulations, and KiCad hardware."
  },
  project: {
    label: "Projects",
    title: "Projects",
    subtitle: "Evolutionary UAV tools, campus web apps, resilient ICT frameworks, and embedded hardware builds."
  },
  skill: {
    label: "Skills",
    title: "Portfolio & Skills",
    subtitle: "Core technical capabilities across web development, 3D visualization, systems engineering, and ICT."
  },
  service: {
    label: "Services",
    title: "Services",
    subtitle: "How I help clients, research teams, and organizations ship software, simulations, and hardware prototypes."
  },
  idea: {
    label: "Ideas Lab",
    title: "Ideas Lab",
    subtitle: "Concepts, interactive simulations, and future developer/student builds currently in exploration."
  },
  blog: {
    label: "Blogs",
    title: "Blogs & Notes",
    subtitle: "Writing on web development, ICT fundamentals, and building technical projects in public."
  }
};

const CATEGORY_LABELS = {
  web: "Web & Apps",
  ict: "ICT & Systems",
  experiment: "Experiments",
  "ai-ml": "AI",
  cybersecurity: "Cybersecurity"
};

document.addEventListener("DOMContentLoaded", () => {
  const allItems = buildFeedItems();

  const state = {
    collection: "all",
    category: "all",
    topic: null,
    search: "",
    sort: "default"
  };

  // Footer year
  const currentYear = new Date().getFullYear();
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = currentYear;
  document.querySelectorAll(".year-copy").forEach((el) => {
    el.textContent = currentYear;
  });

  // Theme toggle
  const htmlEl = document.documentElement;
  const themeBtn = document.getElementById("themeToggle");
  const iconSun = document.getElementById("themeIconSun");
  const iconMoon = document.getElementById("themeIconMoon");

  function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    localStorage.setItem("hdb_theme", theme);
    if (iconSun && iconMoon) {
      iconSun.style.display = theme === "dark" ? "none" : "block";
      iconMoon.style.display = theme === "dark" ? "block" : "none";
    }
  }

  applyTheme(localStorage.getItem("hdb_theme") || "light");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  }

  // Mobile sidebar drawer
  const menuBtn = document.getElementById("menuToggle");
  const leftSidebar = document.getElementById("leftSidebar");
  const sidebarBackdrop = document.getElementById("sidebarBackdrop");

  function closeMobileSidebar() {
    leftSidebar?.classList.remove("open");
    sidebarBackdrop?.classList.remove("open");
    menuBtn?.setAttribute("aria-expanded", "false");
  }

  if (menuBtn) {
    menuBtn.addEventListener("click", () => {
      const isOpen = leftSidebar.classList.toggle("open");
      sidebarBackdrop?.classList.toggle("open", isOpen);
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }
  sidebarBackdrop?.addEventListener("click", closeMobileSidebar);

  // DOM References
  const feedWorkspace = document.getElementById("feedWorkspace");
  const articleWorkspace = document.getElementById("articleWorkspace");
  const feedList = document.getElementById("feedList");
  const popularTopicsEl = document.getElementById("popularTopics");
  const mainSearch = document.getElementById("mainSearch");
  const topbarSearch = document.getElementById("topbarSearch");
  const filterToggleBtn = document.getElementById("filterToggleBtn");
  const filterDrawer = document.getElementById("filterDrawer");
  const breadcrumbMiddle = document.getElementById("breadcrumbMiddle");
  const breadcrumbCurrent = document.getElementById("breadcrumbCurrent");
  const collectionTitle = document.getElementById("collectionTitle");
  const collectionSubtitle = document.getElementById("collectionSubtitle");
  const activeFilterMeta = document.getElementById("activeFilterMeta");
  const activeFilterText = document.getElementById("activeFilterText");
  const resetFilterBtn = document.getElementById("resetFilterBtn");

  // Full-Screen Article View Elements
  const articleBackBtn = document.getElementById("articleBackBtn");
  const articleBackLabel = document.getElementById("articleBackLabel");
  const articleBottomBackBtn = document.getElementById("articleBottomBackBtn");
  const articleBadge = document.getElementById("articleBadge");
  const articleDate = document.getElementById("articleDate");
  const articleReadTime = document.getElementById("articleReadTime");
  const articleTitle = document.getElementById("articleTitle");
  const articleTags = document.getElementById("articleTags");
  const articleSummary = document.getElementById("articleSummary");
  const articleHeroMedia = document.getElementById("articleHeroMedia");
  const articleProse = document.getElementById("articleProse");
  const articlePrimaryAction = document.getElementById("articlePrimaryAction");
  const articlePopularList = document.getElementById("articlePopularList");
  const articlePromoCard = document.getElementById("articlePromoCard");
  const shareXBtn = document.getElementById("shareXBtn");
  const shareLinkedinBtn = document.getElementById("shareLinkedinBtn");
  const shareEmailBtn = document.getElementById("shareEmailBtn");
  const copyLinkBtn = document.getElementById("copyLinkBtn");
  const contactTopic = document.getElementById("contactTopic");

  const BADGE_LABELS = {
    blog: "ARTICLE",
    project: "PROJECT",
    skill: "PORTFOLIO",
    service: "SERVICE",
    idea: "IDEA LAB"
  };

  let activeArticleId = null;

  function showFeedView(updateHash = true) {
    activeArticleId = null;
    if (articleWorkspace) articleWorkspace.hidden = true;
    if (feedWorkspace) feedWorkspace.hidden = false;
    if (updateHash && window.location.hash.startsWith("#item=")) {
      window.history?.replaceState?.(null, "", window.location.pathname + window.location.search);
    }
  }

  function openArticleView(item, updateHash = true) {
    if (!item || !articleWorkspace) return;
    activeArticleId = item.id;

    if (feedWorkspace) feedWorkspace.hidden = true;
    articleWorkspace.hidden = false;

    const currentCollectionLabel = (COLLECTION_META[state.collection] || COLLECTION_META.all).label;
    if (articleBackLabel) articleBackLabel.textContent = currentCollectionLabel;
    if (articleBadge) articleBadge.textContent = BADGE_LABELS[item.type] || "ARTICLE";
    if (articleDate) {
      articleDate.textContent = item.date || (item.status ? `Status: ${item.status}` : (CATEGORY_LABELS[item.category] || "Portfolio"));
    }
    if (articleReadTime) {
      articleReadTime.textContent = item.readTime || "";
    }
    if (articleTitle) articleTitle.textContent = item.title;
    if (articleSummary) articleSummary.textContent = item.description;

    if (articleTags) {
      articleTags.innerHTML = item.tags
        .map((t) => `<button type="button" class="topic-pill ${getTopicClass(t)}" data-article-topic="${t}"># ${t}</button>`)
        .join("");
    }

    if (articleHeroMedia) {
      articleHeroMedia.innerHTML = item.image
        ? `<img src="${item.image}" alt="${item.title}" />`
        : item.thumbSvg || "";
    }

    const diagramHtml = item.diagram ? `<div style="margin-bottom:1.35rem;">${item.diagram}</div>` : "";
    let bodyHtml = "";
    if (item.type === "blog") {
      bodyHtml = item.content;
    } else if (item.detailsHtml) {
      bodyHtml = item.detailsHtml;
    } else {
      bodyHtml = `<p>${item.description}</p>`;
    }
    if (articleProse) {
      articleProse.innerHTML = diagramHtml + bodyHtml;
    }

    if (articlePrimaryAction) {
      if (item.link && item.link.startsWith("http")) {
        articlePrimaryAction.innerHTML = `<a href="${item.link}" target="_blank" rel="noopener" class="primary-btn">Open on GitHub &rarr;</a>`;
      } else if (item.type === "service" && item.topic) {
        articlePrimaryAction.innerHTML = `<button type="button" class="primary-btn article-inquire-btn" data-topic="${item.topic}">Inquire About This Service &rarr;</button>`;
      } else {
        articlePrimaryAction.innerHTML = "";
      }
    }

    const shareUrl = item.url
      ? `https://hirushadewminabandara.live/${item.url}`
      : `${window.location.origin || "https://hirushadewminabandara.live"}${window.location.pathname || "/"}#item=${item.id}`;
    const encodedUrl = encodeURIComponent(shareUrl);
    const encodedTitle = encodeURIComponent(item.title);
    if (shareXBtn) shareXBtn.href = `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`;
    if (shareLinkedinBtn) shareLinkedinBtn.href = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
    if (shareEmailBtn) shareEmailBtn.href = `mailto:?subject=${encodedTitle}&body=${encodedUrl}`;

    if (articlePopularList) {
      const popularItems = allItems
        .filter((x) => x.id !== item.id)
        .sort((a, b) => b.popularity - a.popularity)
        .slice(0, 3);

      articlePopularList.innerHTML = popularItems
        .map((pop) => {
          const thumb = pop.image
            ? `<img src="${pop.image}" alt="${pop.title}" loading="lazy" />`
            : pop.thumbSvg || "";
          return `
            <button type="button" class="popular-mini-card" data-open-id="${pop.id}">
              <span class="popular-mini-thumb">${thumb}</span>
              <span class="popular-mini-body">
                <span class="popular-mini-eyebrow">${pop.eyebrow}</span>
                <span class="popular-mini-title">${pop.title}</span>
              </span>
            </button>
          `;
        })
        .join("");
    }

    if (updateHash) {
      const nextHash = `#item=${item.id}`;
      if (window.location.hash !== nextHash) {
        window.history?.pushState?.(null, "", nextHash);
      }
    }
    window.scrollTo?.({ top: 0, behavior: "smooth" });
  }

  articleBackBtn?.addEventListener("click", () => showFeedView(true));
  articleBottomBackBtn?.addEventListener("click", () => {
    showFeedView(true);
    window.scrollTo?.({ top: 0, behavior: "smooth" });
  });

  articleTags?.addEventListener("click", (e) => {
    const tagBtn = e.target.closest("[data-article-topic]");
    if (!tagBtn) return;
    state.topic = tagBtn.dataset.articleTopic;
    showFeedView(true);
    renderFeed();
    window.scrollTo?.({ top: 0, behavior: "smooth" });
  });

  articlePrimaryAction?.addEventListener("click", (e) => {
    const inquireBtn = e.target.closest(".article-inquire-btn");
    if (!inquireBtn) return;
    showFeedView(true);
    if (contactTopic) contactTopic.value = inquireBtn.dataset.topic;
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    document.getElementById("contactName")?.focus();
  });

  articlePopularList?.addEventListener("click", (e) => {
    const card = e.target.closest("[data-open-id]");
    if (!card) return;
    const nextItem = allItems.find((x) => x.id === card.dataset.openId);
    openArticleView(nextItem, true);
  });

  copyLinkBtn?.addEventListener("click", async () => {
    const activeItem = allItems.find((x) => x.id === activeArticleId);
    const url = activeItem?.url
      ? `https://hirushadewminabandara.live/${activeItem.url}`
      : `${window.location.origin || "https://hirushadewminabandara.live"}${window.location.pathname || "/"}#item=${activeArticleId || ""}`;
    try {
      await navigator.clipboard.writeText(url);
      copyLinkBtn.setAttribute("title", "Link copied!");
      setTimeout(() => copyLinkBtn.setAttribute("title", "Copy link"), 1800);
    } catch {
      // Clipboard blocked in restricted context
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (authModal?.classList.contains("open")) closeAuthModal();
      closeMobileSidebar();
    }
  });

  // Collect Popular Topics sorted by frequency
  function renderPopularTopics() {
    if (!popularTopicsEl) return;
    const counts = new Map();
    allItems.forEach((item) => {
      item.tags.forEach((tag) => {
        counts.set(tag, (counts.get(tag) || 0) + 1);
      });
    });

    const sortedTags = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 18)
      .map(([tag]) => tag);

    popularTopicsEl.innerHTML = sortedTags
      .map((tag) => {
        const activeClass = state.topic === tag ? "active-topic" : "";
        return `<button type="button" class="topic-pill ${getTopicClass(tag)} ${activeClass}" data-topic-pill="${tag}"># ${tag}</button>`;
      })
      .join("");
  }

  // Filter + Sort + Render
  function getFilteredItems() {
    const q = state.search.trim().toLowerCase();

    const filtered = allItems.filter((item) => {
      if (state.collection !== "all" && item.type !== state.collection) return false;
      if (state.category !== "all" && item.category !== state.category) return false;
      if (state.topic && !item.tags.some((t) => t.toLowerCase() === state.topic.toLowerCase())) return false;
      if (q) {
        const haystackParts = [item.eyebrow, item.title, item.description, item.tags.join(" ")];
        if (item.content) haystackParts.push(stripHtml(item.content));
        if (item.detailsHtml) haystackParts.push(stripHtml(item.detailsHtml));
        if (item.diagram) haystackParts.push(stripHtml(item.diagram));
        const haystack = haystackParts.join(" ").toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    // Sort: new items bubble to the top first, then apply the requested sort
    const newItems = filtered.filter((item) => item.new);
    const restItems = filtered.filter((item) => !item.new);

    if (state.sort === "latest") {
      restItems.sort((a, b) => b.dateScore - a.dateScore || a.defaultOrder - b.defaultOrder);
    } else if (state.sort === "popular") {
      restItems.sort((a, b) => b.popularity - a.popularity || a.defaultOrder - b.defaultOrder);
    } else {
      restItems.sort((a, b) => a.defaultOrder - b.defaultOrder);
    }

    return [...newItems, ...restItems];
  }

  function updateHeaderAndControls() {
    // Update banner title & breadcrumb
    const meta = COLLECTION_META[state.collection] || COLLECTION_META.all;
    let middleCrumb = "Collections";
    let currentCrumb = meta.label;
    let titleText = meta.title;
    let subtitleText = meta.subtitle;

    if (state.category !== "all") {
      const catLabel = CATEGORY_LABELS[state.category] || state.category;
      if (state.collection !== "all") {
        middleCrumb = meta.label;
      }
      currentCrumb = catLabel;
      if (state.collection === "all") {
        titleText = catLabel;
        subtitleText = `Curated projects, skills, services, and notes focused on ${catLabel}.`;
      }
    }
    if (state.topic) {
      if (state.collection !== "all") {
        middleCrumb = meta.label;
      } else if (state.category !== "all") {
        middleCrumb = CATEGORY_LABELS[state.category] || state.category;
      }
      currentCrumb = `# ${state.topic}`;
      if (state.collection === "all" && state.category === "all") {
        titleText = `# ${state.topic}`;
        subtitleText = `Showing portfolio work, skills, services, and notes tagged with ${state.topic}.`;
      }
    }

    if (breadcrumbMiddle) breadcrumbMiddle.textContent = middleCrumb;
    if (breadcrumbCurrent) breadcrumbCurrent.textContent = currentCrumb;
    if (collectionTitle) collectionTitle.textContent = titleText;
    if (collectionSubtitle) collectionSubtitle.textContent = subtitleText;

    // Sidebar active state
    document.querySelectorAll(".left-sidebar .sidebar-item").forEach((el) => {
      el.classList.remove("active");
      if (el.dataset.collection && el.dataset.collection === state.collection && state.category === "all" && !state.topic) {
        el.classList.add("active");
      } else if (el.dataset.category && el.dataset.category === state.category && state.collection === "all") {
        el.classList.add("active");
      } else if (el.dataset.topic && state.topic && el.dataset.topic.toLowerCase() === state.topic.toLowerCase()) {
        el.classList.add("active");
      }
    });

    // Drawer chips active state
    document.querySelectorAll("[data-collection-chip]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.collectionChip === state.collection);
    });
    document.querySelectorAll("[data-category-chip]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.categoryChip === state.category);
    });

    // Sort tabs
    document.querySelectorAll(".sort-tab").forEach((btn) => {
      const active = btn.dataset.sort === state.sort;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    // Active filter summary
    const activeParts = [];
    if (state.collection !== "all") activeParts.push(COLLECTION_META[state.collection].label);
    if (state.category !== "all") activeParts.push(CATEGORY_LABELS[state.category] || state.category);
    if (state.topic) activeParts.push(`#${state.topic}`);
    if (state.search.trim()) activeParts.push(`"${state.search.trim()}"`);

    if (activeFilterMeta && activeFilterText) {
      if (activeParts.length > 0) {
        activeFilterMeta.hidden = false;
        activeFilterText.textContent = `Filtered by: ${activeParts.join(" · ")}`;
      } else {
        activeFilterMeta.hidden = true;
      }
    }
  }

  function renderFeed() {
    const items = getFilteredItems();
    updateHeaderAndControls();
    renderPopularTopics();

    if (!feedList) return;
    if (items.length === 0) {
      feedList.innerHTML = `
        <div class="feed-empty">
          <h3>No matching portfolio items</h3>
          <p>Try clearing a topic tag or broadening your search query.</p>
          <button type="button" class="primary-btn" id="emptyResetBtn">Show All Work</button>
        </div>
      `;
      document.getElementById("emptyResetBtn")?.addEventListener("click", resetFilters);
      return;
    }

    feedList.innerHTML = items
      .map((item) => {
        const thumbMarkup = item.image
          ? `<img src="${item.image}" alt="${item.title}" loading="lazy" />`
          : item.thumbSvg || "";

        const tagsMarkup = item.tags
          .map((t) => {
            const activeClass = state.topic === t ? "active-topic" : "";
            return `<button type="button" class="topic-pill ${getTopicClass(t)} ${activeClass}" data-topic-pill="${t}"># ${t}</button>`;
          })
          .join("");

        const itemHref = item.url || `#item=${item.id}`;
        return `
          <article class="feed-item" data-id="${item.id}">
            <div class="feed-item-body">
              <span class="feed-eyebrow">${item.eyebrow}${item.new ? `<span class="feed-badge-new">NEW</span>` : ""}</span>
              <a class="feed-title-btn" href="${itemHref}" data-open-id="${item.id}">${item.title}</a>
              <p class="feed-desc">${item.description}</p>
              <div class="feed-tags">${tagsMarkup}</div>
              ${item.type === "blog" && item.readTime ? `<span class="feed-read-time">${item.readTime}</span>` : ""}
            </div>
            <button type="button" class="feed-thumb-btn" data-open-id="${item.id}" aria-label="Open details for ${item.title}">
              ${thumbMarkup}
            </button>
          </article>
        `;
      })
      .join("");
  }

  function resetFilters() {
    state.collection = "all";
    state.category = "all";
    state.topic = null;
    state.search = "";
    state.sort = "default";
    if (mainSearch) mainSearch.value = "";
    if (topbarSearch) topbarSearch.value = "";
    if (filterDrawer) {
      filterDrawer.hidden = true;
      filterToggleBtn?.setAttribute("aria-expanded", "false");
    }
    renderFeed();
  }

  // Event Delegation: Feed & Right Sidebar Topics
  feedList?.addEventListener("click", (e) => {
    const topicBtn = e.target.closest("[data-topic-pill]");
    if (topicBtn) {
      const tag = topicBtn.dataset.topicPill;
      state.topic = state.topic === tag ? null : tag;
      renderFeed();
      return;
    }

    const openBtn = e.target.closest("[data-open-id]");
    if (openBtn) {
      if (openBtn.tagName === "A" && (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)) {
        return;
      }
      e.preventDefault();
      const item = allItems.find((x) => x.id === openBtn.dataset.openId);
      openArticleView(item, true);
    }
  });

  popularTopicsEl?.addEventListener("click", (e) => {
    const topicBtn = e.target.closest("[data-topic-pill]");
    if (!topicBtn) return;
    const tag = topicBtn.dataset.topicPill;
    state.topic = state.topic === tag ? null : tag;
    renderFeed();
  });

  // Sync Search Inputs
  function handleSearchInput(value) {
    state.search = value;
    if (mainSearch && mainSearch.value !== value) mainSearch.value = value;
    if (topbarSearch && topbarSearch.value !== value) topbarSearch.value = value;
    if (activeArticleId) showFeedView(true);
    renderFeed();
  }

  mainSearch?.addEventListener("input", (e) => handleSearchInput(e.target.value));
  topbarSearch?.addEventListener("input", (e) => handleSearchInput(e.target.value));

  // Filter Drawer Toggle & Chips
  filterToggleBtn?.addEventListener("click", () => {
    const isHidden = filterDrawer.hidden;
    filterDrawer.hidden = !isHidden;
    filterToggleBtn.setAttribute("aria-expanded", String(isHidden));
  });

  filterDrawer?.addEventListener("click", (e) => {
    const colBtn = e.target.closest("[data-collection-chip]");
    if (colBtn) {
      state.collection = colBtn.dataset.collectionChip;
      renderFeed();
      return;
    }
    const catBtn = e.target.closest("[data-category-chip]");
    if (catBtn) {
      const href = catBtn.dataset.href;
      if (href) {
        window.location.href = href;
        return;
      }
      state.category = catBtn.dataset.categoryChip;
      renderFeed();
    }
  });

  // Sort Tabs
  document.querySelectorAll(".sort-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.sort = btn.dataset.sort;
      renderFeed();
    });
  });

  // Left Sidebar Actions
  leftSidebar?.addEventListener("click", (e) => {
    const itemBtn = e.target.closest(".sidebar-item");
    if (!itemBtn) return;

    if (itemBtn.dataset.collection) {
      showFeedView(true);
      state.collection = itemBtn.dataset.collection;
      state.category = "all";
      state.topic = null;
      renderFeed();
      window.scrollTo({ top: 0, behavior: "smooth" });
      closeMobileSidebar();
      return;
    }

    if (itemBtn.dataset.category) {
      const href = itemBtn.dataset.href;
      if (href) {
        window.location.href = href;
        closeMobileSidebar();
        return;
      }
      showFeedView(true);
      state.collection = "all";
      state.category = itemBtn.dataset.category;
      state.topic = null;
      renderFeed();
      window.scrollTo({ top: 0, behavior: "smooth" });
      closeMobileSidebar();
      return;
    }

    if (itemBtn.dataset.topic) {
      showFeedView(true);
      state.collection = "all";
      state.category = "all";
      state.topic = itemBtn.dataset.topic;
      renderFeed();
      window.scrollTo({ top: 0, behavior: "smooth" });
      closeMobileSidebar();
      return;
    }

    if (itemBtn.dataset.scroll) {
      showFeedView(true);
      const target = document.getElementById(itemBtn.dataset.scroll);
      target?.scrollIntoView({ behavior: "smooth" });
      closeMobileSidebar();
    }
  });

  // Breadcrumb & Brand Reset
  document.querySelector("[data-reset='true']")?.addEventListener("click", () => {
    resetFilters();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  breadcrumbMiddle?.addEventListener("click", () => {
    if (state.collection !== "all" && (state.topic || state.category !== "all")) {
      state.topic = null;
      state.category = "all";
      renderFeed();
      return;
    }
    state.collection = "all";
    state.category = "all";
    state.topic = null;
    renderFeed();
    if (filterDrawer && filterDrawer.hidden) {
      filterDrawer.hidden = false;
      filterToggleBtn?.setAttribute("aria-expanded", "true");
    }
  });
  breadcrumbCurrent?.addEventListener("click", () => {
    if (!filterDrawer) return;
    const isHidden = filterDrawer.hidden;
    filterDrawer.hidden = !isHidden;
    filterToggleBtn?.setAttribute("aria-expanded", String(isHidden));
  });
  document.getElementById("brandHomeLink")?.addEventListener("click", () => {
    showFeedView(true);
    resetFilters();
  });
  document.getElementById("contactQuickBtn")?.addEventListener("click", () => {
    if (activeArticleId) showFeedView(true);
  });
  document.querySelector(".topbar-avatar")?.addEventListener("click", () => {
    if (activeArticleId) showFeedView(true);
  });
  resetFilterBtn?.addEventListener("click", resetFilters);

  // Login / Sign Up Modal
  const authModal = document.getElementById("authModal");
  const authModalClose = document.getElementById("authModalClose");
  const authModalTitle = document.getElementById("authModalTitle");
  const authModalSubtitle = document.getElementById("authModalSubtitle");
  const authNameGroup = document.getElementById("authNameGroup");
  const authSubmitBtn = document.getElementById("authSubmitBtn");
  const authStatusMsg = document.getElementById("authStatusMsg");
  const authForm = document.getElementById("authForm");
  const loginBtn = document.getElementById("loginBtn");
  const signupBtn = document.getElementById("signupBtn");
  let authMode = "login";

  function setAuthMode(mode) {
    authMode = mode;
    const isSignup = mode === "signup";
    if (authModalTitle) authModalTitle.textContent = isSignup ? "Create an HDB account" : "Sign in to HDB";
    if (authModalSubtitle) {
      authModalSubtitle.textContent = isSignup
        ? "Create an account to save projects, reading notes, and inquiries."
        : "Access saved items, notes, and collaborator resources.";
    }
    if (authNameGroup) authNameGroup.hidden = !isSignup;
    if (authSubmitBtn) authSubmitBtn.textContent = isSignup ? "Sign up" : "Log in";
    if (authStatusMsg) authStatusMsg.hidden = true;
    document.querySelectorAll(".auth-tab").forEach((tab) => {
      const active = tab.dataset.authMode === mode;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });
  }

  function openAuthModal(mode = "login") {
    setAuthMode(mode);
    authModal?.classList.add("open");
    document.getElementById("authEmail")?.focus();
  }

  function closeAuthModal() {
    authModal?.classList.remove("open");
  }

  loginBtn?.addEventListener("click", () => openAuthModal("login"));
  signupBtn?.addEventListener("click", () => openAuthModal("signup"));
  authModalClose?.addEventListener("click", closeAuthModal);
  authModal?.addEventListener("click", (e) => {
    if (e.target === authModal) closeAuthModal();
  });

  document.querySelectorAll(".auth-tab").forEach((tab) => {
    tab.addEventListener("click", () => setAuthMode(tab.dataset.authMode));
  });

  document.querySelectorAll(".auth-provider-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!authStatusMsg) return;
      authStatusMsg.hidden = false;
      authStatusMsg.textContent = `${btn.dataset.provider} sign-in UI is ready — connect an auth provider (e.g. Supabase, Firebase, or Auth0) in js/main.js to activate live accounts.`;
    });
  });

  authForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!authStatusMsg) return;
    const email = document.getElementById("authEmail")?.value.trim();
    authStatusMsg.hidden = false;
    authStatusMsg.textContent = `Auth UI ready for ${email || "your account"} (${authMode === "signup" ? "Sign up" : "Log in"}) — connect your backend/auth provider in js/main.js.`;
  });

  // Promo Cards -> Scroll to Work With Me
  const promoCard = document.getElementById("promoCard");
  function jumpToContact() {
    if (activeArticleId) showFeedView(true);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    document.getElementById("contactName")?.focus();
  }
  promoCard?.addEventListener("click", jumpToContact);
  promoCard?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      jumpToContact();
    }
  });
  articlePromoCard?.addEventListener("click", jumpToContact);
  articlePromoCard?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      jumpToContact();
    }
  });

  // Contact Inquiry Composer & Copy Email
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("contactName").value.trim();
      const topic = contactTopic ? contactTopic.value : "Project Inquiry";
      const msg = document.getElementById("contactMessage").value.trim();
      const subject = encodeURIComponent(`[${topic}] Inquiry from ${name}`);
      const body = encodeURIComponent(`Hi Hirusha,\n\nName: ${name}\nTopic: ${topic}\n\n${msg}\n`);
      window.location.href = `mailto:hirushadewminabandara@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  const copyEmailBtn = document.getElementById("copyEmailBtn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("hirushadewminabandara@gmail.com");
        copyEmailBtn.textContent = "Copied!";
        setTimeout(() => {
          copyEmailBtn.textContent = "Copy";
        }, 1800);
      } catch {
        window.location.href = "mailto:hirushadewminabandara@gmail.com";
      }
    });
  }

  // Initial render + deep-link support
  renderFeed();

  function syncFromHash() {
    const hash = window.location.hash || "";
    if (hash.startsWith("#item=")) {
      const id = hash.slice(6);
      const item = allItems.find((x) => x.id === id);
      if (item) {
        openArticleView(item, false);
        return;
      }
    }
    if (activeArticleId) showFeedView(false);
  }

  window.addEventListener?.("hashchange", syncFromHash);
  syncFromHash();
});
