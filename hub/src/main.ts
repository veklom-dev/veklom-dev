import "../kit/veklom-ecosystem-kit.css";
import "./styles.css";
import {
  EDGE_API_BASE,
  ECOSYSTEM_PRODUCTS,
  VeklomActivityCue,
  getLocale,
  mountVeklomKit,
  type VeklomLocale,
} from "../kit/veklom-ecosystem-kit.js";
import { READINESS_MATRIX, type RepoClassification } from "./readinessData";

const HUB_COPY: Record<VeklomLocale, Record<string, string>> = {
  "en-CA": {
    eyebrow: "VEKLOM INC. · CBCA #1846466-9 · CLOUDFLARE EDGE + BASE SEPOLIA 84532",
    heroTitle:
      'Enforced limits, spend caps, and verifiable receipts — <span class="hub-accent">before AI touches real systems.</span>',
    heroLead:
      "Explore all 32 VEKLOM sovereign AI boundary, spatial compute, and compliance platforms. Test live Cloudflare Edge verification below, switch seamlessly between English (en-CA) and Québécois French (fr-CA), download any public repository, or activate metered production access via Stripe or Base USDC (x402).",
    ctaDemo: "Run Live Edge Verification ↓",
    ctaMatrix: "Readiness Matrix (#readiness)",
    ctaJoin: "Sign Up & Join (Card / x402)",
    demoKicker: "LIVE EDGE VERIFICATION DEMO",
    demoSub: "Real O(1) Shannon Entropy · χ² Uniformity · Base Sepolia RPC",
    payloadLabel: "Payload to Verify on Cloudflare Edge (vgpu.veklom.com)",
    btnOffload: "Execute Edge Entropy + SHA-256",
    btnChain: "Verify Base Sepolia Contracts",
    btnGuard: "Test Fail-Closed FP4 Guard (422)",
    outputLabel: "Live Edge Output",
    dirTitle: "All VEKLOM Properties & Shared Kit CDN",
    dirSub: "Every core product, security dome, spatial 3D IDE, and evaluated standard unified under one navigation shell.",
    matrixTitle: "Live Readiness Tracking Matrix",
    matrixSub: "Transparent status for every discovered beta, post-beta, edge worker, and local/private repository — zero fabricated checks.",
  },
  "fr-CA": {
    eyebrow: "VEKLOM INC. · LCSA #1846466-9 · INFONUAGIQUE EDGE + BASE SEPOLIA 84532",
    heroTitle:
      'Limites appliquées, plafonds de dépenses et reçus vérifiables — <span class="hub-accent">avant que l’IA ne touche aux systèmes réels.</span>',
    heroLead:
      "Explorez les 32 plateformes VEKLOM de frontières IA souveraines, de calcul spatial et de conformité. Testez la vérification en direct sur Cloudflare Edge ci-dessous, basculez entre l’anglais (en-CA) et le français québécois (fr-CA), téléchargez les dépôts publics ou activez l’accès par carte (Stripe) ou USDC sur Base (x402).",
    ctaDemo: "Vérifier en direct sur Edge ↓",
    ctaMatrix: "Matrice de préparation (#readiness)",
    ctaJoin: "S’inscrire et adhérer (Carte / x402)",
    demoKicker: "DÉMO DE VÉRIFICATION EDGE EN DIRECT",
    demoSub: "Entropie de Shannon O(1) réelle · Test χ² · RPC Base Sepolia",
    payloadLabel: "Charge utile à téléverser et vérifier sur Cloudflare Edge (vgpu.veklom.com)",
    btnOffload: "Téléverser et exécuter entropie Edge + SHA-256",
    btnChain: "Vérifier les contrats Base Sepolia",
    btnGuard: "Tester le blocage FP4 (HTTP 422)",
    outputLabel: "Sortie Edge en direct",
    dirTitle: "Tous les produits VEKLOM et trousse partagée",
    dirSub: "Chaque produit phare, dôme de sécurité, IDE spatial 3D et norme évaluée sous une interface unifiée.",
    matrixTitle: "Matrice de suivi et de préparation en direct",
    matrixSub: "État transparent de chaque dépôt bêta, post-bêta, Worker Edge et composant local/privé — zéro vérification fabriquée.",
  },
};

// Mount Shared Ecosystem Kit Sections
mountVeklomKit({
  header: "#vk-header",
  telemetry: "#vk-telemetry",
  downloads: "#vk-downloads",
  metering: "#vk-metering",
  monetization: "#vk-monetization",
  footer: "#vk-footer",
  activeProduct: "hub",
  productLabel: "Ecosystem Hub",
  brandHref: "#top",
  primaryCtaHref: "#join",
  repo: "veklom-dev",
  packageName: "veklom-dev/veklom-dev · Shared Ecosystem Kit (/kit/)",
  cliCommand: "git clone https://github.com/veklom-dev/veklom-dev.git",
  quickstartCmd: "import { mountVeklomKit } from 'https://veklom.dev/kit/veklom-ecosystem-kit.js'",
});

// Hero & Demo Localization Sync
function syncHubCopy() {
  const loc = getLocale();
  const c = HUB_COPY[loc];
  const setHtml = (id: string, html: string) => {
    const node = document.getElementById(id);
    if (node) node.innerHTML = html;
  };
  const setText = (id: string, text: string) => {
    const node = document.getElementById(id);
    if (node) node.textContent = text;
  };
  setText("hub-eyebrow", c.eyebrow);
  setHtml("hub-hero-title", c.heroTitle);
  setText("hub-hero-lead", c.heroLead);
  setText("hub-cta-demo", c.ctaDemo);
  setText("hub-cta-matrix", c.ctaMatrix);
  setText("hub-cta-join", c.ctaJoin);
  setText("hub-demo-kicker", c.demoKicker);
  setText("hub-demo-sub", c.demoSub);
  setText("hub-payload-label", c.payloadLabel);
  setText("btn-run-offload", c.btnOffload);
  setText("btn-check-chain", c.btnChain);
  setText("btn-test-guard", c.btnGuard);
  setText("hub-output-label", c.outputLabel);
  setText("hub-dir-title", c.dirTitle);
  setText("hub-dir-sub", c.dirSub);
  setText("hub-matrix-title", c.matrixTitle);
  setText("hub-matrix-sub", c.matrixSub);
}

// Live Edge Verification Demo
const demoCueContainer = document.getElementById("hub-demo-cue");
const demoCue = new VeklomActivityCue({
  kind: "execution",
  condition: "present",
  liveness: "healthy",
  showToken: true,
  container: demoCueContainer,
});

const outEl = document.getElementById("hub-demo-out");
const payloadEl = document.getElementById("hub-payload") as HTMLTextAreaElement | null;

async function invokeEdgeDemo(label: string, path: string, init?: RequestInit) {
  if (!outEl) return;
  demoCue.setState({ condition: "active", liveness: "healthy" });
  outEl.textContent = `${label}...`;
  try {
    const res = await fetch(`${EDGE_API_BASE}${path}`, init);
    const data = await res.json();
    demoCue.setState({
      condition: res.ok ? "verified" : res.status === 422 || res.status === 423 ? "failed" : "degraded",
      liveness: "healthy",
    });
    outEl.textContent = `HTTP ${res.status} · ${label}\n${JSON.stringify(data, null, 2)}`;
  } catch (err) {
    demoCue.setState({ condition: "degraded", liveness: "waiting" });
    outEl.textContent = `Network error: ${err instanceof Error ? err.message : String(err)}`;
  }
}

document.getElementById("btn-run-offload")?.addEventListener("click", () => {
  const text = payloadEl?.value ?? "";
  void invokeEdgeDemo("POST /api/v1/fabric/offload", "/api/v1/fabric/offload", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ items: [{ id: "hub-verify-1", payloadText: text, windowSize: 64 }] }),
  });
});

document.getElementById("btn-check-chain")?.addEventListener("click", () => {
  void invokeEdgeDemo("GET /api/chain/status", "/api/chain/status");
});

document.getElementById("btn-test-guard")?.addEventListener("click", () => {
  void invokeEdgeDemo("POST /api/v1/fabric/sim-export (Fail-Closed FP4)", "/api/v1/fabric/sim-export", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ target: "flashgpu", precision: "FP4_UE5M3", executionPhase: "TRAIN_BWD" }),
  });
});

// Product Directory Rendering
let dirFilter = "all";
function renderDirectory() {
  const grid = document.getElementById("hub-dir-grid");
  if (!grid) return;
  const loc = getLocale();
  const items = dirFilter === "all"
    ? ECOSYSTEM_PRODUCTS
    : ECOSYSTEM_PRODUCTS.filter((p) => p.tier === dirFilter);

  grid.innerHTML = "";
  for (const p of items) {
    const card = document.createElement("a");
    card.href = p.url;
    card.className = "vk-product-tile";
    card.innerHTML = `
      <div class="vk-product-tile-top">
        <span>${p.name}</span>
        <span class="vk-product-tier">${p.tier}</span>
      </div>
      <div class="vk-product-host">${p.host} · ${p.repo}</div>
      <div class="vk-product-desc">${loc === "fr-CA" ? p.descFr : p.descEn}</div>
    `;
    grid.append(card);
  }
}

document.getElementById("dir-filters")?.addEventListener("click", (ev) => {
  const btn = (ev.target as HTMLElement).closest("button[data-filter]") as HTMLButtonElement | null;
  if (!btn) return;
  dirFilter = btn.dataset.filter || "all";
  document.querySelectorAll("#dir-filters button").forEach((b) => {
    b.classList.toggle("vk-btn-primary", b === btn);
  });
  renderDirectory();
});

// Readiness Matrix Rendering
let matrixFilter: "all" | RepoClassification = "all";
function renderMatrix() {
  const tbody = document.getElementById("hub-matrix-body");
  if (!tbody) return;
  const loc = getLocale();
  const rows = matrixFilter === "all"
    ? READINESS_MATRIX
    : READINESS_MATRIX.filter((r) => r.classification === matrixFilter);

  tbody.innerHTML = "";
  for (const r of rows) {
    const tr = document.createElement("tr");
    const statusBadgeClass =
      r.structuralStatus.includes("_LIVE") ||
      r.structuralStatus.startsWith("LIVE_") ||
      r.structuralStatus.includes("BUILT") ||
      r.structuralStatus.includes("VERIFIED")
        ? "vk-badge-verified"
        : r.structuralStatus.includes("PRIVATE") || r.structuralStatus.includes("LOCAL")
          ? "vk-badge-warn"
          : "vk-badge-cyan";
    const urlCell = r.targetUrl.startsWith("http")
      ? `<a class="vk-mono" href="${r.targetUrl}" target="_blank" rel="noopener">${r.targetUrl}</a>`
      : `<span class="vk-mono" style="color:var(--vk-muted);">${r.targetUrl}</span>`;
    tr.innerHTML = `
      <td>
        <div style="font-weight:600;color:var(--vk-ink);">${r.product}</div>
        <div class="vk-mono" style="font-size:11px;color:var(--vk-muted);">${r.repo}</div>
        <div style="font-size:11.5px;color:var(--vk-ink-soft);margin-top:3px;">${loc === "fr-CA" ? r.notesFr : r.notesEn}</div>
      </td>
      <td><span class="vk-badge">${r.classification.toUpperCase()}</span></td>
      <td><span class="vk-badge ${statusBadgeClass}">${r.structuralStatus}</span></td>
      <td class="vk-mono" style="font-size:11.5px;">${r.monetizationStatus}</td>
      <td>${urlCell}</td>
      <td>
        <div style="font-size:12px;">${r.enterpriseReadiness}</div>
        <div class="vk-mono" style="font-size:11px;color:var(--vk-present);margin-top:3px;">${r.screenshotStatus}</div>
      </td>
    `;
    tbody.append(tr);
  }
}

document.getElementById("matrix-filters")?.addEventListener("click", (ev) => {
  const btn = (ev.target as HTMLElement).closest("button[data-mfilter]") as HTMLButtonElement | null;
  if (!btn) return;
  matrixFilter = (btn.dataset.mfilter || "all") as "all" | RepoClassification;
  document.querySelectorAll("#matrix-filters button").forEach((b) => {
    b.classList.toggle("vk-btn-primary", b === btn);
  });
  renderMatrix();
});

window.addEventListener("veklom:langchange", () => {
  syncHubCopy();
  renderDirectory();
  renderMatrix();
});

syncHubCopy();
renderDirectory();
renderMatrix();
