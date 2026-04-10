const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = "/Users/wenmo/work_space/xiaomo-space";

function read(filePath) {
  return fs.readFileSync(path.join(root, filePath), "utf8");
}

test("required static site files exist", () => {
  const requiredFiles = [
    "index.html",
    "services.html",
    "contact.html",
    "assets/styles.css",
    "assets/script.js",
  ];

  for (const file of requiredFiles) {
    assert.equal(
      fs.existsSync(path.join(root, file)),
      true,
      `Expected ${file} to exist`
    );
  }
});

test("homepage includes hero and business sections", () => {
  const html = read("index.html");

  assert.match(html, /把想法做成可运行的产品与门面/);
  assert.match(html, /品牌站、MVP 与 AI 视觉，一体交付。/);
  assert.doesNotMatch(html, /品牌站、MVP 与 AI 视觉，统一交付。/);
  assert.match(html, /交付能力/);
  assert.match(html, /近期洞察/);
  assert.match(html, /联系我/);
  assert.doesNotMatch(html, /合作对象/);
});

test("homepage hero uses orbital future-tech structure", () => {
  const html = read("index.html");
  const titleLineMatches = [...html.matchAll(/hero-title-line/g)];

  assert.match(html, /hero-stage/);
  assert.doesNotMatch(html, /hero-brief/);
  assert.match(html, /hero-signal-flow/);
  assert.match(html, /hero-generation-field/);
  assert.match(html, /hero-trace-arc/);
  assert.match(html, /hero-line-field/);
  assert.match(html, /hero-line-track/);
  assert.match(html, /hero-grid-shell/);
  assert.match(html, /hero-orbit-ring/);
  assert.match(html, /hero-orbit-core/);
  assert.match(html, /hero-beam/);
  assert.match(html, /Launch/);
  assert.match(html, /Brand \/ MVP \/ AI/);
  assert.match(html, /一个入口，统一落地/);
  assert.doesNotMatch(html, /hero-status-strip/);
  assert.doesNotMatch(html, /hero-engine-panel/);
  assert.doesNotMatch(html, /engine-state-strip/);
  assert.doesNotMatch(html, /Vision Engine/);
  assert.doesNotMatch(html, /Prompt \/ Motion \/ Output/);
  assert.doesNotMatch(html, /Input Ready/);
  assert.doesNotMatch(html, /Output Live/);
  assert.match(html, /品牌站、MVP 与 AI 视觉，一体交付。/);
  assert.doesNotMatch(html, /hero-footnote/);
  assert.equal(titleLineMatches.length, 2);
  assert.match(html, /<span class="hero-title-line">把想法做成<\/span>/);
  assert.match(html, /<span class="hero-title-line">可运行的产品与门面<\/span>/);
});

test("homepage uses editorial middle-section layout", () => {
  const html = read("index.html");

  assert.match(html, /capability-band/);
  assert.match(html, /insight-board/);
  assert.match(html, /contact-dock/);
  assert.doesNotMatch(html, /capability-rail/);
  assert.doesNotMatch(html, /insight-list/);
  assert.doesNotMatch(html, /command-bar/);
  assert.doesNotMatch(html, /client-strip/);
});

test("services page includes the four core service types", () => {
  const html = read("services.html");

  assert.match(html, /企业官网 \/ 品牌站/);
  assert.match(html, /小程序 \/ App \/ MVP/);
  assert.match(html, /AI 商品图 \/ 营销视频/);
  assert.match(html, /AI 咨询 \/ 需求诊断/);
});

test("contact page includes intake prompts and contact actions", () => {
  const html = read("contact.html");

  assert.match(html, /项目类型/);
  assert.match(html, /当前问题/);
  assert.match(html, /期望结果/);
  assert.match(html, /微信联系/);
  assert.match(html, /邮件联系/);
});

test("all pages load shared assets", () => {
  for (const file of ["index.html", "services.html", "contact.html"]) {
    const html = read(file);
    assert.match(html, /assets\/styles\.css/);
    assert.match(html, /assets\/script\.js/);
    assert.match(html, /Build with AI/);
    assert.match(html, /程小墨工作室/);
    assert.match(
      html,
      /<span class="brand-meta">[\s\S]*Build with AI[\s\S]*<span class="brand-note">一人工作室，交付可运行的产品与门面。<\/span>[\s\S]*<\/span>/
    );
    assert.doesNotMatch(
      html,
      /<footer[\s\S]*一人工作室，交付可运行的产品与门面。[\s\S]*<\/footer>/
    );
  }
});

test("shared stylesheet defines a light futuristic palette", () => {
  const css = read("assets/styles.css");

  assert.match(css, /--bg:/);
  assert.match(css, /--surface:/);
  assert.match(css, /--accent:/);
  assert.match(css, /--accent-2:/);
  assert.match(css, /linear-gradient/);
  assert.match(css, /\.brand-meta/);
  assert.match(css, /\.brand-copy \.brand-note::before \{[\s\S]*content: "\|"/);
  assert.doesNotMatch(css, /\.brand-copy \.brand-note::before \{[\s\S]*content: "\/"/);
});

test("page copy stays concise", () => {
  const budgets = {
    "index.html": 560,
    "services.html": 520,
    "contact.html": 340,
  };

  for (const [file, maxChineseChars] of Object.entries(budgets)) {
    const html = read(file);
    const stripped = html
      .replace(/<script[\s\S]*?<\/script>/g, " ")
      .replace(/<style[\s\S]*?<\/style>/g, " ")
      .replace(/<[^>]+>/g, " ");
    const chineseCount = (stripped.match(/[\u4e00-\u9fff]/g) || []).length;

    assert.equal(
      chineseCount < maxChineseChars,
      true,
      `${file} should stay under ${maxChineseChars} Chinese characters, got ${chineseCount}`
    );
  }
});

test("shared stylesheet includes stronger futuristic motion and gradients", () => {
  const css = read("assets/styles.css");

  assert.match(css, /conic-gradient/);
  assert.match(css, /@keyframes ambientFloat/);
  assert.match(css, /@keyframes neonPulse/);
  assert.match(css, /@keyframes beamSweep/);
  assert.match(css, /--accent-ice:/);
  assert.match(css, /--accent-cobalt:/);
  assert.match(css, /--accent-glow:/);
  assert.match(css, /\.hero-title-line/);
  assert.match(css, /\.hero-title \{[\s\S]*font-size: clamp\(2\.15rem, 4\.2vw, 3\.55rem\)/);
  assert.match(css, /\.hero-stage/);
  assert.doesNotMatch(css, /\.hero-brief/);
  assert.match(css, /\.hero-signal-flow/);
  assert.match(css, /\.hero-generation-field/);
  assert.match(css, /\.hero-trace-arc/);
  assert.match(css, /\.hero-line-field/);
  assert.match(css, /\.hero-line-track/);
  assert.match(css, /\.hero-orbit-note/);
  assert.doesNotMatch(css, /\.hero-engine-panel/);
  assert.doesNotMatch(css, /\.engine-state-strip/);
  assert.doesNotMatch(css, /\.hero-status-strip/);
  assert.match(css, /\.capability-band/);
  assert.match(css, /\.insight-board/);
  assert.match(css, /\.contact-dock/);
  assert.match(css, /@keyframes signalDrift/);
  assert.match(css, /@keyframes generationPulse/);
  assert.match(css, /@keyframes lineDrift/);
  assert.match(css, /prefers-reduced-motion: reduce/);
  assert.match(css, /mix-blend-mode: screen/);
  assert.match(css, /--brand-navy:/);
  assert.match(css, /--brand-silver:/);
});
