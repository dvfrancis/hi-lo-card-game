#!/usr/bin/env node
// Website-audit report generator. Renders a .docx from a JSON config:
//   npm install docx        (once, in this folder)
//   node report.js report.json output.docx
//
// The JSON drives everything; colours are derived automatically (scores 90+
// green, 50-89 amber, <50 red; verdicts "Pass/Good" green, "Improve/Tidy/
// Optional/To confirm" amber, "Fail/Poor" red; priorities Critical red,
// Important amber, Consider grey). This keeps the many docx quirks (dual
// table widths in DXA, ShadingType.CLEAR, explicit US-Letter page size,
// bullets via numbering not unicode) in one place so callers never re-solve
// them. See references/report-guide.md for the config shape and the
// client-vs-internal distinction.

const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  AlignmentType, LevelFormat, HeadingLevel, BorderStyle, WidthType,
  ShadingType, VerticalAlign, PageNumber, Footer, PageBreak,
} = require("docx");

const [, , configPath, outPath = "audit-report.docx"] = process.argv;
if (!configPath) { console.error("Usage: node report.js report.json [output.docx]"); process.exit(1); }
const cfg = JSON.parse(fs.readFileSync(configPath, "utf8"));

// palette
const INK = "1F2D28", ACCENT = cfg.accentColor || "2E7D5B";
const GREEN = "0B8043", GREEN_BG = "E6F4EA";
const AMBER = "B06000", AMBER_BG = "FCEFD9";
const RED = "C5221F", RED_BG = "FBE3E2";
const GREY = "555555", GREY_BG = "F2F4F3", RULE = "CCD3D0";
const CONTENT_W = 9360;

const border = { style: BorderStyle.SINGLE, size: 1, color: RULE };
const borders = { top: border, bottom: border, left: border, right: border };
const cellMargins = { top: 90, bottom: 90, left: 140, right: 140 };

const scoreColor = (n) => n >= 90 ? [GREEN, GREEN_BG] : n >= 50 ? [AMBER, AMBER_BG] : [RED, RED_BG];
const verdictColor = (v) => {
  const s = String(v).toLowerCase();
  if (/pass|good|yes|secure|present/.test(s)) return [GREEN, GREEN_BG];
  if (/fail|poor|missing|broken|no\b/.test(s)) return [RED, RED_BG];
  return [AMBER, AMBER_BG]; // improve / tidy / optional / to confirm
};
const prioColor = (p) => {
  const s = String(p).toLowerCase();
  if (s.startsWith("crit")) return [RED, RED_BG];
  if (s.startsWith("import")) return [AMBER, AMBER_BG];
  return [GREY, GREY_BG];
};

const txt = (t, o = {}) => new TextRun({ text: t, ...o });
// Accepts a string, a plain {text, ...opts} object, an array of those, or
// already-built TextRun instances (passed through unchanged).
const runs = (v) => {
  const one = (r) => typeof r === "string" ? txt(r) : (r && typeof r.text === "string") ? txt(r.text, r) : r;
  return Array.isArray(v) ? v.map(one) : [one(v)];
};
const para = (v, o = {}) => new Paragraph({ spacing: { after: o.after ?? 150, before: o.before ?? 0, line: 278 }, alignment: o.align, children: runs(v) });
const bullet = (v) => new Paragraph({ numbering: { reference: "b", level: 0 }, spacing: { after: 90, line: 276 }, children: runs(v) });
const h1 = (t, brk) => new Paragraph({ heading: HeadingLevel.HEADING_1, pageBreakBefore: !!brk, children: [txt(t)] });
const h2 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [txt(t)] });

const cell = (children, { width, fill, align, valign } = {}) => new TableCell({
  borders, width: { size: width, type: WidthType.DXA },
  shading: fill ? { fill, type: ShadingType.CLEAR } : undefined,
  margins: cellMargins, verticalAlign: valign || VerticalAlign.CENTER,
  children: (Array.isArray(children) ? children : [children]).map((c) =>
    typeof c === "string" ? new Paragraph({ alignment: align, children: [txt(c)] }) : c),
});

function scoreStrip(scores) {
  const labels = ["Performance", "Accessibility", "Best Practices", "SEO"];
  const keys = ["performance", "accessibility", "bestPractices", "seo"];
  const w = Math.floor(CONTENT_W / 4), widths = [w, w, w, CONTENT_W - 3 * w];
  const head = labels.map((l, i) => cell(new Paragraph({ alignment: AlignmentType.CENTER, children: [txt(l, { bold: true, color: "FFFFFF" })] }), { width: widths[i], fill: ACCENT, align: AlignmentType.CENTER }));
  const vals = keys.map((k, i) => { const [c, bg] = scoreColor(scores[k]); return cell(new Paragraph({ alignment: AlignmentType.CENTER, children: [txt(String(scores[k]), { bold: true, size: 40, color: c })] }), { width: widths[i], fill: bg, align: AlignmentType.CENTER }); });
  return new Table({ width: { size: CONTENT_W, type: WidthType.DXA }, columnWidths: widths, rows: [new TableRow({ children: head }), new TableRow({ children: vals })] });
}

function threeColTable(headers, rows, colorCol1 = null) {
  const widths = [3100, 1560, CONTENT_W - 3100 - 1560];
  const head = new TableRow({ tableHeader: true, children: headers.map((h, i) => cell(new Paragraph({ alignment: i === 1 ? AlignmentType.CENTER : undefined, children: [txt(h, { bold: true, color: "FFFFFF" })] }), { width: widths[i], fill: INK, align: i === 1 ? AlignmentType.CENTER : undefined })) });
  const flagColor = (f) => f === "good" ? [GREEN, GREEN_BG] : f === "poor" ? [RED, RED_BG] : f === "warn" ? [AMBER, AMBER_BG] : [null, null];
  const bodyRows = rows.map((r) => {
    const [c1, mid, note] = r;
    // colorCol1: "verdict" reads the middle cell's word, "score" its number,
    // "flag" an explicit good/warn/poor as the row's 4th element (r[3]).
    const [color, bg] = colorCol1 === "verdict" ? verdictColor(mid) : colorCol1 === "score" ? scoreColor(Number(mid)) : colorCol1 === "flag" ? flagColor(r[3]) : [null, null];
    return new TableRow({ cantSplit: true, children: [
      cell(new Paragraph({ children: [txt(c1, { bold: true })] }), { width: widths[0] }),
      cell(new Paragraph({ alignment: AlignmentType.CENTER, children: [txt(String(mid), { bold: true, color: color || undefined, size: color ? 24 : 22 })] }), { width: widths[1], fill: bg || undefined, align: AlignmentType.CENTER }),
      cell(new Paragraph({ children: [txt(note)] }), { width: widths[2] }),
    ] });
  });
  return new Table({ width: { size: CONTENT_W, type: WidthType.DXA }, columnWidths: widths, rows: [head, ...bodyRows] });
}

function actionTable(rows) {
  const widths = [1900, 3400, CONTENT_W - 1900 - 3400];
  const head = new TableRow({ tableHeader: true, children: ["Priority", "Action", "Why"].map((h, i) => cell(new Paragraph({ children: [txt(h, { bold: true, color: "FFFFFF" })] }), { width: widths[i], fill: INK })) });
  const bodyRows = rows.map((r) => { const [c, bg] = prioColor(r.priority); return new TableRow({ cantSplit: true, children: [
    cell(new Paragraph({ children: [txt(r.priority, { bold: true, color: c })] }), { width: widths[0], fill: bg }),
    cell(new Paragraph({ children: [txt(r.action, { bold: true })] }), { width: widths[1] }),
    cell(new Paragraph({ children: [txt(r.why)] }), { width: widths[2] }),
  ] }); });
  return new Table({ width: { size: CONTENT_W, type: WidthType.DXA }, columnWidths: widths, rows: [head, ...bodyRows] });
}

const callout = (v, fill = GREEN_BG) => new Table({ width: { size: CONTENT_W, type: WidthType.DXA }, columnWidths: [CONTENT_W], rows: [new TableRow({ children: [cell(new Paragraph({ children: runs(v) }), { width: CONTENT_W, fill })] })] });

// ---- assemble ----
const kids = [];
// cover
kids.push(new Paragraph({ spacing: { before: 1300, after: 0 }, alignment: AlignmentType.CENTER, children: [txt(cfg.title || "Website Report", { bold: true, size: 54, color: INK })] }));
if (cfg.subtitle) kids.push(new Paragraph({ spacing: { before: 120 }, alignment: AlignmentType.CENTER, children: [txt(cfg.subtitle, { size: 24, color: ACCENT })] }));
if (cfg.preparedFor) kids.push(new Paragraph({ spacing: { before: 880 }, alignment: AlignmentType.CENTER, children: [txt("Prepared for " + cfg.preparedFor, { size: 24, bold: true })] }));
if (cfg.url) kids.push(new Paragraph({ spacing: { before: 60 }, alignment: AlignmentType.CENTER, children: [txt(cfg.url, { size: 22, color: "666666" })] }));
if (cfg.date) kids.push(new Paragraph({ spacing: { before: 60 }, alignment: AlignmentType.CENTER, children: [txt(cfg.date, { size: 22, color: "666666" })] }));
kids.push(new Paragraph({ children: [new PageBreak()] }));

// summary
if (cfg.summary) { kids.push(h1("Summary")); if (cfg.summaryIntro) kids.push(para(cfg.summaryIntro)); cfg.summary.forEach((b) => kids.push(bullet(b))); }

// scores + performance
if (cfg.scores) {
  if (cfg.scores.desktop) { kids.push(h1("Speed on a computer", true)); kids.push(scoreStrip(cfg.scores.desktop)); kids.push(para("", { after: 70 })); if (cfg.performance?.desktopIntro) kids.push(para(cfg.performance.desktopIntro)); if (cfg.performance?.desktop) kids.push(threeColTable(["Measurement", "Result", "What it means"], cfg.performance.desktop, "flag")); }
  if (cfg.scores.mobile) { kids.push(h1("Speed on a phone", true)); kids.push(scoreStrip(cfg.scores.mobile)); kids.push(para("", { after: 70 })); if (cfg.performance?.mobileIntro) kids.push(para(cfg.performance.mobileIntro)); if (cfg.performance?.mobile) kids.push(threeColTable(["Measurement", "Result", "What it means"], cfg.performance.mobile, "flag")); if (cfg.performance?.mobileNote) { kids.push(h2("Why the phone score is lower")); kids.push(para(cfg.performance.mobileNote)); } }
}

// generic sections (findings tables + bullets)
(cfg.sections || []).forEach((s) => {
  kids.push(h1(s.heading, s.pageBreak));
  if (s.intro) kids.push(para(s.intro));
  if (s.findings) kids.push(threeColTable(s.findingsHeaders || ["Check", "Result", "Notes"], s.findings, "verdict"));
  (s.bullets || []).forEach((b) => kids.push(bullet(b)));
  if (s.outro) kids.push(para(s.outro, { before: 60 }));
});

// action list (internal audience only)
if (cfg.actionList && cfg.audience !== "client") {
  kids.push(h1("What to do next", true));
  if (cfg.actionIntro) kids.push(para(cfg.actionIntro));
  const crit = cfg.actionList.filter((a) => /crit/i.test(a.priority));
  if (!crit.length) { kids.push(callout([txt("Critical (fix now):  ", { bold: true, size: 23, color: INK }), txt("nothing urgent found.", { size: 23, color: GREEN })])); kids.push(para("", { after: 60 })); }
  kids.push(actionTable(cfg.actionList));
}

// closing
if (cfg.closing) { kids.push(h1(cfg.closingHeading || "The bottom line", true)); if (cfg.closingCallout) kids.push(callout([txt(cfg.closingCallout, { bold: true, size: 24, color: INK })])); kids.push(para("", { after: 70 })); (cfg.closingBullets || []).forEach((b) => kids.push(bullet(b))); if (cfg.closingNote) kids.push(para(cfg.closingNote, { before: 100 })); }
if (cfg.source) kids.push(para([{ text: cfg.source, italics: true, size: 18, color: "888888" }], { before: 220 }));

const doc = new Document({
  creator: cfg.preparedFor || "Website Audit", title: cfg.title || "Website Report",
  styles: { default: { document: { run: { font: "Arial", size: 22, color: "222222" } } }, paragraphStyles: [
    { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true, run: { size: 30, bold: true, font: "Arial", color: INK }, paragraph: { spacing: { before: 320, after: 150 }, outlineLevel: 0, border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: ACCENT, space: 4 } } } },
    { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true, run: { size: 25, bold: true, font: "Arial", color: ACCENT }, paragraph: { spacing: { before: 220, after: 110 }, outlineLevel: 1 } },
  ] },
  numbering: { config: [{ reference: "b", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 520, hanging: 260 } } } }] }] },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } } },
    footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, border: { top: { style: BorderStyle.SINGLE, size: 4, color: RULE, space: 6 } }, children: [txt((cfg.footer || cfg.title || "Website Report") + "  \u00b7  Page ", { size: 16, color: "888888" }), new TextRun({ children: [PageNumber.CURRENT], size: 16, color: "888888" })] })] }) },
    children: kids,
  }],
});

Packer.toBuffer(doc).then((buf) => { fs.writeFileSync(outPath, buf); console.log("Wrote", outPath, `(${buf.length} bytes)`); });
