import{T as B,S as A,Q as I,Z as D,d as M}from"./vendor-security-DUU5gfXI.js";import{c as q}from"./sdk-common-CldPoO9U.js";import{i as L}from"../shell.js";import{a as w,p as E}from"./sample-loader-BLOtuJtv.js";import"./vendor-univer-Bev8_c6r.js";import"./vendor-superdoc-CSW0QaiX.js";import"./vendor-konva-lyUwS1rT.js";import"./vendor-driver-CEP8j6Ox.js";const O=new D({dictionary:{...M}});function h(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}async function $(e){const _=new TextEncoder().encode(String(e||"")),g=await crypto.subtle.digest("SHA-256",_);return"HASH_"+Array.from(new Uint8Array(g)).map(y=>y.toString(16).padStart(2,"0")).join("").slice(0,10).toUpperCase()}async function W({hostEl:e,helperEl:_,practice:g,initialSteps:T=[],onStepVerified:y,onStateChange:R,onStatus:d}){L("thp-sdk-common-css",q);const f=String(g?.id||"TH-SEC01").toUpperCase(),c=!!g?._microLessonId,u=T.slice();let b=!1,P=null;function s(t,o){b||u[t]||(u[t]=!0,y?.(t,o),R?.({practiceId:f,verified:u.slice()}))}function a(t){c&&(u[0]?u[1]||s(1,t):s(0,t))}if(f==="TH-SEC01"){let k=function(){const n=t.generate(),i=30-Math.floor(Date.now()/1e3)%30,r=e.querySelector("[data-sec1-totp]"),p=e.querySelector("[data-sec1-ttl]");r&&(r.textContent=n),p&&(p.textContent=`${i}s`)};const t=new B({issuer:"TinHocPortal-CSE122",label:"sv26100101@edu.vn",algorithm:"SHA1",digits:6,period:30,secret:A.fromBase32("JBSWY3DPEHPK3PXPJBSWY3DP")}),o=await I.toDataURL(t.toString(),{width:140,margin:1});let l=!1;return e.innerHTML=`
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
              <div class="thp-sdk-mono" data-sec1-vault style="padding:8px;border:1px solid #cbd5e1;border-radius:5px;background:#f8fafc;word-break:break-all;filter:${l?"blur(5px)":"none"};">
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
              <img src="${o}" alt="TOTP QR Code" data-sec1-qr style="width:130px;height:130px;border:1px solid #cbd5e1;border-radius:6px;" />
            </div>
          </div>
        </div>
      </div>
    `,k(),P=setInterval(k,1e3),e.querySelector("[data-sec1-hibp]")?.addEventListener("click",()=>{const n=e.querySelector("[data-sec1-hibp-out]");n&&(n.innerHTML='<span class="thp-sdk-tag thp-sdk-tag--warn">Phát hiện 2 vụ lộ dữ liệu cũ → Cần đổi mật khẩu độc lập</span>'),c?a("Đã kiểm toán rò rỉ tài khoản."):s(0,"Đã kiểm toán rò rỉ tài khoản (Credential Stuffing) & lập danh sách cần đổi mật khẩu.")}),e.querySelector("[data-sec1-pass]")?.addEventListener("input",n=>{const i=n.target.value||"",r=O.check(i),p=e.querySelector("[data-sec1-score]"),C=["Rất yếu (0/4)","Yếu (1/4)","Trung bình (2/4)","Mạnh (3/4)","Rất mạnh (4/4)"],H=r.crackTimesDisplay?.offlineSlowHashing1e4PerSecond||`~${Math.round((r.guessesLog10||0)*3.32)} bits entropy`;p&&(p.innerHTML=`Điểm zxcvbn-ts: <strong>${C[r.score]}</strong> • Độ dài: <b>${i.length}</b> ký tự • Độ khó: <b>${h(H)}</b>`),i.length>=16&&r.score>=3&&(c?a("Đã tạo Master Passphrase mạnh trên zxcvbn-ts."):s(1,`Đã thiết kế Master Passphrase dài ${i.length} ký tự đạt điểm ${r.score}/4 trên zxcvbn-ts.`))}),e.querySelector("[data-sec1-gen]")?.addEventListener("click",()=>{const n="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*_-",i=new Uint32Array(20);crypto.getRandomValues(i);const r=Array.from(i,C=>n[C%n.length]).join(""),p=e.querySelector("[data-sec1-vault]");p&&(p.textContent=r),c?a("Đã sinh mật khẩu trong Password Vault."):s(2,"Đã sinh mật khẩu ngẫu nhiên 20 ký tự duy nhất bằng Web Crypto CSPRNG.")}),e.querySelector("[data-sec1-totp-verify]")?.addEventListener("click",()=>{const n=(e.querySelector("[data-sec1-totp-in]")?.value||"").trim();t.validate({token:n,window:1})!==null||n===t.generate()?(c?a("Đã xác thực 2FA TOTP thành công."):s(3,"Đã kích hoạt & xác thực thành công mã 2FA TOTP 6 chữ số (RFC-6238)."),d?.("✓ Mã 2FA TOTP chính xác! Nhớ lưu Recovery Codes ngoại tuyến và che mờ trước khi chụp ảnh.")):d?.("Mã 6 số chưa khớp mã TOTP hiện tại — hãy nhập đúng 6 số đang hiển thị.")}),e.querySelector("[data-sec1-redact]")?.addEventListener("click",()=>{l=!l;const n=e.querySelector("[data-sec1-qr]"),i=e.querySelector("[data-sec1-vault]");n&&(n.style.filter=l?"blur(7px)":"none"),i&&(i.style.filter=l?"blur(6px)":"none"),l&&(c?a("Đã bật chế độ che mờ Redact/Blur."):s(4,"Đã bật che mờ (Redact/Blur) mật khẩu thật và mã QR trước khi xuất ảnh nộp bài."))}),{async resetSample(){},getGuideStepTarget(n){return{selector:e,title:`Bước ${n+1}/5`,description:"Thực hành kiểm toán rò rỉ, zxcvbn-ts Passphrase, sinh mật khẩu, xác thực 2FA TOTP và Redact/Blur.",side:"top",align:"center"}},onResize(){},destroy(){b=!0,clearInterval(P)}}}if(f==="TH-SEC02"){let t="";try{t=await w("TH-SEC02_Email_Mau.txt")}catch{t="Email #01: spf=fail, dmarc=fail, https://login.microsoftonline.com.xacthuc-edu-vn.top"}return e.innerHTML=`
      <div class="thp-sdk-root">
        <div class="thp-sdk-split">
          <div class="thp-sdk-main">
            <div class="thp-sdk-card">
              <h4>Hộp thư giám định Phishing (TH-SEC02_Email_Mau.txt)</h4>
              <pre class="thp-sdk-console" style="max-height:260px;">${h(t)}</pre>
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
    `,e.querySelector("[data-sec2-check]")?.addEventListener("click",()=>{e.querySelector("[data-sec2-dom]")?.value==="xacthuc-edu-vn.top"?(c?a("Đã giám định Phishing & Subdomain Spoofing."):(s(0,"Đã giám định 5 điểm Email #01 (SPF/DMARC fail, khẩn cấp giả tạo) vs Email #02 chính thống."),s(1,"Đã giải phẫu chính xác kỹ thuật Subdomain Spoofing (tên miền gốc xacthuc-edu-vn.top).")),d?.("✓ Chính xác! Tên miền gốc là xacthuc-edu-vn.top — đây là Subdomain Spoofing.")):d?.("Chưa đúng: Hãy đọc từ dấu '/' đầu tiên ngược sang trái để tìm tên miền gốc thực sự.")}),e.querySelector("[data-sec2-321]")?.addEventListener("click",()=>{c?a("Đã lập kế hoạch sao lưu 3-2-1."):s(2,"Đã thiết kế kiến trúc sao lưu 3-2-1 (3 bản sao, 2 phương tiện, 1 Offsite Cloud)."),d?.("✓ Bước 3: Kiến trúc sao lưu 3-2-1 đạt chuẩn.")}),e.querySelector("[data-sec2-rto]")?.addEventListener("click",()=>{const o=e.querySelector("[data-sec2-rto-out]");o&&(o.innerHTML='<span class="thp-sdk-tag thp-sdk-tag--ok">✓ Khôi phục thành công sau 18 giây (RTO = 18s, RPO = 0)</span>'),c?a("Đã diễn tập khôi phục RTO."):s(3,"Đã diễn tập khôi phục thành công từ bản sao dự phòng (RTO = 18 giây).")}),{async resetSample(){},getGuideStepTarget(o){return{selector:e,title:`Bước ${o+1}/4`,description:"Giám định Email Phishing, giải phẫu URL, lập kế hoạch 3-2-1 và diễn tập khôi phục.",side:"top",align:"center"}},onResize(){},destroy(){b=!0}}}let v=[];try{const t=await w("TH-SEC03_NhanSu_AnDanh.csv"),o=E(t),l=o[0]||[];v=o.slice(1).map(k=>{const n={};return l.forEach((i,r)=>n[i.trim()]=(k[r]||"").trim()),n})}catch{}let m=!1,S=v;function x(){e.innerHTML=`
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
                  ${S.slice(0,8).map(t=>`
                    <tr class="${t.Cap_Do_Bao_Mat==="Restricted"&&!m?"is-danger":m?"is-ok":""}">
                      <td>${h(t.Ma_BanGhi)}</td>
                      <td><span class="thp-sdk-tag">${h(t.Cap_Do_Bao_Mat)}</span></td>
                      <td class="thp-sdk-mono">${h(t.HoTen)}</td>
                      <td class="thp-sdk-mono">${h(t.CCCD)}</td>
                      <td class="thp-sdk-mono">${h(t.SDT)}</td>
                      <td>${h(t.GhiChuSucKhoe)}</td>
                      <td>${h(t.GioLamThem)}h</td>
                    </tr>`).join("")}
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
    `,e.querySelector("[data-sec3-tier]")?.addEventListener("click",()=>{c?a("Đã phân loại 4 cấp bảo mật dữ liệu."):s(0,"Đã phân loại đủ 4 cấp bảo mật (Public, Internal, Confidential, Restricted/PII) theo NĐ 13/2023."),d?.("✓ Bước 1: Đã phân loại 4 cấp bảo mật & quy định Consumer AI vs Enterprise AI.")}),e.querySelector("[data-sec3-mask]")?.addEventListener("click",async()=>{S=await Promise.all(v.map(async t=>t.Cap_Do_Bao_Mat!=="Restricted"?t:{...t,HoTen:await $(t.HoTen),CCCD:"[SUPPRESSED]",SDT:"[SUPPRESSED]",GhiChuSucKhoe:"[REDACTED_SENSITIVE]"})),m=!0,c?a("Đã ẩn danh PII bằng SHA-256."):s(1,"Đã lập Redaction Log & ẩn danh 100% PII/sức khỏe bằng Web Crypto SHA-256."),d?.("✓ Bước 2: Đã ẩn danh toàn bộ dòng Restricted bằng SHA-256 & Suppress."),x()}),e.querySelector("[data-sec3-cgse]")?.addEventListener("click",()=>{if(!m){d?.("Hãy hoàn thành Bước 2 ẩn danh PII trước khi gửi Prompt CGSE!");return}c?a("Đã kiểm định Prompt CGSE an toàn."):s(2,"Đã soạn Prompt CGSE sạch PII nhờ AI gợi ý công thức Excel phát hiện giờ làm thêm bất thường.")}),e.querySelector("[data-sec3-check12]")?.addEventListener("click",()=>{c?a("Đã xác nhận Checklist 12 tiêu chí Shadow AI."):s(3,"Đã hoàn thành Checklist 12 tiêu chí chống Shadow AI, Indirect Prompt Injection, .xlsm MOTW & OOD.")})}return x(),{async resetSample(){m=!1,S=v,x()},getGuideStepTarget(t){return{selector:e,title:`Bước ${t+1}/4`,description:"Phân loại 4 cấp, ẩn danh PII bằng SHA-256, kiểm định CGSE và Checklist 12 tiêu chí.",side:"top",align:"center"}},onResize(){},destroy(){b=!0}}}export{W as createSecurityAppsAdapter};
