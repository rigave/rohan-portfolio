import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import PDFDocument from "pdfkit";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const data = JSON.parse(fs.readFileSync(path.join(root, "src/data/profile.json"), "utf8"));
const skills = JSON.parse(fs.readFileSync(path.join(root, "src/data/skills.json"), "utf8"));
const { profile, experience = [], courses = [] } = data;

const outDir = path.join(root, "public");
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, "Rohan_Igave_CV.pdf");

// Brand palette supplied by Rohan: #FFE74C yellow, #F7F5FB off-white, #312F2F charcoal, #957FEF lavender, #7161EF indigo
const C = {
  paper: "#F7F5FB",
  white: "#FFFFFF",
  ink: "#1E1C24",
  ink2: "#4B4756",
  muted: "#67627A",
  rule: "#DFDAEC",
  indigo: "#7161EF",
  indigoDeep: "#5442D8",
  lavender: "#957FEF",
  lilac: "#E4DDFB",
  yellow: "#FFE74C",
  charcoal: "#312F2F",
  onCharcoal: "#F7F5FB",
  onCharcoalSoft: "#CFC7E2",
};

const doc = new PDFDocument({
  size: "A4",
  margins: { top: 0, bottom: 0, left: 0, right: 0 },
  info: {
    Title: `${profile.name} - Curriculum Vitae`,
    Author: profile.name,
    Subject: "Senior graphic designer, UI/UX specialist and full stack developer",
  },
});
const stream = fs.createWriteStream(outFile);
doc.pipe(stream);

const W = doc.page.width;
const H = doc.page.height;
const M = 46;
const CW = W - M * 2;

// Shrink a single line of type until it fits maxWidth, so longer labels never collide.
function fitSize(text, font, start, min, maxWidth, spacing = 0) {
  doc.font(font);
  let size = start;
  while (size > min && doc.fontSize(size).widthOfString(text) + text.length * spacing > maxWidth) size -= 0.2;
  return size;
}

doc.rect(0, 0, W, H).fill(C.paper);
doc.rect(0, 0, W, 12).fill(C.indigo);

// Header
doc.fillColor(C.ink).font("Helvetica-Bold").fontSize(33).text(profile.name, M, 42, { characterSpacing: -0.6 });
const roleLine = "SENIOR GRAPHIC DESIGNER  |  UI/UX SPECIALIST  |  FULL STACK DEVELOPER";
doc
  .fillColor(C.indigoDeep)
  .font("Helvetica-Bold")
  .fontSize(fitSize(roleLine, "Helvetica-Bold", 10.4, 8, CW - 124, 0.4))
  .text(roleLine, M, 85, {
    characterSpacing: 0.4,
    width: CW - 124,
    lineBreak: false,
  });
doc
  .fillColor(C.ink2)
  .font("Helvetica")
  .fontSize(9.2)
  .text(
    `${profile.shortLocation}   |   ${profile.phone}   |   ${profile.email}   |   ${profile.availability}`,
    M,
    106,
    { width: CW - 104, lineBreak: false },
  );

// Charcoal monogram block at top-right
doc.save();
doc.roundedRect(W - M - 78, 42, 78, 78, 20).fill(C.ink);
doc.circle(W - M - 20, 58, 9).fill(C.yellow);
doc.fillColor(C.paper).font("Helvetica-Bold").fontSize(34).text("R.", W - M - 66, 66, { width: 54, align: "center", lineBreak: false });
doc.restore();

// Divider
doc.moveTo(M, 134).lineTo(W - M, 134).lineWidth(1).strokeColor(C.rule).stroke();

let y = 148;

function sectionTitle(title, yy) {
  doc.fillColor(C.ink).font("Helvetica-Bold").fontSize(11.5).text(title, M, yy, { lineBreak: false });
  doc.rect(M, yy + 18, 26, 3).fill(C.indigo);
  return yy + 32;
}

// Profile
y = sectionTitle("Profile", y);
doc
  .fillColor(C.ink2)
  .font("Helvetica")
  .fontSize(9.3)
  .lineGap(2.8)
  .text(
    `Senior graphic designer and developer based in Mumbai with over ${profile.experience.replace("+", "")} years of experience creating visual identities, digital interfaces and multimedia content. Blends creative vision with technical precision across graphic design, UI/UX, video editing, web and app development, with advanced practical use of AI tools.`,
    M,
    y,
    { width: CW },
  );
y = doc.y + 13;

// Experience
if (experience.length > 0) {
  y = sectionTitle("Experience", y);
  experience.forEach((job) => {
    doc
      .fillColor(C.ink)
      .font("Helvetica-Bold")
      .fontSize(10.2)
      .lineGap(0)
      .text(`${job.role}  ·  ${job.company}`, M, y, { width: CW - 128, lineBreak: false, ellipsis: true });
    doc
      .fillColor(C.muted)
      .font("Helvetica")
      .fontSize(8.8)
      .text(job.period, M, y + 1.4, { width: CW, align: "right", lineBreak: false });
    doc
      .fillColor(C.ink2)
      .font("Helvetica")
      .fontSize(9)
      .lineGap(2.2)
      .text(job.summary, M, y + 15, { width: CW - 6 });
    y = doc.y + 8;
  });
  y += 4;
}

// Skills — two-column card list, read from src/data/skills.json
y = sectionTitle("Skills & Tools", y);

const colGap = 18;
const colW = (CW - colGap) / 2;
const rowH = 70;
const cardH = rowH - 8;

skills.forEach((skill, i) => {
  const col = i % 2;
  const row = Math.floor(i / 2);
  const x = M + col * (colW + colGap);
  const top = y + row * rowH;
  const accent = skill.level === "Advanced" ? C.indigo : C.lavender;

  doc.save();
  doc.roundedRect(x, top, colW, cardH, 10).fill(C.white);
  doc.roundedRect(x, top, 4, cardH, 2).fill(accent);
  doc.restore();

  doc
    .fillColor(C.ink)
    .font("Helvetica-Bold")
    .fontSize(10)
    .lineGap(0)
    .text(skill.title, x + 16, top + 7, { width: colW - 112, lineBreak: false, ellipsis: true });
  doc
    .fillColor(skill.level === "Advanced" ? C.indigoDeep : C.muted)
    .font("Helvetica-Bold")
    .fontSize(6.8)
    .text(skill.level.toUpperCase(), x + colW - 92, top + 9, {
      width: 80,
      align: "right",
      characterSpacing: 0.5,
      lineBreak: false,
    });
  doc
    .fillColor(C.ink2)
    .font("Helvetica")
    .fontSize(7.7)
    .text(skill.tools.join(", "), x + 16, top + 22, { width: colW - 30, height: 19, ellipsis: true });
  doc
    .fillColor(C.muted)
    .font("Helvetica")
    .fontSize(7.5)
    .text(skill.focus.join(" · "), x + 16, top + 41, { width: colW - 30, height: 19, ellipsis: true });
});
y += Math.ceil(skills.length / 2) * rowH - 8 + 12;

// Details — 2 × 2 cards (Education | Languages / Certifications | Date of birth)
const coursePlatform = courses[0]?.platform ?? "Udemy";
const educationLine = `${profile.education} · ${profile.school}, ${profile.schoolYear}`;
const courseShort = courses.map((course) => course.shortName ?? course.name);
const courseLines = [];
if (courseShort.length > 0) courseLines.push(courseShort.slice(0, 2).join(" · "));
if (courseShort.length > 2) courseLines.push(courseShort.slice(2, 4).join(" · "));
if (courseShort.length > 4) courseLines.push(courseShort.slice(4).join(" · "));
const details = [
  { label: "Education", lines: [educationLine] },
  { label: "Languages", lines: [profile.languages.join(", ")] },
  { label: `Certifications · ${coursePlatform}`, lines: courseLines },
  { label: "Date of birth", lines: ["5 February 1996"] },
];

const detailGap = 10;
const detailW = (CW - detailGap) / 2;
const detailRowGap = 6;
const rowHeights = [44, 52];
const rowTops = [y, y + rowHeights[0] + detailRowGap];

details.forEach((item, i) => {
  const col = i % 2;
  const row = Math.floor(i / 2);
  const x = M + col * (detailW + detailGap);
  const top = rowTops[row];
  const cardH = rowHeights[row];
  doc.save();
  doc.roundedRect(x, top, detailW, cardH, 10).fill(C.lilac);
  doc.restore();
  doc
    .fillColor(C.muted)
    .font("Helvetica-Bold")
    .fontSize(6.8)
    .lineGap(0)
    .text(item.label.toUpperCase(), x + 12, top + 7, { characterSpacing: 0.6, lineBreak: false });
  if (item.lines.length === 1) {
    doc
      .fillColor(C.ink)
      .font("Helvetica-Bold")
      .fontSize(fitSize(item.lines[0], "Helvetica-Bold", 8.8, 7, detailW - 24))
      .text(item.lines[0], x + 12, top + 21, { width: detailW - 24, lineBreak: false, ellipsis: true });
  } else {
    const lineSize = Math.min(...item.lines.map((line) => fitSize(line, "Helvetica-Bold", 7.6, 6.4, detailW - 24)));
    item.lines.forEach((line, index) => {
      doc
        .fillColor(C.ink)
        .font("Helvetica-Bold")
        .fontSize(lineSize)
        .text(line, x + 12, top + 19 + index * (lineSize + 1.5), { width: detailW - 24, lineBreak: false, ellipsis: true });
    });
  }
});
const detailRows = Math.ceil(details.length / 2);
y += rowHeights.reduce((sum, value) => sum + value, 0) + detailRowGap * (detailRows - 1) + 10;

// Selected work strip
const barH = 48;
doc.save();
doc.roundedRect(M, y, CW, barH, 14).fill(C.charcoal);
doc.circle(M + 31, y + barH / 2, 11).fill(C.yellow);
doc.fillColor(C.ink).font("Helvetica-Bold").fontSize(16).text("R", M + 24.5, y + 15, { width: 13, align: "center", lineBreak: false });
doc.fillColor(C.onCharcoal).font("Helvetica-Bold").fontSize(10.2).text("Selected work", M + 54, y + 7, { lineBreak: false });
doc
  .fillColor(C.yellow)
  .font("Helvetica-Bold")
  .fontSize(9.2)
  .text("Daikin · Aditya Birla Capital · MG World · Postler · sharegb", M + 54, y + 22, {
    width: CW - 80,
    lineBreak: false,
    ellipsis: true,
  });
doc.restore();

// Footer
doc
  .fillColor(C.muted)
  .font("Helvetica")
  .fontSize(8.2)
  .text(`${profile.name}  |  ${profile.shortLocation}  |  ${profile.phone}  |  Curriculum vitae`, M, H - 36, { width: CW, align: "left", lineBreak: false });
doc
  .fillColor(C.indigoDeep)
  .font("Helvetica-Bold")
  .fontSize(8.2)
  .text("Graphic design / UI/UX / Motion / Web / Apps / AI", M, H - 36, { width: CW, align: "right", lineBreak: false });

doc.end();

await new Promise((resolve, reject) => {
  stream.on("finish", resolve);
  stream.on("error", reject);
});

console.log(`CV written to ${path.relative(root, outFile)}`);
