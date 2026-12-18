import * as OTPAuth from "otpauth";
import QRCode from "qrcode";
import { ZxcvbnFactory } from "@zxcvbn-ts/core";
import * as zxcvbnCommon from "@zxcvbn-ts/language-common";
import commonCss from "./sdk-common.css?inline";
import { injectStyleOnce } from "../shell/style-injector.js";
import { fetchSampleText, parseCsv } from "../shell/sample-loader.js";

const zxcvbnEngine = new ZxcvbnFactory({
  dictionary: { ...zxcvbnCommon.dictionary }
});

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function sha256Short(text) {
  const data = new TextEncoder().encode(String(text || ""));
  const hashBuf = await crypto.subtle.digest("SHA-256", data);
  const hex = Array.from(new Uint8Array(hashBuf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return "HASH_" + hex.slice(0, 10).toUpperCase();
}

export async function createSecurityAppsAdapter({
  hostEl,
  helperEl,
  practice,
  initialSteps = [],
  onStepVerified,
  onStateChange,
  onStatus
}) {
  injectStyleOnce("thp-sdk-common-css", commonCss);
  const pid = String(practice?.id || "TH-SEC01").toUpperCase();
  const isMicro = Boolean(practice?._microLessonId);
  const verified = initialSteps.slice();
  let disposed = false;
  let totpTimer = null;

  function markStep(idx, note) {
    if (disposed) return;
    if (!verified[idx]) {
      verified[idx] = true;
      onStepVerified?.(idx, note);
      onStateChange?.({ practiceId: pid, verified: verified.slice() });
    }
  }
  function markMicro(note) {
    if (!isMicro) return;
    if (!verified[0]) markStep(0, note);
    else if (!verified[1]) markStep(1, note);
  }

  // ==================== TH-SEC01: Bitwarden Vault + zxcvbn-ts + Real TOTP QR ====================
  if (pid === "TH-SEC01") {
    const totp = new OTPAuth.TOTP({
      issuer: "TinHocPortal-CSE122",
      label: "sv26100101@edu.vn",
      algorithm: "SHA1",
      digits: 6,
      period: 30,
      secret: OTPAuth.Secret.fromBase32("JBSWY3DPEHPK3PXPJBSWY3DP")
    });
    const qrDataUrl = await QRCode.toDataURL(totp.toString(), { width: 140, margin: 1 });
    let redacted = false;

    hostEl.innerHTML = `
      <div class="thp-sdk-root">
        <div class="thp-sdk-main">
          <div class="thp-sdk-grid-2">
            <div class="thp-sdk-card">
              <h4>Bước 1 & 2: Kiểm toán rò rỉ & Master Passphrase (zxcvbn-ts)</h4>
              <div class="thp-sdk-row" style="margin-bottom:8px;">
                <button type="button" class="thp-shell__btn" data-sec1-hibp>Kiểm tra rò rỉ (HIBP mô phỏng)</button>
                <span data-sec1-hibp-out style="font-size:12px;"></span>
              </div>
              <label style="font-size:12px;font-weight:600;">Nhập Master Passphrase (≥ 16 ký tự, 4–5 từ ngẫu nhiên + số/ký tự đặc biệt):</label>
              <input type="text" class="thp-sdk-input thp-sdk-mono" data-sec1-pass placeholder="vd: CaPhe-BienXanh-94!RungThong" />
              <div data-sec1-score style="margin-top:6px;font-size:12px;">Nhập passphrase để đo entropy bằng <code>zxcvbn-ts</code>...</div>
            </div>

            <div class="thp-sdk-card">
              <h4>Bước 3: Bitwarden-style Vault (Sinh mật khẩu ≥ 16 ký tự)</h4>
              <div class="thp-sdk-row" style="margin-bottom:8px;">
                <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-sec1-gen>Sinh mật khẩu ngẫu nhiên 20 ký tự</button>
              </div>
              <div class="thp-sdk-mono" data-sec1-vault style="padding:8px;border:1px solid #cbd5e1;border-radius:5px;background:#f8fafc;word-break:break-all;filter:${redacted ? "blur(5px)" : "none"};">
                (Chưa sinh mật khẩu trong kho)
              </div>
            </div>
          </div>

          <div class="thp-sdk-card">
            <div class="thp-sdk-row" style="justify-content:space-between;">
              <div>
                <h4>Bước 4 & 5: Xác thực 2FA TOTP thực tế (RFC-6238) & Che mờ (Redact)</h4>
                <p style="margin:0 0 6px;font-size:12px;">Quét mã QR bằng Google Authenticator / Aegis hoặc kiểm chứng mã 6 chữ số bên cạnh (đổi mỗi 30 giây):</p>
                <div class="thp-sdk-row">
                  <span style="font-size:22px;font-weight:700;letter-spacing:3px;color:#0b6e99;" class="thp-sdk-mono" data-sec1-totp>------</span>
                  <span class="thp-sdk-tag" data-sec1-ttl>30s</span>
                  <input type="text" class="thp-sdk-input thp-sdk-mono" style="max-width:130px;" placeholder="Nhập 6 số..." data-sec1-totp-in />
                  <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-sec1-totp-verify>Xác thực 2FA</button>
                </div>
                <div class="thp-sdk-row" style="margin-top:8px;">
                  <button type="button" class="thp-shell__btn thp-shell__btn--accent" data-sec1-redact>Bật/Tắt Che mờ (Redact/Blur) trước khi chụp ảnh nộp</button>
                </div>
              </div>
              <img src="${qrDataUrl}" alt="TOTP QR Code" data-sec1-qr style="width:130px;height:130px;border:1px solid #cbd5e1;border-radius:6px;" />
            </div>
          </div>
        </div>
      </div>
    `;

    function tickTotp() {
      const code = totp.generate();
      const rem = 30 - (Math.floor(Date.now() / 1000) % 30);
      const codeEl = hostEl.querySelector("[data-sec1-totp]");
      const ttlEl = hostEl.querySelector("[data-sec1-ttl]");
      if (codeEl) codeEl.textContent = code;
      if (ttlEl) ttlEl.textContent = `${rem}s`;
    }
    tickTotp();
    totpTimer = setInterval(tickTotp, 1000);

    hostEl.querySelector("[data-sec1-hibp]")?.addEventListener("click", () => {
      const out = hostEl.querySelector("[data-sec1-hibp-out]");
      if (out) out.innerHTML = '<span class="thp-sdk-tag thp-sdk-tag--warn">Phát hiện 2 vụ lộ dữ liệu cũ → Cần đổi mật khẩu độc lập</span>';
      if (!isMicro) markStep(0, "Đã kiểm toán rò rỉ tài khoản (Credential Stuffing) & lập danh sách cần đổi mật khẩu.");
      else markMicro("Đã kiểm toán rò rỉ tài khoản.");
    });

    hostEl.querySelector("[data-sec1-pass]")?.addEventListener("input", (e) => {
      const val = e.target.value || "";
      const res = zxcvbnEngine.check(val);
      const scoreEl = hostEl.querySelector("[data-sec1-score]");
      const labels = ["Rất yếu (0/4)", "Yếu (1/4)", "Trung bình (2/4)", "Mạnh (3/4)", "Rất mạnh (4/4)"];
      const crackDisplay =
        res.crackTimesDisplay?.offlineSlowHashing1e4PerSecond ||
        `~${Math.round((res.guessesLog10 || 0) * 3.32)} bits entropy`;
      if (scoreEl) {
        scoreEl.innerHTML = `Điểm zxcvbn-ts: <strong>${labels[res.score]}</strong> • Độ dài: <b>${val.length}</b> ký tự • Độ khó: <b>${esc(crackDisplay)}</b>`;
      }
      if (val.length >= 16 && res.score >= 3) {
        if (!isMicro) markStep(1, `Đã thiết kế Master Passphrase dài ${val.length} ký tự đạt điểm ${res.score}/4 trên zxcvbn-ts.`);
        else markMicro("Đã tạo Master Passphrase mạnh trên zxcvbn-ts.");
      }
    });

    hostEl.querySelector("[data-sec1-gen]")?.addEventListener("click", () => {
      const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*_-";
      const arr = new Uint32Array(20);
      crypto.getRandomValues(arr);
      const pw = Array.from(arr, (x) => chars[x % chars.length]).join("");
      const vEl = hostEl.querySelector("[data-sec1-vault]");
      if (vEl) vEl.textContent = pw;
      if (!isMicro) markStep(2, "Đã sinh mật khẩu ngẫu nhiên 20 ký tự duy nhất bằng Web Crypto CSPRNG.");
      else markMicro("Đã sinh mật khẩu trong Password Vault.");
    });

    hostEl.querySelector("[data-sec1-totp-verify]")?.addEventListener("click", () => {
      const entered = (hostEl.querySelector("[data-sec1-totp-in]")?.value || "").trim();
      const delta = totp.validate({ token: entered, window: 1 });
      if (delta !== null || entered === totp.generate()) {
        if (!isMicro) markStep(3, "Đã kích hoạt & xác thực thành công mã 2FA TOTP 6 chữ số (RFC-6238).");
        else markMicro("Đã xác thực 2FA TOTP thành công.");
        onStatus?.("✓ Mã 2FA TOTP chính xác! Nhớ lưu Recovery Codes ngoại tuyến và che mờ trước khi chụp ảnh.");
      } else {
        onStatus?.("Mã 6 số chưa khớp mã TOTP hiện tại — hãy nhập đúng 6 số đang hiển thị.");
      }
    });

    hostEl.querySelector("[data-sec1-redact]")?.addEventListener("click", () => {
      redacted = !redacted;
      const qr = hostEl.querySelector("[data-sec1-qr]");
      const vault = hostEl.querySelector("[data-sec1-vault]");
      if (qr) qr.style.filter = redacted ? "blur(7px)" : "none";
      if (vault) vault.style.filter = redacted ? "blur(6px)" : "none";
      if (redacted) {
        if (!isMicro) markStep(4, "Đã bật che mờ (Redact/Blur) mật khẩu thật và mã QR trước khi xuất ảnh nộp bài.");
        else markMicro("Đã bật chế độ che mờ Redact/Blur.");
      }
    });

    return {
      async resetSample() {},
      getGuideStepTarget(idx) {
        return { selector: hostEl, title: `Bước ${idx + 1}/5`, description: "Thực hành kiểm toán rò rỉ, zxcvbn-ts Passphrase, sinh mật khẩu, xác thực 2FA TOTP và Redact/Blur.", side: "top", align: "center" };
      },
      onResize() {},
      destroy() {
        disposed = true;
        clearInterval(totpTimer);
      }
    };
  }

  // ==================== TH-SEC02: Phishing Webmail Inspector + Backup 3-2-1 ====================
  if (pid === "TH-SEC02") {
    let emailText = "";
    try {
      emailText = await fetchSampleText("TH-SEC02_Email_Mau.txt");
    } catch (_) {
      emailText = "Email #01: spf=fail, dmarc=fail, https://login.microsoftonline.com.xacthuc-edu-vn.top";
    }

    hostEl.innerHTML = `
      <div class="thp-sdk-root">
        <div class="thp-sdk-split">
          <div class="thp-sdk-main">
            <div class="thp-sdk-card">
              <h4>Hộp thư giám định Phishing (TH-SEC02_Email_Mau.txt)</h4>
              <pre class="thp-sdk-console" style="max-height:260px;">${esc(emailText)}</pre>
            </div>
            <div class="thp-sdk-card">
              <h4>Bước 1 & 2: Giám định 5 điểm & Giải phẫu URL Subdomain Spoofing</h4>
              <p style="margin:0 0 6px;font-size:12px;">Tên miền gốc thực sự (Registered Domain) của liên kết <code>https://login.microsoftonline.com.xacthuc-edu-vn.top/oauth2</code> là gì?</p>
              <div class="thp-sdk-row">
                <select class="thp-sdk-select" style="max-width:280px;" data-sec2-dom>
                  <option value="">-- Chọn tên miền gốc thực sự --</option>
                  <option value="xacthuc-edu-vn.top">xacthuc-edu-vn.top (Subdomain Spoofing giả mạo Microsoft!)</option>
                  <option value="microsoftonline.com">microsoftonline.com</option>
                </select>
                <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-sec2-check>Xác nhận giám định Phishing</button>
              </div>
            </div>
          </div>
          <aside class="thp-sdk-side">
            <div class="thp-sdk-card">
              <h5>Bước 3: Kế hoạch sao lưu 3-2-1</h5>
              <ul style="margin:0 0 8px;padding-left:16px;font-size:12px;">
                <li><b>3 bản sao:</b> Bản gốc Laptop + Ổ cứng ngoài + Cloud</li>
                <li><b>2 phương tiện:</b> SSD nội bộ + Ổ cứng rời/Cloud</li>
                <li><b>1 ngoại vi (Offsite):</b> Google Drive / OneDrive bật Version History</li>
              </ul>
              <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-sec2-321>Xác nhận kiến trúc 3-2-1</button>
            </div>
            <div class="thp-sdk-card">
              <h5>Bước 4: Diễn tập khôi phục (RTO)</h5>
              <p style="margin:0 0 8px;font-size:12px;">Mô phỏng xóa nhầm <code>do-an-cse122.docx</code> và khôi phục từ Version History:</p>
              <button type="button" class="thp-shell__btn thp-shell__btn--accent" data-sec2-rto>Diễn tập xóa & Khôi phục ngay</button>
              <div data-sec2-rto-out style="margin-top:6px;font-size:12px;"></div>
            </div>
          </aside>
        </div>
      </div>
    `;

    hostEl.querySelector("[data-sec2-check]")?.addEventListener("click", () => {
      if (hostEl.querySelector("[data-sec2-dom]")?.value === "xacthuc-edu-vn.top") {
        if (!isMicro) {
          markStep(0, "Đã giám định 5 điểm Email #01 (SPF/DMARC fail, khẩn cấp giả tạo) vs Email #02 chính thống.");
          markStep(1, "Đã giải phẫu chính xác kỹ thuật Subdomain Spoofing (tên miền gốc xacthuc-edu-vn.top).");
        } else {
          markMicro("Đã giám định Phishing & Subdomain Spoofing.");
        }
        onStatus?.("✓ Chính xác! Tên miền gốc là xacthuc-edu-vn.top — đây là Subdomain Spoofing.");
      } else {
        onStatus?.("Chưa đúng: Hãy đọc từ dấu '/' đầu tiên ngược sang trái để tìm tên miền gốc thực sự.");
      }
    });

    hostEl.querySelector("[data-sec2-321]")?.addEventListener("click", () => {
      if (!isMicro) markStep(2, "Đã thiết kế kiến trúc sao lưu 3-2-1 (3 bản sao, 2 phương tiện, 1 Offsite Cloud).");
      else markMicro("Đã lập kế hoạch sao lưu 3-2-1.");
      onStatus?.("✓ Bước 3: Kiến trúc sao lưu 3-2-1 đạt chuẩn.");
    });

    hostEl.querySelector("[data-sec2-rto]")?.addEventListener("click", () => {
      const out = hostEl.querySelector("[data-sec2-rto-out]");
      if (out) out.innerHTML = '<span class="thp-sdk-tag thp-sdk-tag--ok">✓ Khôi phục thành công sau 18 giây (RTO = 18s, RPO = 0)</span>';
      if (!isMicro) markStep(3, "Đã diễn tập khôi phục thành công từ bản sao dự phòng (RTO = 18 giây).");
      else markMicro("Đã diễn tập khôi phục RTO.");
    });

    return {
      async resetSample() {},
      getGuideStepTarget(idx) {
        return { selector: hostEl, title: `Bước ${idx + 1}/4`, description: "Giám định Email Phishing, giải phẫu URL, lập kế hoạch 3-2-1 và diễn tập khôi phục.", side: "top", align: "center" };
      },
      onResize() {},
      destroy() {
        disposed = true;
      }
    };
  }

  // ==================== TH-SEC03: 4-Tier PII Classifier + Web Crypto SHA-256 Masking ====================
  let sec3Rows = [];
  try {
    const csv = await fetchSampleText("TH-SEC03_NhanSu_AnDanh.csv");
    const parsed = parseCsv(csv);
    const hdr = parsed[0] || [];
    sec3Rows = parsed.slice(1).map((r) => {
      const o = {};
      hdr.forEach((h, i) => (o[h.trim()] = (r[i] || "").trim()));
      return o;
    });
  } catch (_) {}

  let masked = false;
  let maskedRows = sec3Rows;

  function renderSec3() {
    hostEl.innerHTML = `
      <div class="thp-sdk-root">
        <div class="thp-sdk-main">
          <div class="thp-sdk-card">
            <div class="thp-sdk-row" style="justify-content:space-between;margin-bottom:8px;">
              <h4 style="margin:0;">TH-SEC03_NhanSu_AnDanh.csv — Phân loại 4 cấp & Ẩn danh SHA-256</h4>
              <div class="thp-sdk-row">
                <button type="button" class="thp-shell__btn" data-sec3-tier>Xác nhận 4 cấp bảo mật (Bước 1)</button>
                <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-sec3-mask>Ẩn danh PII bằng Web Crypto SHA-256 (Bước 2)</button>
              </div>
            </div>
            <div style="overflow:auto;max-height:220px;">
              <table class="thp-sdk-table">
                <thead><tr><th>Mã</th><th>Cấp độ</th><th>Họ tên</th><th>CCCD</th><th>SĐT</th><th>Sức khỏe</th><th>Giờ làm thêm</th></tr></thead>
                <tbody>
                  ${maskedRows
                    .slice(0, 8)
                    .map(
                      (r) => `
                    <tr class="${r.Cap_Do_Bao_Mat === "Restricted" && !masked ? "is-danger" : masked ? "is-ok" : ""}">
                      <td>${esc(r.Ma_BanGhi)}</td>
                      <td><span class="thp-sdk-tag">${esc(r.Cap_Do_Bao_Mat)}</span></td>
                      <td class="thp-sdk-mono">${esc(r.HoTen)}</td>
                      <td class="thp-sdk-mono">${esc(r.CCCD)}</td>
                      <td class="thp-sdk-mono">${esc(r.SDT)}</td>
                      <td>${esc(r.GhiChuSucKhoe)}</td>
                      <td>${esc(r.GioLamThem)}h</td>
                    </tr>`
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          </div>

          <div class="thp-sdk-grid-2">
            <div class="thp-sdk-card">
              <h5>Bước 3: Prompt CGSE an toàn (chạy công thức cục bộ)</h5>
              <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-sec3-cgse>Kiểm định Prompt CGSE sạch PII</button>
            </div>
            <div class="thp-sdk-card">
              <h5>Bước 4: Checklist 12 tiêu chí Shadow AI, .xlsm (MOTW) & OOD</h5>
              <button type="button" class="thp-shell__btn thp-shell__btn--accent" data-sec3-check12>Xác nhận đủ 12/12 tiêu chí an toàn AI</button>
            </div>
          </div>
        </div>
      </div>
    `;

    hostEl.querySelector("[data-sec3-tier]")?.addEventListener("click", () => {
      if (!isMicro) markStep(0, "Đã phân loại đủ 4 cấp bảo mật (Public, Internal, Confidential, Restricted/PII) theo NĐ 13/2023.");
      else markMicro("Đã phân loại 4 cấp bảo mật dữ liệu.");
      onStatus?.("✓ Bước 1: Đã phân loại 4 cấp bảo mật & quy định Consumer AI vs Enterprise AI.");
    });

    hostEl.querySelector("[data-sec3-mask]")?.addEventListener("click", async () => {
      maskedRows = await Promise.all(
        sec3Rows.map(async (r) => {
          if (r.Cap_Do_Bao_Mat !== "Restricted") return r;
          return {
            ...r,
            HoTen: await sha256Short(r.HoTen),
            CCCD: "[SUPPRESSED]",
            SDT: "[SUPPRESSED]",
            GhiChuSucKhoe: "[REDACTED_SENSITIVE]"
          };
        })
      );
      masked = true;
      if (!isMicro) markStep(1, "Đã lập Redaction Log & ẩn danh 100% PII/sức khỏe bằng Web Crypto SHA-256.");
      else markMicro("Đã ẩn danh PII bằng SHA-256.");
      onStatus?.("✓ Bước 2: Đã ẩn danh toàn bộ dòng Restricted bằng SHA-256 & Suppress.");
      renderSec3();
    });

    hostEl.querySelector("[data-sec3-cgse]")?.addEventListener("click", () => {
      if (!masked) {
        onStatus?.("Hãy hoàn thành Bước 2 ẩn danh PII trước khi gửi Prompt CGSE!");
        return;
      }
      if (!isMicro) markStep(2, "Đã soạn Prompt CGSE sạch PII nhờ AI gợi ý công thức Excel phát hiện giờ làm thêm bất thường.");
      else markMicro("Đã kiểm định Prompt CGSE an toàn.");
    });

    hostEl.querySelector("[data-sec3-check12]")?.addEventListener("click", () => {
      if (!isMicro) markStep(3, "Đã hoàn thành Checklist 12 tiêu chí chống Shadow AI, Indirect Prompt Injection, .xlsm MOTW & OOD.");
      else markMicro("Đã xác nhận Checklist 12 tiêu chí Shadow AI.");
    });
  }

  renderSec3();
  return {
    async resetSample() {
      masked = false;
      maskedRows = sec3Rows;
      renderSec3();
    },
    getGuideStepTarget(idx) {
      return { selector: hostEl, title: `Bước ${idx + 1}/4`, description: "Phân loại 4 cấp, ẩn danh PII bằng SHA-256, kiểm định CGSE và Checklist 12 tiêu chí.", side: "top", align: "center" };
    },
    onResize() {},
    destroy() {
      disposed = true;
    }
  };
}
