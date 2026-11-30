// Membuat gambar 1080x1080 dari teks menfess (dijalankan oleh GitHub Actions)
import sharp from "sharp";
import fs from "fs";
const text = process.env.TEXT || "", to = process.env.TO || "";
const id = Date.now();
const esc = s => s.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function wrap(s, n) {
  const out = [];
  for (const para of s.split("\n")) {
    let line = "";
    for (const w of para.split(" ")) {
      if ((line + " " + w).trim().length > n) { out.push(line.trim()); line = w; } else line += " " + w;
    }
    out.push(line.trim());
  }
  return out;
}
const lines = wrap(text, 27).slice(0, 12);
const y0 = 540 - lines.length * 32;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#140f2b"/><stop offset="1" stop-color="#3a1c4f"/></linearGradient></defs>
<rect width="1080" height="1080" fill="url(#g)"/>
<rect x="80" y="80" width="920" height="920" rx="48" fill="#fff" fill-opacity="0.08" stroke="#fff" stroke-opacity="0.25" stroke-width="2"/>
<text x="140" y="180" font-size="40" fill="#ff8fb1" font-family="sans-serif">${to ? "Untuk: " + esc(to) : ""}</text>
${lines.map((l, i) => `<text x="140" y="${y0 + i * 64}" font-size="48" fill="#f4f0ff" font-family="sans-serif">${esc(l)}</text>`).join("")}
<text x="140" y="940" font-size="30" fill="#b9aee6" font-family="sans-serif">#menfess</text></svg>`;
fs.mkdirSync("images", { recursive: true });
await sharp(Buffer.from(svg)).png().toFile(`images/${id}.png`);
fs.appendFileSync(process.env.GITHUB_OUTPUT, `id=${id}\n`);
