// Entirely fictional "crew" of fellow learners, generated deterministically per module
// so the demo feels alive without any real names, emails or tracking backend.

const CREW_NAMES = [
  "Nova", "Milo", "Juno", "Theo", "Ember", "Rafi", "Suri", "Kai",
  "Lumi", "Wren", "Zia", "Oskar", "Pria", "Teo", "Mika", "Yuki",
];

const CREW_COLORS = [
  "#f59e0b", "#6366f1", "#10b981", "#ec4899", "#06b6d4", "#8b5cf6", "#ef4444", "#14b8a6",
];

function seedFromString(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) >>> 0;
  }
  return h;
}

function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function generateCrew(moduleId) {
  const rng = mulberry32(seedFromString(moduleId));
  const count = 4 + Math.floor(rng() * 5); // 4-8 fake learners
  const buckets = ["finished", "getting-there", "just-arrived"];
  const crew = [];

  for (let i = 0; i < count; i++) {
    const name = CREW_NAMES[Math.floor(rng() * CREW_NAMES.length)];
    const color = CREW_COLORS[Math.floor(rng() * CREW_COLORS.length)];
    const bucket = buckets[Math.floor(rng() * buckets.length)];
    crew.push({
      initial: name[0],
      color,
      bucket,
      left: 10 + rng() * 70,
      duration: 6 + rng() * 5,
      delay: rng() * 4,
    });
  }
  return crew;
}

function renderCrewPanel(moduleId) {
  const panel = document.getElementById("crew-panel");
  if (!panel) return;

  const crew = generateCrew(moduleId);
  const buckets = {
    finished: { label: "🎉 finished", items: [] },
    "getting-there": { label: "💪 getting there", items: [] },
    "just-arrived": { label: "🌱 just arrived", items: [] },
  };

  crew.forEach((c) => buckets[c.bucket].items.push(c));

  let html = `<h4>The crew, live</h4><div class="crew-track">`;

  ["finished", "getting-there", "just-arrived"].forEach((key) => {
    const b = buckets[key];
    html += `<div class="crew-zone"><span class="crew-zone-label">${b.label}</span>`;
    b.items.forEach((c) => {
      html += `<div class="crew-avatar" style="
        left: ${c.left}%;
        background: ${c.color};
        animation-duration: ${c.duration}s;
        animation-delay: -${c.delay}s;
      ">${c.initial}</div>`;
    });
    html += `</div>`;
  });

  html += `<div class="crew-you">you</div>`;
  html += `</div>`;
  html += `<p class="crew-note">Anonymous fellow learners — a demo fixture, no real tracking.</p>`;

  panel.innerHTML = html;
}
