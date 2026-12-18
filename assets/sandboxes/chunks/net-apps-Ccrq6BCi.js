import{E as w,a as L,l as q,j as B}from"./vendor-codemirror-CFyiTP33.js";import{c as A}from"./sdk-common-CldPoO9U.js";import{i as H}from"../shell.js";import"./vendor-superdoc-CSW0QaiX.js";import"./vendor-konva-lyUwS1rT.js";import"./vendor-driver-CEP8j6Ox.js";function g(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}async function I({hostEl:t,helperEl:M,practice:_,initialSteps:S=[],onStepVerified:C,onStateChange:x,onStatus:u}){H("thp-sdk-common-css",A);const v=String(_?.id||"TH-NET02").toUpperCase(),r=!!_?._microLessonId,m=S.slice();let k=!1,b=null;function o(e,i){k||m[e]||(m[e]=!0,C?.(e,i),x?.({practiceId:v,verified:m.slice()}))}function c(e){r&&(m[0]?m[1]||o(1,e):o(0,e))}if(v==="TH-NET02"){let d=function(n){const a=JSON.stringify(n,null,2);b?b.dispatch({changes:{from:0,to:b.state.doc.length,insert:a}}):l&&(b=new w({state:L.create({doc:a,extensions:[q(),B(),w.editable.of(!1)]}),parent:l}))},T=function(){s&&(s.innerHTML=i.map((n,a)=>`
          <tr class="${n.status>=400?"is-danger":n.status===200?"is-ok":""}" data-net2-row="${a}" style="cursor:pointer;">
            <td class="thp-sdk-mono" style="word-break:break-all;">${g(n.url)}</td>
            <td><strong>${n.status}</strong></td>
            <td>${g(n.type)}</td>
            <td>${g(n.size)}</td>
            <td>${g(n.time)}</td>
          </tr>`).join(""),s.querySelectorAll("[data-net2-row]").forEach(n=>{n.addEventListener("click",()=>{const a=i[Number(n.getAttribute("data-net2-row"))];a&&d(a.headers)})}))};const e={"https://example.com":{status:200,type:"document",size:"1.2 KB",time:"42 ms",headers:{requestUrl:"https://example.com/",method:"GET",status:"200 OK",remoteAddress:"93.184.216.34:443","content-type":"text/html; charset=UTF-8","user-agent":"Mozilla/5.0 Chrome/131.0 (CSE122-DevTools)"}},"http://wikipedia.org":{status:301,type:"redirect",size:"0.3 KB",time:"18 ms",headers:{requestUrl:"http://wikipedia.org/",method:"GET",status:"301 Moved Permanently",location:"https://www.wikipedia.org/",note:"HSTS nâng cấp tự động sang HTTPS :443"}},"https://vi.wikipedia.org/wiki/Trang_Khong_Ton_Tai_CSE122_Lab":{status:404,type:"document",size:"2.4 KB",time:"65 ms",headers:{requestUrl:"https://vi.wikipedia.org/wiki/Trang_Khong_Ton_Tai_CSE122_Lab",method:"GET",status:"404 Not Found","content-type":"text/html; charset=UTF-8"}},"https://vi.wikipedia.org/wiki/Internet":{status:200,type:"img",size:"418 KB (Internet_map_1024.jpg)",time:"184 ms",headers:{requestUrl:"https://vi.wikipedia.org/wiki/Internet",totalRequests:48,transferred:"1.42 MB",largestImg:"Internet_map_1024.jpg (418 KB)",waterfallTiming:{dns:"12 ms",tls:"28 ms",ttfb:"64 ms",download:"80 ms"}}}},i=[];let h=!0;t.innerHTML=`
      <div class="thp-sdk-root">
        <div class="thp-sdk-card" style="border-radius:0;border-left:0;border-right:0;border-top:0;">
          <div class="thp-sdk-row">
            <select class="thp-sdk-select" style="flex:1 1 280px;" data-net2-url>
              <option value="https://example.com">https://example.com (200 OK)</option>
              <option value="http://wikipedia.org">http://wikipedia.org (301/307 → HTTPS)</option>
              <option value="https://vi.wikipedia.org/wiki/Trang_Khong_Ton_Tai_CSE122_Lab">.../Trang_Khong_Ton_Tai_CSE122_Lab (404)</option>
              <option value="https://vi.wikipedia.org/wiki/Internet">https://vi.wikipedia.org/wiki/Internet (Waterfall + Img)</option>
            </select>
            <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-net2-go>Gửi Request</button>
            <button type="button" class="thp-shell__btn thp-shell__btn--accent" data-net2-tls>Xem chứng chỉ TLS 🔒</button>
          </div>
          <div class="thp-sdk-row" style="margin-top:6px;font-size:12px;">
            <label><input type="checkbox" checked data-net2-nocache> Disable cache</label>
            <label><input type="checkbox" checked data-net2-preserve> Preserve log</label>
          </div>
        </div>
        <div class="thp-sdk-split">
          <div class="thp-sdk-main">
            <table class="thp-sdk-table">
              <thead><tr><th>URL</th><th>Status</th><th>Type</th><th>Size</th><th>Time</th></tr></thead>
              <tbody data-net2-tbody><tr><td colspan="5" style="color:#64748b;">Chọn URL ở trên và bấm 'Gửi Request' để ghi nhận gói tin HTTP.</td></tr></tbody>
            </table>
          </div>
          <aside class="thp-sdk-side" style="flex:0 0 360px;">
            <h5 style="margin:0;color:#0b6e99;">Headers & Timing Inspector (CodeMirror 6)</h5>
            <div data-net2-cm style="border:1px solid #cbd5e1;border-radius:6px;overflow:hidden;min-height:240px;"></div>
          </aside>
        </div>
      </div>
    `;const l=t.querySelector("[data-net2-cm]"),s=t.querySelector("[data-net2-tbody]");return d({info:"Chọn URL và bấm 'Gửi Request' để xem HTTP Headers / TLS Certificate."}),t.querySelector("[data-net2-go]")?.addEventListener("click",()=>{const n=t.querySelector("[data-net2-url]")?.value,a=e[n];a&&(h||(i.length=0),i.push({url:n,...a}),T(),d(a.headers),n==="https://example.com"?r?c("Đã giám định gói HTTP 200 OK."):o(0,"Đã bắt gói 200 OK của https://example.com (:443, content-type, user-agent)."):n.includes("wikipedia.org")&&(a.status===301||a.status===404)?r?c(`Đã bắt mã HTTP ${a.status}.`):o(1,`Đã bắt mã trạng thái ${a.status} trên Wikipedia.`):n.includes("/wiki/Internet")&&(r?c("Đã phân tích biểu đồ Waterfall & Img."):o(2,"Đã phân tích tổng 48 requests, ảnh lớn nhất 418 KB và Waterfall Timing.")))}),t.querySelector("[data-net2-tls]")?.addEventListener("click",()=>{d({connection:"Secure (TLS 1.3)",subjectCN:"*.wikipedia.org",issuedBy:"DigiCert Global G2 TLS RSA SHA256 2020 CA1",validFrom:"2026-01-10",expiresOn:"2027-01-10",status:"Certificate is valid"}),r?c("Đã kiểm tra chứng chỉ TLS."):o(3,"Đã kiểm tra chứng chỉ số TLS (Issued By CA & Expires On).")}),t.querySelector("[data-net2-nocache]")?.addEventListener("change",n=>n.target.checked),t.querySelector("[data-net2-preserve]")?.addEventListener("change",n=>h=n.target.checked),{async resetSample(){i.length=0,T()},getGuideStepTarget(n){return{selector:t,title:`Bước ${n+1}/4`,description:"Chọn lần lượt các URL (200 OK, 301/404, Waterfall) và bấm Xem chứng chỉ TLS.",side:"top",align:"center"}},onResize(){},destroy(){k=!0;try{b?.destroy()}catch{}}}}if(v==="TH-NET03")return t.innerHTML=`
      <div class="thp-sdk-root">
        <div class="thp-sdk-main">
          <div class="thp-sdk-card">
            <h4>Bước 1 & 2: Trình kiểm định Toán tử Google Search & Trích dẫn APA</h4>
            <input type="text" class="thp-sdk-input thp-sdk-mono" data-net3-q value='"mạng máy tính" site:edu.vn filetype:pdf -quangcao' />
            <div class="thp-sdk-row" style="margin-top:8px;">
              <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-net3-check-q>Kiểm định toán tử Search</button>
              <button type="button" class="thp-shell__btn" data-net3-apa>Sao chép trích dẫn chuẩn APA (2022–2026)</button>
            </div>
            <div data-net3-q-out style="margin-top:8px;font-size:12px;"></div>
          </div>
          <div class="thp-sdk-card">
            <h4>Bước 3 & 4: Không gian Cloud Drive & Phân quyền an toàn</h4>
            <p style="margin:0 0 6px;font-size:12px;">Cấu trúc 3 thư mục: <code>01_TaiLieu_ThamKhao</code> | <code>02_BanThao_Nhom</code> | <code>03_BaoCao_XuatBan</code></p>
            <div class="thp-sdk-row">
              <button type="button" class="thp-shell__btn" data-net3-mkdir>Khởi tạo 3 thư mục & tải PDF</button>
              <select class="thp-sdk-select" style="max-width:250px;" data-net3-share>
                <option value="restricted">Restricted (Chỉ mình tôi)</option>
                <option value="viewer">Anyone with the link → Viewer (Khuyến nghị)</option>
                <option value="editor">Anyone with the link → Editor (Nguy cơ sửa xóa!)</option>
              </select>
              <button type="button" class="thp-shell__btn thp-shell__btn--accent" data-net3-apply-share>Áp quyền & Kiểm tra Version History</button>
            </div>
          </div>
        </div>
      </div>
    `,t.querySelector("[data-net3-check-q]")?.addEventListener("click",()=>{const e=t.querySelector("[data-net3-q]")?.value||"",i=/site:\S+/i.test(e),h=/filetype:pdf/i.test(e),l=!/(site|filetype):\s+/i.test(e),s=t.querySelector("[data-net3-q-out]");i&&h&&l?(s&&(s.innerHTML='<span class="thp-sdk-tag thp-sdk-tag--ok">✓ Cú pháp chuẩn (không thừa dấu cách sau dấu :)</span>'),r?c("Đã kiểm định cú pháp Google Search."):o(0,"Đã kiểm định đúng toán tử Google Search (site:, filetype:pdf, không thừa khoảng trắng).")):s&&(s.innerHTML='<span class="thp-sdk-tag thp-sdk-tag--err">Cần đủ site:, filetype:pdf và KHÔNG có dấu cách sau dấu :</span>')}),t.querySelector("[data-net3-apa]")?.addEventListener("click",()=>{const e=t.querySelector("[data-net3-q-out]");e&&(e.innerHTML="<strong>APA 7th:</strong> Nguyen, M. A., &amp; Tran, Q. H. (2024). <em>Digital literacy and cloud collaboration in higher education</em>. Journal of Educational Computing, 18(2), 45–62."),r?c("Đã sao chép trích dẫn APA."):o(1,"Đã trích xuất & sao chép trích dẫn học thuật chuẩn APA.")}),t.querySelector("[data-net3-mkdir]")?.addEventListener("click",()=>{r?c("Đã khởi tạo không gian Cloud Drive 3 nhánh."):o(2,"Đã khởi tạo cây thư mục Cloud Drive 3 nhánh + tài liệu PDF + Comment nhóm."),u?.("✓ Đã khởi tạo 01_TaiLieu_ThamKhao, 02_BanThao_Nhom, 03_BaoCao_XuatBan.")}),t.querySelector("[data-net3-apply-share]")?.addEventListener("click",()=>{t.querySelector("[data-net3-share]")?.value==="viewer"?(r?c("Đã cấu hình phân quyền Cloud Viewer an toàn."):o(3,"Đã chia sẻ 03_BaoCao_XuatBan chế độ Viewer an toàn & kiểm tra Version History."),u?.("✓ Phân quyền an toàn: Anyone with the link → Viewer (kiểm thử ẩn danh OK).")):u?.("Cảnh báo: Không chia sẻ Editor công khai! Hãy chọn Anyone with the link → Viewer.")}),{async resetSample(){},getGuideStepTarget(e){return{selector:t,title:`Bước ${e+1}/4`,description:"Kiểm định toán tử Search, trích dẫn APA, dựng cây Drive và phân quyền Viewer.",side:"top",align:"center"}},onResize(){},destroy(){k=!0}};let p="email";const f=[{id:1,col:"todo",title:"Chốt ngân sách sự kiện",owner:"An",due:"22/10"},{id:2,col:"todo",title:"Gửi thư mời 25 DN (BCC)",owner:"Bình",due:"23/10"},{id:3,col:"doing",title:"Dựng Form đăng ký (Validation)",owner:"Hà",due:"24/10"},{id:4,col:"doing",title:"Rà soát Agenda họp 30p",owner:"Nam",due:"24/10"},{id:5,col:"done",title:"Tạo Shared Drive chuẩn quyền",owner:"Khôi",due:"20/10"}];function y(){let e="";if(p==="email")e=`
        <div class="thp-sdk-card">
          <h4>Bước 1: Soạn Email chuẩn BLUF (To/CC vs BCC + Filter + OOO)</h4>
          <p style="margin:0 0 6px;font-size:12px;">Gửi thư mời hàng loạt cho 25 doanh nghiệp đối tác cần đặt danh sách vào trường nào?</p>
          <div class="thp-sdk-row">
            <select class="thp-sdk-select" style="max-width:260px;" data-n4-field>
              <option value="bcc">BCC (Ẩn danh sách, chống bão Reply All)</option>
              <option value="cc">CC (Hiển thị công khai 25 email)</option>
            </select>
            <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-n4-email-ok>Xác nhận BLUF + Filter + OOO</button>
          </div>
        </div>
      `;else if(p==="meeting")e=`
        <div class="thp-sdk-card">
          <h4>Bước 2: Meeting Agenda 30p + Biên bản MoM 4 cột (1 Owner duy nhất)</h4>
          <p style="margin:0 0 8px;font-size:12px;">Chia sẻ màn hình an toàn: chọn <b>1 cửa sổ duy nhất (Window)</b> thay vì Entire Screen, tắt thông báo Do Not Disturb.</p>
          <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-n4-meet-ok>Xuất MoM 4 cột & Bắt 3 lỗi AI tóm tắt</button>
        </div>
      `;else if(p==="kanban"){const i=(h,l)=>{const s=f.filter(d=>d.col===h);return`
          <div class="thp-sdk-card">
            <h5>${l} (${s.length}${h==="doing"?"/WIP≤2":""})</h5>
            ${s.map(d=>`
              <div style="border:1px solid #cbd5e1;border-radius:5px;padding:6px;margin-bottom:6px;background:#f8fafc;">
                <div style="font-weight:600;font-size:12px;">${g(d.title)}</div>
                <div style="font-size:11px;color:#475569;">Owner: ${g(d.owner)} • Hạn: ${g(d.due)}</div>
                ${h!=="done"?`<button type="button" class="thp-shell__btn" style="margin-top:4px;font-size:11px;" data-k-move="${d.id}">Chuyển cột →</button>`:""}
              </div>`).join("")}
          </div>
        `};e=`<div class="thp-sdk-grid-3">${i("todo","To Do")}${i("doing","Doing")}${i("done","Done")}</div>`}else e=`
        <div class="thp-sdk-card">
          <h4>Bước 4: Luồng Forms-to-Sheet (Response Validation → Raw_Responses → TongHop_Clean)</h4>
          <p style="margin:0 0 8px;font-size:12px;">Áp dụng Dropdown & Regex Validation chống dữ liệu bẩn, tách tab tổng hợp sạch khỏi Raw_Responses.</p>
          <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-n4-form-ok>Chạy thử 3 bản ghi Forms → Sheet</button>
        </div>
      `;t.innerHTML=`
      <div class="thp-sdk-root">
        <div class="thp-sdk-tabs">
          <button type="button" class="thp-sdk-tab ${p==="email"?"is-active":""}" data-n4-tab="email">1. Email BLUF</button>
          <button type="button" class="thp-sdk-tab ${p==="meeting"?"is-active":""}" data-n4-tab="meeting">2. Họp & MoM</button>
          <button type="button" class="thp-sdk-tab ${p==="kanban"?"is-active":""}" data-n4-tab="kanban">3. Kanban (WIP≤2)</button>
          <button type="button" class="thp-sdk-tab ${p==="forms"?"is-active":""}" data-n4-tab="forms">4. Forms-to-Sheet</button>
        </div>
        <div class="thp-sdk-main">${e}</div>
      </div>
    `,t.querySelectorAll("[data-n4-tab]").forEach(i=>{i.addEventListener("click",()=>{p=i.getAttribute("data-n4-tab"),y()})}),t.querySelector("[data-n4-email-ok]")?.addEventListener("click",()=>{t.querySelector("[data-n4-field]")?.value==="bcc"?(r?c("Đã kiểm chứng Email BLUF & BCC."):o(0,"Đã cấu hình Email chuẩn BLUF, dùng BCC cho 25 đối tác + Filter + OOO."),u?.("✓ Bước 1 đạt chuẩn BLUF & BCC.")):u?.("Chú ý: Dùng BCC để tránh lộ danh sách 25 đối tác và chống bão Reply All.")}),t.querySelector("[data-n4-meet-ok]")?.addEventListener("click",()=>{r?c("Đã hoàn tất Agenda & MoM."):o(1,"Đã lập Meeting Agenda 30p, Checklist chia sẻ 1 cửa sổ & MoM 4 cột."),u?.("✓ Bước 2 đạt chuẩn điều phối họp & MoM.")}),t.querySelectorAll("[data-k-move]").forEach(i=>{i.addEventListener("click",()=>{const h=Number(i.getAttribute("data-k-move")),l=f.find(s=>s.id===h);if(l){if(l.col==="todo"){if(f.filter(d=>d.col==="doing").length>=2){u?.("Vi phạm giới hạn WIP ≤ 2 tại cột Doing! Hãy hoàn thành 1 thẻ sang Done trước.");return}l.col="doing"}else l.col==="doing"&&(l.col="done");r?c("Đã cập nhật bảng Kanban WIP."):o(2,"Đã vận hành bảng Kanban 3 cột tuân thủ giới hạn WIP ≤ 2."),y()}})}),t.querySelector("[data-n4-form-ok]")?.addEventListener("click",()=>{r?c("Đã kiểm thử luồng Forms-to-Sheet."):o(3,"Đã kiểm thử luồng Forms-to-Sheet (Validation + Raw_Responses + TongHop_Clean)."),u?.("✓ Bước 4: Đã đổ 3 bản ghi hợp lệ từ Forms sang TongHop_Clean.")})}return y(),{async resetSample(){p="email",y()},getGuideStepTarget(e){return{selector:t,title:`Bước ${e+1}/4`,description:"Thực hành lần lượt 4 tab: Email BLUF, Họp & MoM, Kanban WIP≤2, Forms-to-Sheet.",side:"top",align:"center"}},onResize(){},destroy(){k=!0}}}export{I as createNetAppsAdapter};
