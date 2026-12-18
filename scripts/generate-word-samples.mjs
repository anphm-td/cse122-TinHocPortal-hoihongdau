/**
 * Zero-dependency OOXML (.docx) starter template generator for TinHocPortal CSE122 (TH-W01..TH-W05).
 * Produces valid ZIP/OOXML .docx files in assets/samples/ readable by SuperDoc, MS Word, and LibreOffice.
 *
 * Run: node scripts/generate-word-samples.mjs
 */

import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SAMPLES_DIR = path.join(ROOT, "assets", "samples");

// ---------- Minimal Standards-Compliant ZIP Writer (Store / Deflate) ----------
const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function buildZip(entries) {
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBuf = Buffer.from(entry.name.replace(/\\/g, "/"), "utf8");
    const rawBuf = Buffer.isBuffer(entry.content)
      ? entry.content
      : Buffer.from(String(entry.content), "utf8");
    const compBuf = zlib.deflateRawSync(rawBuf);
    const crc = crc32(rawBuf);

    // Local file header (30 bytes + name)
    const lh = Buffer.alloc(30);
    lh.writeUInt32LE(0x04034b50, 0);
    lh.writeUInt16LE(20, 4); // version needed
    lh.writeUInt16LE(0x0800, 6); // UTF-8 flag
    lh.writeUInt16LE(8, 8); // deflate
    lh.writeUInt16LE(0, 10);
    lh.writeUInt16LE(0, 12);
    lh.writeUInt32LE(crc, 14);
    lh.writeUInt32LE(compBuf.length, 18);
    lh.writeUInt32LE(rawBuf.length, 22);
    lh.writeUInt16LE(nameBuf.length, 26);
    lh.writeUInt16LE(0, 28);

    localParts.push(lh, nameBuf, compBuf);

    // Central directory header (46 bytes + name)
    const ch = Buffer.alloc(46);
    ch.writeUInt32LE(0x02014b50, 0);
    ch.writeUInt16LE(20, 4); // version made by
    ch.writeUInt16LE(20, 6); // version needed
    ch.writeUInt16LE(0x0800, 8); // UTF-8 flag
    ch.writeUInt16LE(8, 10); // deflate
    ch.writeUInt16LE(0, 12);
    ch.writeUInt16LE(0, 14);
    ch.writeUInt32LE(crc, 16);
    ch.writeUInt32LE(compBuf.length, 20);
    ch.writeUInt32LE(rawBuf.length, 24);
    ch.writeUInt16LE(nameBuf.length, 28);
    ch.writeUInt16LE(0, 30);
    ch.writeUInt16LE(0, 32);
    ch.writeUInt16LE(0, 34);
    ch.writeUInt16LE(0, 36);
    ch.writeUInt32LE(0, 38);
    ch.writeUInt32LE(offset, 42);

    centralParts.push(ch, nameBuf);
    offset += lh.length + nameBuf.length + compBuf.length;
  }

  const centralBuf = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...localParts, centralBuf, eocd]);
}

// ---------- OOXML Helpers ----------
function xmlEsc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function run(text, opts = {}) {
  const rPr = [];
  if (opts.font) {
    rPr.push(`<w:rFonts w:ascii="${opts.font}" w:hAnsi="${opts.font}" w:cs="${opts.font}"/>`);
  }
  if (opts.bold) rPr.push("<w:b/>");
  if (opts.italic) rPr.push("<w:i/>");
  if (opts.underline) rPr.push('<w:u w:val="single"/>');
  if (opts.color) rPr.push(`<w:color w:val="${opts.color}"/>`);
  if (opts.size) {
    const halfPts = Math.round(opts.size * 2);
    rPr.push(`<w:sz w:val="${halfPts}"/><w:szCs w:val="${halfPts}"/>`);
  }
  const rPrXml = rPr.length ? `<w:rPr>${rPr.join("")}</w:rPr>` : "";
  return `<w:r>${rPrXml}<w:t xml:space="preserve">${xmlEsc(text)}</w:t></w:r>`;
}

function para(content, opts = {}) {
  const pPr = [];
  if (opts.style) pPr.push(`<w:pStyle w:val="${opts.style}"/>`);
  if (opts.align) pPr.push(`<w:jc w:val="${opts.align}"/>`);
  if (opts.before != null || opts.after != null || opts.line != null) {
    const attrs = [];
    if (opts.before != null) attrs.push(`w:before="${opts.before}"`);
    if (opts.after != null) attrs.push(`w:after="${opts.after}"`);
    if (opts.line != null) attrs.push(`w:line="${opts.line}" w:lineRule="auto"`);
    pPr.push(`<w:spacing ${attrs.join(" ")}/>`);
  }
  if (opts.firstLine != null) {
    pPr.push(`<w:ind w:firstLine="${opts.firstLine}"/>`);
  }
  if (opts.pageBreakBefore) {
    pPr.push("<w:pageBreakBefore/>");
  }
  const pPrXml = pPr.length ? `<w:pPr>${pPr.join("")}</w:pPr>` : "";
  const inner = Array.isArray(content)
    ? content.join("")
    : typeof content === "string"
    ? run(content, opts)
    : "";
  return `<w:p>${pPrXml}${inner}</w:p>`;
}

function table(rows, opts = {}) {
  const borderVal = opts.noBorder ? "none" : "single";
  const borderColor = opts.borderColor || "94A3B8";
  const tblBorders = `
    <w:tblBorders>
      <w:top w:val="${borderVal}" w:sz="4" w:space="0" w:color="${borderColor}"/>
      <w:left w:val="${borderVal}" w:sz="4" w:space="0" w:color="${borderColor}"/>
      <w:bottom w:val="${borderVal}" w:sz="4" w:space="0" w:color="${borderColor}"/>
      <w:right w:val="${borderVal}" w:sz="4" w:space="0" w:color="${borderColor}"/>
      <w:insideH w:val="${borderVal}" w:sz="4" w:space="0" w:color="${borderColor}"/>
      <w:insideV w:val="${borderVal}" w:sz="4" w:space="0" w:color="${borderColor}"/>
    </w:tblBorders>`;

  const colCount = rows[0]?.length || 2;
  const colWidth = Math.floor((opts.totalWidth || 9000) / colCount);
  const gridCols = Array.from({ length: colCount }, () => `<w:gridCol w:w="${colWidth}"/>`).join("");

  const trXml = rows
    .map((cells, rowIdx) => {
      const isHeader = opts.headerRow && rowIdx === 0;
      const trPr = isHeader ? "<w:trPr><w:tblHeader/></w:trPr>" : "";
      const tcXml = cells
        .map((cell) => {
          const text = typeof cell === "string" ? cell : cell.text;
          const cellOpts = typeof cell === "object" ? cell : {};
          const shd = isHeader
            ? '<w:shd w:val="clear" w:color="auto" w:fill="1E3A5F"/>'
            : cellOpts.fill
            ? `<w:shd w:val="clear" w:color="auto" w:fill="${cellOpts.fill}"/>`
            : "";
          const pXml = para(text, {
            align: cellOpts.align || (isHeader ? "center" : "left"),
            bold: isHeader || cellOpts.bold,
            italic: cellOpts.italic,
            color: isHeader ? "FFFFFF" : cellOpts.color,
            size: cellOpts.size || 12,
            after: 60
          });
          return `<w:tc><w:tcPr><w:tcW w:w="${colWidth}" w:type="dxa"/>${shd}</w:tcPr>${pXml}</w:tc>`;
        })
        .join("");
      return `<w:tr>${trPr}${tcXml}</w:tr>`;
    })
    .join("");

  return `<w:tbl><w:tblPr><w:tblW w:w="5000" w:type="pct"/>${tblBorders}</w:tblPr><w:tblGrid>${gridCols}</w:tblGrid>${trXml}</w:tbl>`;
}

const CONTENT_TYPES_XML = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
</Types>`;

const ROOT_RELS_XML = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;

const DOC_RELS_XML = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;

const STYLES_XML = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults>
    <w:rPrDefault>
      <w:rPr>
        <w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/>
        <w:sz w:val="26"/>
        <w:szCs w:val="26"/>
      </w:rPr>
    </w:rPrDefault>
    <w:pPrDefault>
      <w:pPr>
        <w:spacing w:after="120" w:line="288" w:lineRule="auto"/>
      </w:pPr>
    </w:pPrDefault>
  </w:docDefaults>
  <w:style w:type="paragraph" w:default="1" w:styleId="Normal">
    <w:name w:val="Normal"/>
    <w:qFormat/>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Heading1">
    <w:name w:val="heading 1"/>
    <w:basedOn w:val="Normal"/>
    <w:qFormat/>
    <w:pPr><w:keepNext/><w:spacing w:before="240" w:after="120"/><w:outlineLvl w:val="0"/></w:pPr>
    <w:rPr><w:b/><w:color w:val="0B6E99"/><w:sz w:val="30"/><w:szCs w:val="30"/></w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Heading2">
    <w:name w:val="heading 2"/>
    <w:basedOn w:val="Normal"/>
    <w:qFormat/>
    <w:pPr><w:keepNext/><w:spacing w:before="180" w:after="80"/><w:outlineLvl w:val="1"/></w:pPr>
    <w:rPr><w:b/><w:color w:val="1E3A5F"/><w:sz w:val="26"/><w:szCs w:val="26"/></w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Heading3">
    <w:name w:val="heading 3"/>
    <w:basedOn w:val="Normal"/>
    <w:qFormat/>
    <w:pPr><w:keepNext/><w:spacing w:before="120" w:after="60"/><w:outlineLvl w:val="2"/></w:pPr>
    <w:rPr><w:b/><w:i/><w:sz w:val="26"/><w:szCs w:val="26"/></w:rPr>
  </w:style>
</w:styles>`;

function makeDocx(bodyXml, sectOpts = {}) {
  const landscape = Boolean(sectOpts.landscape);
  const pgSz = landscape
    ? '<w:pgSz w:w="16838" w:h="11906" w:orient="landscape"/>'
    : '<w:pgSz w:w="11906" w:h="16838"/>';
  // Default NĐ 30 margins: Top 2cm (1134), Bottom 2cm (1134), Left 3cm (1701), Right 2cm (1134)
  const top = sectOpts.top ?? 1134;
  const bottom = sectOpts.bottom ?? 1134;
  const left = sectOpts.left ?? 1701;
  const right = sectOpts.right ?? 1134;
  const docXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    ${bodyXml}
    <w:sectPr>
      ${pgSz}
      <w:pgMar w:top="${top}" w:right="${right}" w:bottom="${bottom}" w:left="${left}" w:header="720" w:footer="720" w:gutter="0"/>
    </w:sectPr>
  </w:body>
</w:document>`;

  return buildZip([
    { name: "[Content_Types].xml", content: CONTENT_TYPES_XML },
    { name: "_rels/.rels", content: ROOT_RELS_XML },
    { name: "word/_rels/document.xml.rels", content: DOC_RELS_XML },
    { name: "word/styles.xml", content: STYLES_XML },
    { name: "word/document.xml", content: docXml }
  ]);
}

// ---------- 1. TH-W01: Thông báo hành chính theo NĐ 30/2020 ----------
const w01Body = [
  table(
    [
      [
        { text: "TRƯỜNG ĐẠI HỌC CÔNG NGHỆ THÔNG TIN\nKHOA CÔNG NGHỆ THÔNG TIN", align: "center", bold: true, size: 12 },
        { text: "CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM\nĐộc lập - Tự do - Hạnh phúc", align: "center", bold: true, size: 12 }
      ],
      [
        { text: "Số: 42/TB-KCNTT", align: "center", size: 12 },
        { text: "TP. Hồ Chí Minh, ngày 15 tháng 10 năm 2026", align: "center", italic: true, size: 12 }
      ]
    ],
    { noBorder: true }
  ),
  para("", { after: 60 }),
  para("THÔNG BÁO", { align: "center", bold: true, size: 15, after: 40 }),
  para("Về việc tuyển thành viên Ban Tổ chức Hội thảo Sinh viên NCKH Khoa CNTT năm 2026", {
    align: "center",
    bold: true,
    size: 13,
    after: 160
  }),
  para("1. Mục đích và yêu cầu:", { bold: true, size: 13, after: 60 }),
  para(
    "Nhằm thúc đẩy phong trào nghiên cứu khoa học trong sinh viên học phần Tin học đại cương (CSE122) và tạo môi trường thực hành kỹ năng tổ chức sự kiện học thuật, Khoa Công nghệ Thông tin thông báo tuyển thành viên Ban Tổ chức Hội thảo Sinh viên NCKH năm 2026.",
    { align: "both", firstLine: 720, size: 13 }
  ),
  para("2. Đối tượng và tiêu chuẩn đăng ký:", { bold: true, size: 13, after: 60 }),
  para(
    "Sinh viên chính quy các khóa đang học tập tại Khoa, có tinh thần trách nhiệm cao, sử dụng thành thạo bộ công cụ soạn thảo văn bản chuẩn Nghị định 30/2020/NĐ-CP và bảng tính điện tử.",
    { align: "both", firstLine: 720, size: 13 }
  ),
  para("3. Thời hạn và hình thức nộp hồ sơ:", { bold: true, size: 13, after: 60 }),
  para(
    "Sinh viên điền đầy đủ thông tin vào Phiếu đăng ký bên dưới (sử dụng Right Tab tại 16 cm kèm Leader chấm) và nộp trực tuyến trên cổng TinHocPortal trước 17:00 ngày 30/10/2026.",
    { align: "both", firstLine: 720, size: 13, after: 140 }
  ),
  para("PHIẾU ĐĂNG KÝ THAM GIA BAN TỔ CHỨC", { align: "center", bold: true, size: 13, after: 100 }),
  para("Họ và tên sinh viên: ...........................................................................", { size: 13, after: 60 }),
  para("Mã số sinh viên (MSSV): ....................................................................", { size: 13, after: 60 }),
  para("Lớp hành chính / Khóa: .....................................................................", { size: 13, after: 60 }),
  para("Email sinh viên (@edu.vn): .................................................................", { size: 13, after: 60 }),
  para("Tiểu ban đăng ký (Học thuật / Truyền thông / Kỹ thuật): .........................", { size: 13, after: 180 }),
  table(
    [
      [
        { text: "Nơi nhận:\n- Các lớp sinh viên K26;\n- Lưu: VP Khoa CNTT.", align: "left", italic: true, size: 11 },
        { text: "TRƯỞNG KHOA\n(Ký và ghi rõ họ tên)\n\nTS. Nguyễn Văn Minh", align: "center", bold: true, size: 12 }
      ]
    ],
    { noBorder: true }
  )
].join("\n");

// ---------- 2. TH-W02: Lịch trực & Quản lý thiết bị 12 ca (A4 Landscape) ----------
const w02RawLines = [
  "STT|Thứ|Ngày|Ca trực|Phòng máy|Số máy hoạt động|Sinh viên phụ trách|Ghi chú thiết bị",
  "01|Thứ 2|19/10/2026|Sáng (07:30-11:00)|PM-A201|40/40|Trần Minh Khôi|Ổn định, đã cập nhật Office",
  "02|Thứ 2|19/10/2026|Chiều (13:30-17:00)|PM-A201|39/40|Lê Thu Hà|Máy #14 lỗi chuột USB",
  "03|Thứ 3|20/10/2026|Sáng (07:30-11:00)|PM-A202|40/40|Nguyễn Quốc Bảo|Máy chiếu sáng rõ",
  "04|Thứ 3|20/10/2026|Chiều (13:30-17:00)|PM-A202|40/40|Phạm Gia Hân|Đã kiểm tra dây LAN",
  "05|Thứ 4|21/10/2026|Sáng (07:30-11:00)|PM-B104|38/40|Vũ Hoàng Nam|2 máy đang cài lại driver",
  "06|Thứ 4|21/10/2026|Chiều (13:30-17:00)|PM-B104|40/40|Đặng Ngọc Ánh|Đầy đủ thiết bị",
  "07|Thứ 5|22/10/2026|Sáng (07:30-11:00)|PM-A201|40/40|Hoàng Đức Anh|Ổn định",
  "08|Thứ 5|22/10/2026|Chiều (13:30-17:00)|PM-A201|40/40|Bùi Thanh Thảo|Đã thay chuột máy #14",
  "09|Thứ 6|23/10/2026|Sáng (07:30-11:00)|PM-A202|40/40|Đỗ Tuấn Kiệt|Chuẩn bị phòng thi thử",
  "10|Thứ 6|23/10/2026|Chiều (13:30-17:00)|PM-A202|39/40|Ngô Phương Linh|Máy #07 kẹt phím Enter",
  "11|Thứ 7|24/10/2026|Sáng (07:30-11:00)|PM-B104|40/40|Trần Minh Khôi|Trực ôn tập CSE122",
  "12|Thứ 7|24/10/2026|Chiều (13:30-17:00)|PM-B104|40/40|Lê Thu Hà|Tổng vệ sinh & khóa nguồn"
];

const w02Body = [
  para("BẢNG LỊCH TRỰC VÀ QUẢN LÝ THIẾT BỊ PHÒNG MÁY KHOA CNTT", {
    align: "center",
    bold: true,
    size: 14,
    after: 40
  }),
  para("Tuần thực hành học phần CSE122 (19/10/2026 – 24/10/2026) • Khổ giấy A4 Ngang", {
    align: "center",
    italic: true,
    size: 12,
    after: 140
  }),
  para(
    "Dữ liệu thô ngăn cách bằng dấu '|' (dùng Convert Text to Table → 8 cột, thêm tiêu đề 2 tầng & bật Repeat Header Rows):",
    { bold: true, size: 12, color: "0B6E99", after: 80 }
  ),
  ...w02RawLines.map((line) => para(line, { size: 11, after: 40 })),
  para("", { after: 120 }),
  table(
    [
      [
        { text: "NGƯỜI LẬP BẢNG\n(Ký, ghi rõ họ tên)", align: "center", bold: true, size: 11 },
        { text: "PHỤ TRÁCH PHÒNG MÁY\n(Ký, ghi rõ họ tên)", align: "center", bold: true, size: 11 },
        { text: "BAN CHỦ NHIỆM KHOA\n(Duyệt)", align: "center", bold: true, size: 11 }
      ]
    ],
    { noBorder: true, totalWidth: 14000 }
  )
].join("\n");

// ---------- 3. TH-W03: Báo cáo Khoa học Sinh viên (3 Section + Heading 1-3 + TOC) ----------
const w03Body = [
  para("TRƯỜNG ĐẠI HỌC CÔNG NGHỆ THÔNG TIN", { align: "center", bold: true, size: 13, after: 40 }),
  para("KHOA CÔNG NGHỆ THÔNG TIN", { align: "center", bold: true, size: 13, after: 300 }),
  para("BÁO CÁO KHOA HỌC SINH VIÊN", { align: "center", bold: true, size: 18, color: "0B6E99", after: 120 }),
  para("ỨNG DỤNG CÔNG NGHỆ SỐ TRONG GIÁO DỤC ĐẠI HỌC", { align: "center", bold: true, size: 15, after: 280 }),
  para("Sinh viên thực hiện: Nguyễn Minh An — MSSV: 26100101", { align: "center", size: 13, after: 60 }),
  para("Giảng viên hướng dẫn: TS. Trần Quốc Hùng", { align: "center", size: 13, after: 60 }),
  para("Học phần: Tin học đại cương (CSE122) — Năm học 2026–2027", { align: "center", italic: true, size: 12, after: 200 }),

  para("LỜI MỞ ĐẦU", { style: "Heading1", pageBreakBefore: true }),
  para(
    "Chuyển đổi số trong giáo dục đại học đang mở ra nhiều phương thức học tập tương tác mới. Báo cáo này hệ thống hóa thực trạng ứng dụng công cụ văn phòng thông minh, hạ tầng đám mây và trí tuệ nhân tạo có trách nhiệm trong hoạt động học tập của sinh viên năm nhất.",
    { align: "both", firstLine: 720 }
  ),

  para("MỤC LỤC", { align: "center", bold: true, size: 14, after: 80 }),
  para("[Vị trí chèn Mục lục tự động 3 cấp — References → Table of Contents → Show levels: 3]", {
    italic: true,
    color: "64748B",
    after: 160
  }),

  para("CHƯƠNG 1. CƠ SỞ LÝ THUYẾT VỀ CÔNG NGHỆ SỐ TRONG GIÁO DỤC", { style: "Heading1", pageBreakBefore: true }),
  para("1.1. Khái niệm chuyển đổi số học đường", { style: "Heading2" }),
  para(
    "Chuyển đổi số học đường không chỉ dừng lại ở việc số hóa bài giảng PDF mà còn tích hợp môi trường thực hành trực tuyến, đánh giá tự động và phân tích dữ liệu học tập.",
    { align: "both", firstLine: 720 }
  ),
  para("1.1.1. Mô hình lớp học kết hợp (Blended Learning)", { style: "Heading3" }),
  para(
    "Kết hợp hướng dẫn trực tiếp trên lớp với phòng thí nghiệm mô phỏng giúp sinh viên rèn luyện kỹ năng thao tác thật trên Word, Excel, PowerPoint và dòng lệnh.",
    { align: "both", firstLine: 720 }
  ),
  para("1.2. Chuẩn kỹ năng số cho sinh viên đại học", { style: "Heading2" }),
  para(
    "Bao gồm soạn thảo văn bản chuẩn hóa, phân tích dữ liệu bảng tính, an toàn thông tin cá nhân và tư duy thuật toán giải quyết vấn đề.",
    { align: "both", firstLine: 720 }
  ),

  para("CHƯƠNG 2. THỰC TRẠNG VÀ GIẢI PHÁP TRIỂN KHAI", { style: "Heading1" }),
  para("2.1. Khảo sát nhu cầu thực hành tại Khoa CNTT", { style: "Heading2" }),
  para(
    "Kết quả khảo sát 320 sinh viên K26 cho thấy 87% mong muốn có bài tập mô phỏng chấm điểm tự động ngay trên trình duyệt kèm hướng dẫn từng bước.",
    { align: "both", firstLine: 720 }
  ),
  para("2.2. Đề xuất kiến trúc cổng học tập TinHocPortal", { style: "Heading2" }),
  para(
    "Ứng dụng kiến trúc tĩnh kết hợp các bộ SDK mã nguồn mở chạy trực tiếp trên trình duyệt giúp giảm chi phí vận hành xuống 0đ và đảm bảo khả năng mở rộng.",
    { align: "both", firstLine: 720 }
  ),

  para("TÀI LIỆU THAM KHẢO", { style: "Heading1" }),
  para("[1] Chính phủ (2020), Nghị định số 30/2020/NĐ-CP về công tác văn thư.", { size: 12 }),
  para("[2] Bộ Giáo dục và Đào tạo (2025), Khung năng lực số cho người học đại học.", { size: 12 })
].join("\n");

// ---------- 4. TH-W04: Phôi Thư mời & Giấy chứng nhận (Mail Merge) ----------
const w04Body = [
  para("CÂU LẠC BỘ TIN HỌC SINH VIÊN • KHOA CÔNG NGHỆ THÔNG TIN", {
    align: "center",
    bold: true,
    size: 12,
    color: "0B6E99",
    after: 40
  }),
  para("THƯ MỜI & GIẤY CHỨNG NHẬN THAM GIA HỘI THẢO CSE122", {
    align: "center",
    bold: true,
    size: 15,
    after: 160
  }),
  para("Kính gửi: «Danh_Xung» «Ho_Ten»", { bold: true, size: 13, after: 80 }),
  para(
    "Ban Tổ chức Hội thảo Sinh viên Nghiên cứu Khoa học Khoa CNTT trân trọng kính mời «Danh_Xung» đến tham dự Lễ bảo vệ đề tài và nhận Giấy chứng nhận thành tích học phần Tin học đại cương.",
    { align: "both", firstLine: 720, size: 13, after: 140 }
  ),
  table(
    [
      [{ text: "THÔNG TIN CÁ NHÂN HÓA (MAIL MERGE)", bold: true }, { text: "TRƯỜNG DỮ LIỆU NGUỒN (CSV)", bold: true }],
      ["Họ và tên (IN HOA \\* Upper)", "«Ho_Ten»"],
      ["Mã số sinh viên / Lớp", "«MSSV» — Lớp «Lop»"],
      ["Phòng thi & Vị trí ghế", "«Phong_Thi» • Ghế «Vi_Tri_Ghe»"],
      ["Ngày bảo vệ (dd/MM/yyyy)", "«Ngay_Bao_Ve»"],
      ["Kinh phí hỗ trợ (#,##0 VNĐ)", "«Kinh_Phi_Ho_Tro» VNĐ"]
    ],
    { headerRow: true }
  ),
  para("", { after: 120 }),
  para(
    "Đề nghị «Danh_Xung» có mặt trước giờ khai mạc 15 phút và mang theo Thẻ sinh viên để điểm danh. Sự hiện diện của «Danh_Xung» góp phần tạo nên thành công của chương trình.",
    { align: "both", firstLine: 720, size: 13, after: 160 }
  ),
  para("Trân trọng,", { align: "right", italic: true, size: 13, after: 40 }),
  para("BAN TỔ CHỨC HỘI THẢO CSE122", { align: "right", bold: true, size: 13 })
].join("\n");

// ---------- 5. TH-W05: Thỏa thuận dịch vụ v1 & v2 (Compare & Track Changes) ----------
function makeContractDocx(txtFileName) {
  const txtPath = path.join(SAMPLES_DIR, txtFileName);
  const lines = fs
    .readFileSync(txtPath, "utf8")
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/);

  const parts = lines.map((line, idx) => {
    const trimmed = line.trim();
    if (!trimmed) return para("", { after: 40 });
    if (idx === 0) return para(trimmed, { align: "center", bold: true, size: 14, color: "0B6E99", after: 60 });
    if (idx === 1) return para(trimmed, { align: "center", italic: true, size: 11.5, color: "475569", after: 140 });
    if (/^Điều\s+\d+\./i.test(trimmed)) return para(trimmed, { style: "Heading2", after: 60 });
    return para(trimmed, { align: "both", firstLine: 560, size: 13, after: 100 });
  });

  return makeDocx(parts.join("\n"));
}

// ---------- Write All 6 Starter .docx Files ----------
const outputs = [
  { name: "TH-W01_ThongBao_ND30.docx", buf: makeDocx(w01Body) },
  { name: "TH-W02_LichTruc_PhongMay.docx", buf: makeDocx(w02Body, { landscape: true, top: 850, bottom: 850, left: 950, right: 950 }) },
  { name: "TH-W03_BaoCao_KhoaHoc.docx", buf: makeDocx(w03Body) },
  { name: "TH-W04_Phoi_ThuMoi_MailMerge.docx", buf: makeDocx(w04Body) },
  { name: "TH-W05_ThoaThuan_v1.docx", buf: makeContractDocx("TH-W05_BaoCao_v1.txt") },
  { name: "TH-W05_ThoaThuan_v2.docx", buf: makeContractDocx("TH-W05_BaoCao_v2.txt") }
];

for (const out of outputs) {
  const dest = path.join(SAMPLES_DIR, out.name);
  fs.writeFileSync(dest, out.buf);
  console.log(`Generated ${out.name} (${out.buf.length} bytes)`);
}
