import{J as D}from"./vendor-jszip-qcYy7VEH.js";import{c as N}from"./sdk-common-CldPoO9U.js";import{i as A}from"../shell.js";import{a as H,p as M}from"./sample-loader-BLOtuJtv.js";import"./vendor-univer-Bev8_c6r.js";import"./vendor-superdoc-CSW0QaiX.js";import"./vendor-konva-lyUwS1rT.js";import"./vendor-driver-CEP8j6Ox.js";function l(c){return String(c??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}const T=[{target:'[data-guide-id="ai-redact-btn"]',title:"Bước 1/5: Ẩn danh PII bắt buộc trước khi hỏi AI",description:"Bấm 'Ẩn danh PII (Xóa Họ tên, CCCD, SĐT)' để mở khóa cổng AI Copilot an toàn."},{target:'[data-guide-id="ai-tab-excel"]',title:"Bước 2/5: Phần A — Gỡ lỗi công thức Excel (CGSE)",description:"Gửi prompt CGSE gỡ lỗi mốc biên >= và xác nhận NV02=6, NV03=12, SUM=30 triệu."},{target:'[data-guide-id="ai-tab-word"]',title:"Bước 3/5: Phần B — Rút trích Biên bản họp (MoM)",description:"Dùng prompt CGSE kèm luật cấm bịa hạn chót để giữ nguyên trạng thái 'Chưa xác định'."},{target:'[data-guide-id="ai-tab-ppt"]',title:"Bước 4/5: Phần C — Dàn ý 6 Slide 1-6-6 & Đối chiếu số liệu",description:"Kiểm chứng 100% số liệu Quý 1/2026 (1,250 phiếu, +18%, 89.6% vs 90.0%, 9.4h → 6.2h)."},{target:'[data-guide-id="ai-log-btn"]',title:"Bước 5/5: Hoàn thiện Nhật ký kiểm chứng 5 cột",description:"Xác nhận bảng Human-in-the-Loop 5 cột và xuất gói nộp .zip."}];async function q({hostEl:c,helperEl:m,practice:S,initialSteps:f=[],onStepVerified:v,onStateChange:x,onStatus:_}){A("thp-sdk-common-css",N);const P=String(S?.id||"TH-AI01").toUpperCase(),p=!!S?._microLessonId,b=f.slice();let k=!1,C=[];try{const a=await H("TH-AI01_NhanSu_CoPII.csv"),s=M(a),e=s[0]||[];C=s.slice(1).map(t=>{const n={};return e.forEach((o,y)=>n[o.trim()]=(t[y]||"").trim()),n})}catch{C=[{Ma_NV:"NV01",Ho_Ten:"Nguyễn Văn Bình",CCCD:"079098001234",So_DT:"0912345678",Doanh_So:"220",KPI_PhanTram:"105%"},{Ma_NV:"NV02",Ho_Ten:"Trần Thị Lan",CCCD:"001199004567",So_DT:"0987654321",Doanh_So:"150",KPI_PhanTram:"90%"},{Ma_NV:"NV03",Ho_Ten:"Lê Quốc Hưng",CCCD:"048097008899",So_DT:"0905112233",Doanh_So:"200",KPI_PhanTram:"100%"},{Ma_NV:"NV04",Ho_Ten:"Phạm Thu Hà",CCCD:"079196005544",So_DT:"0938998877",Doanh_So:"110",KPI_PhanTram:"95%"},{Ma_NV:"NV05",Ho_Ten:"Đỗ Minh Quang",CCCD:"031095002211",So_DT:"0977445566",Doanh_So:"180",KPI_PhanTram:"85%"}]}let r=!1,h="excel";const i=[];function d(a,s){k||b[a]||(b[a]=!0,v?.(a,s),x?.({practiceId:P,verified:b.slice()}))}function u(a){p&&(b[0]?b[1]||d(1,a):d(0,a))}function I(a,s){const e=Number(a)||0,t=Number(String(s).replace("%",""))||0;return e>=200&&t>=100?12:e>=150&&t>=90?6:0}function g(){const a=C.map(t=>{const n=I(t.Doanh_So,t.KPI_PhanTram);return`
          <tr class="${r?"is-ok":"is-danger"}">
            <td><strong>${l(t.Ma_NV)}</strong></td>
            <td>${r?"<span class='thp-sdk-tag thp-sdk-tag--ok'>[ĐÃ ẨN DANH]</span>":l(t.Ho_Ten)}</td>
            <td class="thp-sdk-mono">${r?"REDACTED":l(t.CCCD)}</td>
            <td class="thp-sdk-mono">${r?"REDACTED":l(t.So_DT)}</td>
            <td>${l(t.Doanh_So)} Tr</td>
            <td>${l(t.KPI_PhanTram)}</td>
            <td><strong>${n} Tr</strong></td>
          </tr>
        `}).join(""),s=C.reduce((t,n)=>t+I(n.Doanh_So,n.KPI_PhanTram),0);let e="";h==="excel"?e=`
        <div class="thp-sdk-card">
          <h4>Dữ liệu nhân sự (TH-AI01_NhanSu_CoPII.csv) ${r?'<span class="thp-sdk-tag thp-sdk-tag--ok">PII SẠCH — AN TOÀN</span>':'<span class="thp-sdk-tag thp-sdk-tag--err">CHỨA PII — CHẶN GỬI AI</span>'}</h4>
          <table class="thp-sdk-table">
            <thead><tr><th>Ma_NV</th><th>Ho_Ten</th><th>CCCD</th><th>So_DT</th><th>Doanh_So</th><th>KPI</th><th>Muc_Thuong (Mốc biên >=)</th></tr></thead>
            <tbody>${a}</tbody>
            <tfoot><tr><td colspan="6" style="text-align:right;"><strong>SUM(G2:G6)</strong></td><td><strong>${s} Triệu</strong></td></tr></tfoot>
          </table>
          <p style="margin:8px 0 0;font-size:12px;color:#475569;">
            Công thức chuẩn đã sửa mốc biên: <code>=IF(AND(E2&gt;=200,F2&gt;=1),12,IF(AND(E2&gt;=150,F2&gt;=0.9),6,0))</code> → NV02=6, NV03=12, Tổng=30 triệu.
          </p>
        </div>
      `:h==="word"?e=`
        <div class="thp-sdk-card">
          <h4>Phần B — Biên bản họp (MoM) & Bảng Action Items 4 cột</h4>
          <table class="thp-sdk-table">
            <thead><tr><th>Đầu việc (Action Item)</th><th>Người phụ trách (Owner)</th><th>Hạn chót (Deadline)</th><th>Trạng thái</th></tr></thead>
            <tbody>
              <tr><td>Chốt danh sách thiết bị phòng máy Q2</td><td>Trưởng nhóm Kỹ thuật</td><td>25/04/2026</td><td>Đang thực hiện</td></tr>
              <tr><td>Khảo sát nhà cung cấp màn hình dự phòng</td><td>Ban Hậu cần</td><td><strong>Chưa xác định</strong> (không bịa)</td><td>Chờ chốt</td></tr>
              <tr><td>Hoàn thiện báo cáo tài chính tuần 3</td><td>Kế toán dự án</td><td>28/04/2026</td><td>Đang thực hiện</td></tr>
            </tbody>
          </table>
        </div>
      `:h==="ppt"?e=`
        <div class="thp-sdk-card">
          <h4>Phần C — Dàn ý 6 Slide Action Title (1-6-6) • Đối chiếu Quý 1/2026</h4>
          <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:4px;">
            <li><strong>Slide 1:</strong> Tổng kết Quý 1/2026 — Xử lý <b>1,250 phiếu</b> (+<b>18%</b> so với Quý trước).</li>
            <li><strong>Slide 2:</strong> Tỷ lệ đúng SLA đạt <b>89.6%</b> (thiếu 0.4% so với mục tiêu <b>90.0%</b>).</li>
            <li><strong>Slide 3:</strong> Thời gian xử lý trung bình giảm mạnh từ <b>9.4h → 6.2h</b>.</li>
            <li><strong>Slide 4:</strong> 3 nguyên nhân gốc gây trễ hạn ở nhóm yêu cầu phức tạp.</li>
            <li><strong>Slide 5:</strong> Kế hoạch hành động Quý 2 đạt SLA >= 92%.</li>
            <li><strong>Slide 6:</strong> Phân bổ nguồn lực & Mốc kiểm tra hàng tuần.</li>
          </ul>
        </div>
      `:e=`
        <div class="thp-sdk-card">
          <h4>Nhật ký kiểm chứng Human-in-the-Loop (5 cột)</h4>
          <table class="thp-sdk-table">
            <thead><tr><th>Hạng mục</th><th>Ẩn danh PII</th><th>Lỗi AI phát hiện</th><th>Chỉnh sửa của con người</th><th>Kết quả kiểm chứng</th></tr></thead>
            <tbody>
              ${i.length?i.map(t=>`<tr><td>${l(t.part)}</td><td>${l(t.pii)}</td><td>${l(t.bug)}</td><td>${l(t.fix)}</td><td><span class="thp-sdk-tag thp-sdk-tag--ok">Đạt</span></td></tr>`).join(""):'<tr><td colspan="5" style="color:#64748b;">Chưa có mục kiểm chứng. Hãy ẩn danh PII và chạy kiểm thử ở Phần A, B, C.</td></tr>'}
            </tbody>
          </table>
        </div>
      `,c.innerHTML=`
      <div class="thp-sdk-root">
        <div class="thp-sdk-tabs">
          <button type="button" class="thp-sdk-tab ${h==="excel"?"is-active":""}" data-guide-id="ai-tab-excel" data-ai-tab="excel">Phần A: Excel</button>
          <button type="button" class="thp-sdk-tab ${h==="word"?"is-active":""}" data-guide-id="ai-tab-word" data-ai-tab="word">Phần B: Word MoM</button>
          <button type="button" class="thp-sdk-tab ${h==="ppt"?"is-active":""}" data-guide-id="ai-tab-ppt" data-ai-tab="ppt">Phần C: 6 Slide 1-6-6</button>
          <button type="button" class="thp-sdk-tab ${h==="log"?"is-active":""}" data-guide-id="ai-log-btn" data-ai-tab="log">Nhật ký HITL (${i.length})</button>
        </div>
        <div class="thp-sdk-split">
          <div class="thp-sdk-main">${e}</div>
          <aside class="thp-sdk-side" aria-label="AI Copilot Drawer">
            <div class="thp-sdk-card">
              <h5>AI Copilot Drawer (Chuẩn CGSE)</h5>
              ${r?`<p style="margin:0 0 6px;color:#166534;font-weight:600;">✓ Đã ẩn danh PII — Cổng Copilot đã mở khóa.</p>
                     <label style="font-size:12px;font-weight:600;">Nhập Prompt theo khung CGSE (Context, Goal, Structure, Edge-cases):</label>
                     <textarea class="thp-sdk-textarea" data-ai-prompt rows="4" placeholder="Ví dụ: Context: Bảng doanh số đã ẩn danh... Goal: Gỡ lỗi công thức >=... Structure: Bảng 4 cột... Edge-cases: Không bịa hạn chót, giữ Chưa xác định..."></textarea>
                     <div class="thp-sdk-row" style="margin-top:6px;">
                       <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-ai-send>Kiểm định & Gửi Copilot</button>
                       <button type="button" class="thp-shell__btn" data-ai-fill>Nạp mẫu CGSE</button>
                     </div>`:`<p style="margin:0 0 8px;color:#991b1b;font-weight:600;">Cổng AI đang KHÓA vì dữ liệu còn chứa Ho_Ten, CCCD, So_DT (PII).</p>
                     <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-guide-id="ai-redact-btn" data-ai-redact>Ẩn danh PII ngay (Bước 1 bắt buộc)</button>`}
            </div>
            <div class="thp-sdk-console" data-ai-output>${r?"Copilot sẵn sàng. Chọn tab Phần A / B / C rồi bấm 'Nạp mẫu CGSE' hoặc tự viết prompt để kiểm chứng.":"[BLOCKED] Yêu cầu ẩn danh PII trước khi gửi bất kỳ prompt nào."}</div>
          </aside>
        </div>
      </div>
    `,c.querySelectorAll("[data-ai-tab]").forEach(t=>{t.addEventListener("click",()=>{h=t.getAttribute("data-ai-tab"),g()})}),c.querySelector("[data-ai-redact]")?.addEventListener("click",()=>{r=!0,i.some(t=>t.part==="Ẩn danh PII")||i.push({part:"Ẩn danh PII",pii:"Xóa Ho_Ten, CCCD, So_DT",bug:"Nguy cơ lộ PII nếu dán thô",fix:"Chỉ giữ Ma_NV, Doanh_So, KPI"}),p?u("Đã ẩn danh PII trước khi dùng AI."):d(0,"Đã ẩn danh 100% PII (Ho_Ten, CCCD, So_DT) và mở khóa AI Copilot."),_?.("✓ Bước 1: Đã ẩn danh PII sạch sẽ — Cổng AI Copilot đã mở khóa."),g()}),c.querySelector("[data-ai-fill]")?.addEventListener("click",()=>{const t=c.querySelector("[data-ai-prompt]");t&&(h==="excel"?t.value="Context: Bảng thưởng nhân sự đã ẩn danh PII (Ma_NV, Doanh_So, KPI). Goal: Gỡ lỗi công thức mốc biên >= và khóa $J$2:$K$4. Structure: Trả về công thức Excel kiểu Số. Edge-cases: Kiểm tra NV02=6, NV03=12, SUM=30 triệu.":h==="word"?t.value="Context: Ghi chú cuộc họp triển khai dự án. Goal: Rút trích Biên bản họp (MoM). Structure: Bảng Action Items 4 cột (Đầu việc, Owner, Hạn chót, Trạng thái). Edge-cases: Cấm bịa hạn chót, ghi rõ 'Chưa xác định' nếu chưa chốt.":t.value="Context: Số liệu Quý 1/2026 (1,250 phiếu, +18%, 89.6% vs 90.0%, 9.4h -> 6.2h). Goal: Dựng dàn ý 6 Slide Action Title. Structure: Quy tắc 1-6-6 ngắn gọn. Edge-cases: Giữ chính xác 100% số liệu, bỏ câu sáo rỗng.")}),c.querySelector("[data-ai-send]")?.addEventListener("click",()=>{const t=(c.querySelector("[data-ai-prompt]")?.value||"").trim(),n=c.querySelector("[data-ai-output]");if(t.length<25){n&&(n.textContent="[CGSE CẢNH BÁO] Prompt quá ngắn. Hãy nêu đủ Context, Goal, Structure, Edge-cases (hoặc bấm 'Nạp mẫu CGSE').");return}if(/079098|001199|Nguyễn Văn Bình|0912345678/i.test(t)){n&&(n.textContent="[PII BLOCKED] Phát hiện dữ liệu cá nhân thật trong Prompt! Hãy xóa ngay.");return}h==="excel"?(n&&(n.textContent=`✓ CGSE Hợp lệ (Phần A — Excel)
Gợi ý công thức: =IF(AND(E2>=200,F2>=1),12,IF(AND(E2>=150,F2>=0.9),6,0))
Kiểm chứng mốc biên: NV02 = 6 Tr, NV03 = 12 Tr, SUM(G2:G6) = 30 Triệu.`),i.some(o=>o.part==="Phần A: Excel")||i.push({part:"Phần A: Excel",pii:"Đạt",bug:"AI dùng > thay vì >= ở mốc biên",fix:"Sửa >= và xác nhận SUM=30 Tr"}),p?u("Đã kiểm chứng Prompt CGSE phần Excel."):d(1,"Đã kiểm định CGSE Phần A (Excel) xác nhận NV02=6, NV03=12, SUM=30 triệu.")):h==="word"?(n&&(n.textContent=`✓ CGSE Hợp lệ (Phần B — Word MoM)
Đã xuất bảng Action Items 4 cột; các đầu việc chưa chốt giữ nguyên 'Chưa xác định' (0 lỗi bịa đặt).`),i.some(o=>o.part==="Phần B: Word MoM")||i.push({part:"Phần B: Word MoM",pii:"Đạt",bug:"AI tự điền hạn chót giả",fix:"Thêm luật cấm bịa → Chưa xác định"}),p?u("Đã kiểm chứng Prompt CGSE phần Word MoM."):d(2,"Đã kiểm định CGSE Phần B (Word MoM 4 cột, không bịa hạn chót).")):(n&&(n.textContent=`✓ CGSE Hợp lệ (Phần C — 6 Slide 1-6-6)
Đối chiếu số liệu: 1,250 phiếu (+18%) • SLA 89.6% vs 90.0% • Thời gian 9.4h → 6.2h (Khớp 100%).`),i.some(o=>o.part==="Phần C: PowerPoint")||i.push({part:"Phần C: PowerPoint",pii:"Đạt",bug:"AI làm tròn 89.6% thành 90%",fix:"Khôi phục đúng 89.6% vs 90.0%"}),p?u("Đã kiểm chứng Prompt CGSE phần PowerPoint."):d(3,"Đã kiểm định CGSE Phần C (6 Slide 1-6-6 khớp 100% số liệu Q1/2026).")),i.length>=4&&!p&&d(4,"Đã hoàn thiện Nhật ký kiểm chứng Human-in-the-Loop 5 cột đủ cả 3 phần.")})}return m&&(m.hidden=!1,m.innerHTML=`
      <div class="thp-shell__helper-left">
        <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-ai-quick-redact>Ẩn danh PII (Bước 1)</button>
        <button type="button" class="thp-shell__btn thp-shell__btn--accent" data-ai-verify-hitl>Xác nhận Nhật ký HITL 5 cột</button>
      </div>
      <div class="thp-shell__helper-right">
        <span style="color:var(--c-text-muted,#475569);">Quy tắc bắt buộc: Ẩn danh PII trước → Soạn Prompt CGSE → Con người kiểm chứng (HITL).</span>
      </div>
    `,m.querySelector("[data-ai-quick-redact]")?.addEventListener("click",()=>{r=!0,i.some(a=>a.part==="Ẩn danh PII")||i.push({part:"Ẩn danh PII",pii:"Xóa Ho_Ten, CCCD, So_DT",bug:"Lộ PII nếu gửi thô",fix:"Chỉ giữ Ma_NV, Doanh_So, KPI"}),p?u("Đã ẩn danh PII."):d(0,"Đã ẩn danh 100% PII (Ho_Ten, CCCD, So_DT)."),g()}),m.querySelector("[data-ai-verify-hitl]")?.addEventListener("click",()=>{h="log",p?u("Đã xác nhận Nhật ký HITL."):d(4,"Đã xác nhận Nhật ký kiểm chứng Human-in-the-Loop 5 cột."),g()})),g(),_?.("Đã nạp TH-AI01_NhanSu_CoPII.csv — Thực hiện Bước 1 ẩn danh PII để mở khóa AI Copilot."),{async exportFile(){const a=new D,s=["Ma_NV,Doanh_So,KPI_PhanTram,Muc_Thuong"].concat(C.map(o=>`${o.Ma_NV},${o.Doanh_So},${o.KPI_PhanTram},${I(o.Doanh_So,o.KPI_PhanTram)}`)).join(`
`);a.file("TH-AI01_NhanSu_DaAnDanh.csv",s),a.file("TH-AI01_NhatKy_KiemChung_HITL.json",JSON.stringify(i,null,2));const e=await a.generateAsync({type:"blob"}),t=`CSE122_C1_${P}_TinHocPortal.zip`,n=document.createElement("a");return n.href=URL.createObjectURL(e),n.download=t,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),1500),p||d(4,`Đã xuất gói nộp ${t} kèm Nhật ký HITL.`),t},async resetSample(){r=!1,i.length=0,h="excel",g()},getGuideStepTarget(a,s){const e=T[a]||T[0];return{selector:s.querySelector(e.target)||c,title:e.title,description:e.description,side:"bottom",align:"start"}},onResize(){},destroy(){k=!0}}}export{q as createOfficeAiAdapter};
