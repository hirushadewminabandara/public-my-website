/* ==========================================================================
   Easy-to-edit Content Data for hirushadewminabandara.live
   Edit the arrays below to add your own projects, ideas, blogs, and daily notes!
   ========================================================================== */

const PROJECTS = [
  {
    title: "Sphere-Envelope UAV Evolver v5",
    category: "ict",
    image: "assets/uav-evolver.png",
    description: "End-to-end evolutionary design system that synthesizes and optimizes Fixed-Wing and Helium-Buoyant Airship UAV geometries in MATLAB, paired with a live Node.js + Three.js WebGL dashboard.",
    diagram: `<svg viewBox="0 0 360 110" width="100%" height="110" style="background:var(--surface-alt);border:1px solid var(--border);border-radius:6px;margin-bottom:0.85rem;">
      <rect x="12" y="34" width="90" height="42" rx="4" fill="var(--surface)" stroke="var(--accent)" stroke-width="2"/>
      <text x="57" y="59" text-anchor="middle" font-size="11" fill="var(--text)" font-family="monospace">MATLAB EA</text>
      <line x1="102" y1="55" x2="135" y2="55" stroke="var(--accent)" stroke-width="2"/>
      <rect x="135" y="34" width="90" height="42" rx="4" fill="var(--surface)" stroke="var(--accent)" stroke-width="2"/>
      <text x="180" y="59" text-anchor="middle" font-size="11" fill="var(--text)" font-family="monospace">Node Bridge</text>
      <line x1="225" y1="55" x2="258" y2="55" stroke="var(--accent)" stroke-width="2"/>
      <rect x="258" y="34" width="90" height="42" rx="4" fill="var(--surface)" stroke="var(--accent)" stroke-width="2"/>
      <text x="303" y="59" text-anchor="middle" font-size="11" fill="var(--text)" font-family="monospace">Three.js 3D</text>
    </svg>`,
    tags: ["MATLAB", "Node.js", "Three.js", "Aerodynamics"],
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
    category: "web",
    image: "assets/kdu-study-finder.jpg",
    description: "First-year final project built to help KDU students quickly locate study spaces, lecture resources, and campus facilities through a clean web interface.",
    diagram: `<svg viewBox="0 0 360 110" width="100%" height="110" style="background:var(--surface-alt);border:1px solid var(--border);border-radius:6px;margin-bottom:0.85rem;">
      <rect x="18" y="34" width="96" height="42" rx="4" fill="var(--surface)" stroke="var(--accent)" stroke-width="2"/>
      <text x="66" y="59" text-anchor="middle" font-size="11" fill="var(--text)" font-family="monospace">Student UI</text>
      <line x1="114" y1="55" x2="152" y2="55" stroke="var(--accent)" stroke-width="2"/>
      <rect x="152" y="34" width="96" height="42" rx="4" fill="var(--surface)" stroke="var(--accent)" stroke-width="2"/>
      <text x="200" y="59" text-anchor="middle" font-size="11" fill="var(--text)" font-family="monospace">Search/Filter</text>
      <line x1="248" y1="55" x2="280" y2="55" stroke="var(--accent)" stroke-width="2"/>
      <rect x="280" y="34" width="64" height="42" rx="4" fill="var(--surface)" stroke="var(--accent)" stroke-width="2"/>
      <text x="312" y="59" text-anchor="middle" font-size="11" fill="var(--text)" font-family="monospace">Spaces</text>
    </svg>`,
    tags: ["Year 1 Final", "Web App", "GitHub"],
    link: "https://github.com/hirushadewminabandara/kdu-study-finder"
  },
  {
    title: "Project Bulbasaur",
    category: "experiment",
    image: "assets/project-bulbasaur.jpg",
    description: "Seed research proposal and experimental concept exploring structured problem-solving and early-stage system design.",
    tags: ["Research", "Proposal", "Concept"],
    link: "#projects"
  },
  {
    title: "Indo-Pacific Resilient Comms Framework",
    category: "ict",
    image: "assets/indo-pacific-comms.png",
    description: "Conceptual framework for low-cost, reliable communication in natural disasters or under jamming and spoofing in the Indo-Pacific region.",
    tags: ["Comms", "Resilience", "ICT"],
    link: "#projects"
  },
  {
    title: "KiCad Hardware Design",
    category: "ict",
    image: "assets/kicad-hardware.jpg",
    description: "Custom schematic capture and PCB layout project designed in KiCad for embedded hardware prototyping.",
    tags: ["KiCad", "PCB", "Hardware"],
    link: "#projects"
  }
];

const IDEAS = [
  {
    title: "Molecular Bonding Simulation",
    status: "Planned",
    image: "assets/idea-molecular.svg",
    description: "An interactive simulation visualizing molecular bonding, atomic interactions, and energy states."
  },
  {
    title: "Offline-First Student Notes App",
    status: "Exploring",
    image: "assets/idea-notes.svg",
    description: "A fast, keyboard-driven markdown notebook that syncs when online and works seamlessly during campus lectures."
  }
];

const BLOGS = [
  {
    title: "Why I Built My Own Corner on the Web",
    date: "Dec 2026",
    image: "assets/blog-corner-web.svg",
    summary: "Thoughts on owning a .live domain, balancing clean design with subtle pixel personality, and learning in public.",
    content: "<p>Owning your own domain—like <strong>hirushadewminabandara.live</strong>—gives you a permanent home on the internet.</p><br><p>As an ICT undergraduate, I wanted a space that feels clean and readable, while still nodding to classic pixel-art aesthetics. Here I'll share my projects, experiments, and what I learn along the way.</p>"
  },
  {
    title: "Getting Started with Web & ICT Fundamentals",
    date: "Nov 2026",
    image: "assets/blog-ict-fundamentals.svg",
    summary: "Key lessons from combining university ICT theory with hands-on web development projects.",
    content: "<p>Theory and practice reinforce each other. Understanding how HTTP, DNS, and browsers work makes building websites much more intuitive.</p><br><p>In this post, I break down the core habits that helped me go from classroom concepts to shipping real pages.</p>"
  }
];

const SERVICES = [
  {
    title: "Custom Websites & Web Applications",
    topic: "Custom Website / Web Application",
    description: "Fast, responsive websites, student/organization portals, and full-stack web tools built with clean architecture.",
    tags: ["HTML5", "CSS3", "JavaScript", "Node.js"]
  },
  {
    title: "Interactive 3D Dashboards & Visualizations",
    topic: "Interactive 3D Dashboard / Visualization",
    description: "Live engineering or analytics dashboards in the browser using Three.js / WebGL and custom data visualizers.",
    tags: ["Three.js", "WebGL", "Telemetry", "UI"]
  },
  {
    title: "Engineering & Simulation Systems",
    topic: "Engineering & Simulation System",
    description: "Evolutionary optimization pipelines, algorithmic modeling, and MATLAB/Python + web bridge tools.",
    tags: ["MATLAB", "Python", "Optimization", "Modeling"]
  },
  {
    title: "ICT Systems & KiCad Hardware Prototyping",
    topic: "ICT Systems & KiCad Hardware",
    description: "Resilient communication concepts, database/networking tooling, and custom KiCad schematic & PCB layouts.",
    tags: ["KiCad", "PCB", "Networking", "Databases"]
  }
];

/* ==========================================================================
   DOM & Interactive Logic
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // Footer year
  document.getElementById("year").textContent = new Date().getFullYear();

  // Theme toggle
  const htmlEl = document.documentElement;
  const themeBtn = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("hdb_theme") || "light";
  htmlEl.setAttribute("data-theme", savedTheme);
  themeBtn.textContent = savedTheme === "dark" ? "Light" : "Dark";

  themeBtn.addEventListener("click", () => {
    const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    htmlEl.setAttribute("data-theme", next);
    localStorage.setItem("hdb_theme", next);
    themeBtn.textContent = next === "dark" ? "Light" : "Dark";
  });

  // Mobile menu
  const menuBtn = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });

  // Render Projects
  const projectsGrid = document.getElementById("projectsGrid");
  function renderProjects(filter = "all") {
    const items = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
    projectsGrid.innerHTML = items
      .map(
        (p) => `
      <article class="card">
        ${p.image ? `<img src="${p.image}" alt="${p.title}" class="card-img" />` : (p.diagram || "")}
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <div class="tag-row" style="margin-bottom: 0.9rem;">
          ${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
        </div>
        <button class="pixel-btn secondary view-project-btn" data-title="${p.title}" style="font-size:0.75rem; padding:0.45rem 0.85rem;">View Details &rarr;</button>
      </article>
    `
      )
      .join("");
  }
  renderProjects();

  projectsGrid.addEventListener("click", (e) => {
    const btn = e.target.closest(".view-project-btn");
    if (!btn) return;
    const proj = PROJECTS.find((p) => p.title === btn.dataset.title);
    if (!proj) return;
    modalDate.textContent = proj.category.toUpperCase();
    modalTitle.textContent = proj.title;
    const extLink = proj.link && proj.link.startsWith("http")
      ? `<p style="margin-top:1rem;"><a href="${proj.link}" target="_blank" rel="noopener" class="pixel-btn" style="font-size:0.75rem;">Open on GitHub &rarr;</a></p>`
      : "";
    const modalImg = proj.image ? `<img src="${proj.image}" alt="${proj.title}" style="width:100%;max-height:280px;object-fit:cover;border:1px solid var(--border);border-radius:6px;margin-bottom:1rem;" />` : "";
    const modalDiagram = proj.diagram ? `<div style="margin-bottom:1rem;">${proj.diagram}</div>` : "";
    modalBody.innerHTML = modalImg + modalDiagram + (proj.detailsHtml || `<p>${proj.description}</p>`) + extLink;
    modal.classList.add("open");
  });

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(btn.dataset.filter);
    });
  });

  // Render Services
  const servicesGrid = document.getElementById("servicesGrid");
  const contactTopic = document.getElementById("contactTopic");
  if (servicesGrid) {
    servicesGrid.innerHTML = SERVICES.map(
      (s) => `
      <article class="card">
        <h3>${s.title}</h3>
        <p>${s.description}</p>
        <div class="tag-row" style="margin-bottom: 1rem;">
          ${s.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
        </div>
        <button type="button" class="pixel-btn secondary inquire-service-btn" data-topic="${s.topic}" style="font-size:0.75rem; padding:0.45rem 0.85rem;">Inquire &rarr;</button>
      </article>
    `
    ).join("");

    servicesGrid.addEventListener("click", (e) => {
      const btn = e.target.closest(".inquire-service-btn");
      if (!btn) return;
      if (contactTopic) {
        contactTopic.value = btn.dataset.topic;
      }
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      document.getElementById("contactName")?.focus();
    });
  }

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

  // Render Ideas
  document.getElementById("ideasGrid").innerHTML = IDEAS.map(
    (idea) => `
    <article class="card">
      ${idea.image ? `<img src="${idea.image}" alt="${idea.title}" class="card-img" />` : ""}
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem;">
        <h3 style="margin:0;">${idea.title}</h3>
        <span class="pixel-badge">${idea.status}</span>
      </div>
      <p style="margin:0;">${idea.description}</p>
    </article>
  `
  ).join("");

  // Render Blogs + Modal Reader
  const blogsGrid = document.getElementById("blogsGrid");
  const modal = document.getElementById("blogModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalDate = document.getElementById("modalDate");
  const modalBody = document.getElementById("modalBody");

  blogsGrid.innerHTML = BLOGS.map(
    (b, idx) => `
    <article class="card">
      ${b.image ? `<img src="${b.image}" alt="${b.title}" class="card-img" />` : ""}
      <span class="pixel-badge" style="margin-bottom:0.6rem;">${b.date}</span>
      <h3>${b.title}</h3>
      <p>${b.summary}</p>
      <button class="pixel-btn secondary read-blog-btn" data-index="${idx}" style="font-size:0.75rem; padding:0.45rem 0.85rem;">Read Post</button>
    </article>
  `
  ).join("");

  blogsGrid.addEventListener("click", (e) => {
    const btn = e.target.closest(".read-blog-btn");
    if (!btn) return;
    const post = BLOGS[Number(btn.dataset.index)];
    modalDate.textContent = post.date;
    modalTitle.textContent = post.title;
    const postImg = post.image ? `<img src="${post.image}" alt="${post.title}" style="width:100%;max-height:260px;object-fit:cover;border:1px solid var(--border);border-radius:6px;margin-bottom:1rem;" />` : "";
    modalBody.innerHTML = postImg + post.content;
    modal.classList.add("open");
  });

  document.getElementById("modalClose").addEventListener("click", () => modal.classList.remove("open"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) {
      modal.classList.remove("open");
    }
  });
});
