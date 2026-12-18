import{J as z}from"./vendor-jszip-qcYy7VEH.js";import{c as G}from"./sdk-common-CldPoO9U.js";import{i as O}from"../shell.js";import{c as F}from"./shared-vfs-CMXAF7xB.js";import"./vendor-univer-Bev8_c6r.js";import"./vendor-superdoc-CSW0QaiX.js";import"./vendor-konva-lyUwS1rT.js";import"./vendor-driver-CEP8j6Ox.js";function S(s){return String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}async function j({hostEl:s,helperEl:c,practice:B,initialSteps:M=[],onStepVerified:L,onStateChange:P,onStatus:T}){O("thp-sdk-common-css",G);const C=String(B?.id||"TH-OS01").toUpperCase(),h=!!B?._microLessonId,k=M.slice();let _=!1,w=null;function l(a,o){_||k[a]||(k[a]=!0,L?.(a,o),P?.({practiceId:C,verified:k.slice()}))}function g(a){h&&(k[0]?k[1]||l(1,a):l(0,a))}if(C==="TH-OS01"){let v=function(){const r=s.querySelector("[data-cpu-canvas]");if(!r)return;const n=r.getContext("2d"),t=r.width,p=r.height;n.clearRect(0,0,t,p),n.fillStyle="#f8fafc",n.fillRect(0,0,t,p),n.strokeStyle="#e2e8f0",n.lineWidth=1;for(let m=25;m<p;m+=25)n.beginPath(),n.moveTo(0,m),n.lineTo(t,m),n.stroke();n.strokeStyle="#0b6e99",n.lineWidth=2,n.beginPath(),i.forEach((m,x)=>{const $=x/(i.length-1)*t,H=p-m/100*p;x===0?n.moveTo($,H):n.lineTo($,H)}),n.stroke()},u=function(){const r=e?d.slice().sort((t,p)=>p.mem-t.mem):d;let n="";a==="perf"?n=`
          <div class="thp-sdk-grid-2">
            <div class="thp-sdk-card">
              <h4>Task Manager → Performance (Live CPU)</h4>
              <canvas data-cpu-canvas width="360" height="120" style="width:100%;height:120px;border:1px solid #cbd5e1;border-radius:4px;"></canvas>
              <p style="margin:6px 0 0;font-size:12px;">CPU: <strong>Intel Core i5-13420H (8 Cores / 12 Threads)</strong> • L1 704 KB / L2 7 MB / L3 12 MB</p>
              <p style="margin:4px 0 0;font-size:12px;">RAM: <strong>16 GB DDR5 @ 4800 MT/s</strong> • Disk: <strong>512 GB NVMe SSD</strong> • BIOS: <strong>UEFI</strong></p>
              <button type="button" class="thp-shell__btn thp-shell__btn--primary" style="margin-top:8px;" data-os01-hw>Ghi nhận cấu hình phần cứng (Bước 1)</button>
            </div>
            <div class="thp-sdk-card">
              <h4>Quy đổi GB vs GiB & Programmer Calculator (Bước 2)</h4>
              <p style="margin:0 0 6px;font-size:12px;">Ổ đĩa 512,110,190,592 Bytes:</p>
              <p style="margin:0 0 8px;font-size:12px;" class="thp-sdk-mono">Thập phân (10^9): <strong>512.11 GB</strong> | Nhị phân (2^30): <strong>476.94 GiB</strong></p>
              <label style="font-size:12px;font-weight:600;">Nhập số thập phân để đổi BIN & HEX (thử 450):</label>
              <div class="thp-sdk-row" style="margin-top:4px;">
                <input type="number" class="thp-sdk-input" style="max-width:130px;" value="450" data-os01-dec />
                <button type="button" class="thp-shell__btn thp-shell__btn--accent" data-os01-calc>Tính BIN / HEX</button>
              </div>
              <div data-os01-calc-out style="margin-top:8px;font-size:12px;" class="thp-sdk-mono"></div>
            </div>
          </div>
        `:n=`
          <div class="thp-sdk-card">
            <div class="thp-sdk-row" style="justify-content:space-between;margin-bottom:8px;">
              <h4 style="margin:0;">Task Manager → Processes / Details (Quan sát an toàn)</h4>
              <div class="thp-sdk-row">
                <button type="button" class="thp-shell__btn" data-os01-pid>${o?"✓ Đang hiện cột PID":"Bật cột PID"}</button>
                <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-os01-sort>Sắp xếp theo Memory ↓</button>
              </div>
            </div>
            <table class="thp-sdk-table">
              <thead><tr>${o?"<th>PID</th>":""}<th>Tên tiến trình</th><th>CPU</th><th>Memory (MB)</th><th>Vai trò</th></tr></thead>
              <tbody>
                ${r.map(t=>`<tr>${o?`<td class="thp-sdk-mono">${t.pid}</td>`:""}<td><strong>${S(t.name)}</strong></td><td>${t.cpu}%</td><td>${t.mem} MB</td><td>${S(t.role)}</td></tr>`).join("")}
              </tbody>
            </table>
          </div>
        `,s.innerHTML=`
        <div class="thp-sdk-root">
          <div class="thp-sdk-tabs">
            <button type="button" class="thp-sdk-tab ${a==="perf"?"is-active":""}" data-os01-tab="perf">Performance & GB/GiB</button>
            <button type="button" class="thp-sdk-tab ${a==="proc"?"is-active":""}" data-os01-tab="proc">Processes (PID & Memory)</button>
          </div>
          <div class="thp-sdk-main">${n}</div>
        </div>
      `,s.querySelectorAll("[data-os01-tab]").forEach(t=>{t.addEventListener("click",()=>{a=t.getAttribute("data-os01-tab"),u()})}),s.querySelector("[data-os01-hw]")?.addEventListener("click",()=>{h?g("Đã khảo sát cấu hình phần cứng."):l(0,"Đã ghi nhận cấu hình OS/UEFI, CPU 8C/12T, L1/L2/L3 Cache, RAM DDR5 và NVMe SSD."),T?.("✓ Bước 1: Đã hoàn tất khảo sát phần cứng hệ thống.")}),s.querySelector("[data-os01-calc]")?.addEventListener("click",()=>{const t=Math.max(0,parseInt(s.querySelector("[data-os01-dec]")?.value||"450",10)||0),p=t.toString(2).padStart(12,"0").replace(/(.{4})/g,"$1 ").trim(),m=t.toString(16).toUpperCase(),x=s.querySelector("[data-os01-calc-out]");x&&(x.innerHTML=`DEC <b>${t}</b> = BIN <b>${p}</b> = HEX <b>0x${m}</b>`),h?g("Đã quy đổi GB/GiB và hệ nhị phân/thập lục phân."):l(1,`Đã đối chiếu 512.11 GB vs 476.94 GiB và đổi ${t} → BIN ${p}, HEX ${m}.`)}),s.querySelector("[data-os01-pid]")?.addEventListener("click",()=>{o=!o,u()}),s.querySelector("[data-os01-sort]")?.addEventListener("click",()=>{o=!0,e=!0,u(),h?g("Đã giám sát tiến trình theo PID & Memory."):l(2,"Đã bật cột PID, sắp xếp theo Memory và ghi nhận Top 3 tiến trình an toàn.")}),v()},a="perf",o=!1,e=!1;const i=Array.from({length:24},()=>22+Math.floor(Math.random()*18)),d=[{pid:4120,name:"chrome.exe",cpu:8.4,mem:1420,role:"Trình duyệt học tập"},{pid:1844,name:"Code.exe",cpu:4.1,mem:890,role:"Trình soạn thảo mã nguồn"},{pid:612,name:"MsMpEng.exe",cpu:1.9,mem:410,role:"Windows Defender (Hệ thống — không End Task)"},{pid:4,name:"System",cpu:.6,mem:120,role:"Nhân hệ điều hành (Critical)"},{pid:2910,name:"explorer.exe",cpu:.9,mem:165,role:"Giao diện Desktop & File Explorer"}];return w=setInterval(()=>{i.shift(),i.push(18+Math.floor(Math.random()*24)),v()},1e3),c&&(c.hidden=!1,c.innerHTML=`
        <div class="thp-shell__helper-left">
          <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-os01-zip>Đóng gói báo cáo CSE122_TH-OS01.zip</button>
        </div>
        <div class="thp-shell__helper-right"><span style="color:var(--c-text-muted,#475569);">Windows 11 Task Manager & Programmer Calculator.</span></div>
      `,c.querySelector("[data-os01-zip]")?.addEventListener("click",async()=>{const r=new z;r.file("phieu-khao-sat-he-thong.md",`# Khảo sát phần cứng TH-OS01
- CPU: Core i5-13420H (8C/12T)
- 512.11 GB = 476.94 GiB
- 450 = 0001 1100 0010 (BIN) = 1C2 (HEX)
`);const n=await r.generateAsync({type:"blob"}),t=document.createElement("a");t.href=URL.createObjectURL(n),t.download="CSE122_TH-OS01_TinHocPortal.zip",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),1500),h?g("Đã đóng gói báo cáo .zip."):l(3,"Đã xuất gói báo cáo CSE122_TH-OS01_TinHocPortal.zip.")})),u(),{async exportFile(){return c?.querySelector("[data-os01-zip]")?.click(),"CSE122_TH-OS01_TinHocPortal.zip"},async resetSample(){a="perf",o=!1,e=!1,u()},getGuideStepTarget(r){return{selector:s,title:`Bước ${r+1}/4`,description:"Thao tác trên Task Manager mô phỏng (Performance, GB/GiB, Processes PID, xuất .zip).",side:"top",align:"center"}},onResize(){},destroy(){_=!0,clearInterval(w)}}}const b=F();let f=!1;function y(){const o=b.listAllFiles().map(e=>{const i=f?e.path:e.path.replace(/\.[^./]+$/,""),d=!!e.node.malicious,v=!!e.node.needsRename;return`
          <tr class="${d&&f?"is-danger":""}">
            <td class="thp-sdk-mono">${S(i)}</td>
            <td>${d?f?'<span class="thp-sdk-tag thp-sdk-tag--err">Đuôi kép .pdf.bat!</span>':'<span class="thp-sdk-tag">Ẩn phần mở rộng</span>':v?'<span class="thp-sdk-tag thp-sdk-tag--warn">Chưa chuẩn kebab-case</span>':'<span class="thp-sdk-tag thp-sdk-tag--ok">Hợp lệ</span>'}</td>
            <td>
              ${d&&f?`<button type="button" class="thp-shell__btn" data-os02-del="/${S(e.path)}">Xóa tệp giả mạo</button>`:v?`<button type="button" class="thp-shell__btn" data-os02-ren="/${S(e.path)}">Chuẩn hóa kebab-case</button>`:"—"}
            </td>
          </tr>
        `}).join("");s.innerHTML=`
      <div class="thp-sdk-root">
        <div class="thp-sdk-main">
          <div class="thp-sdk-card">
            <div class="thp-sdk-row" style="justify-content:space-between;margin-bottom:8px;">
              <h4 style="margin:0;">File Explorer — Cây thư mục HocTap_CSE122</h4>
              <label style="display:flex;align-items:center;gap:6px;font-weight:600;cursor:pointer;">
                <input type="checkbox" data-os02-ext ${f?"checked":""}> View → Show → File name extensions
              </label>
            </div>
            <table class="thp-sdk-table">
              <thead><tr><th>Đường dẫn tệp</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
              <tbody>${o}</tbody>
            </table>
          </div>
          <div class="thp-sdk-card">
            <h4>Đường dẫn tương đối & Hệ thống tệp (Bước 3)</h4>
            <p style="margin:0 0 6px;font-size:12px;">Ổ SSD gắn ngoài dùng chung Windows & macOS cho tệp &gt; 4 GB nên định dạng chuẩn nào?</p>
            <div class="thp-sdk-row">
              <select class="thp-sdk-select" style="max-width:220px;" data-os02-fs>
                <option value="">-- Chọn hệ thống tệp --</option>
                <option value="exfat">exFAT (Hỗ trợ Windows + macOS, tệp > 4 GB)</option>
                <option value="fat32">FAT32 (Giới hạn tối đa 4 GB)</option>
                <option value="ntfs">NTFS (macOS chỉ đọc mặc định)</option>
              </select>
              <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-os02-path-ok>Tạo danh-muc-duong-dan.md</button>
            </div>
          </div>
        </div>
      </div>
    `,s.querySelector("[data-os02-ext]")?.addEventListener("change",e=>{f=!!e.target.checked,y()}),s.querySelectorAll("[data-os02-del]").forEach(e=>{e.addEventListener("click",()=>{b.removeNode(e.getAttribute("data-os02-del")),h?g("Đã phát hiện và xóa tệp giả mạo đuôi kép."):l(0,"Đã bật File name extensions và phát hiện/xóa tệp giả mạo de-cuong-on-tap.pdf.bat."),y()})}),s.querySelectorAll("[data-os02-ren]").forEach(e=>{e.addEventListener("click",()=>{const i=e.getAttribute("data-os02-ren"),d=b.getNode(i);if(d?.needsRename){const u=i.split("/").slice(0,-1).join("/");b.writeFile(`${u}/${d.needsRename}`,d.content),b.removeNode(i)}b.listAllFiles().some(u=>u.node.needsRename)||(h?g("Đã chuẩn hóa tên tệp kebab-case."):l(1,"Đã chuẩn hóa cây thư mục 4 nhánh & đổi tên tệp chuẩn kebab-case + ISO-8601.")),y()})}),s.querySelector("[data-os02-path-ok]")?.addEventListener("click",()=>{s.querySelector("[data-os02-fs]")?.value==="exfat"?(b.writeFile("/04-nop-bai/danh-muc-duong-dan.md",`Absolute: C:\\HocTap_CSE122\\02-thuc-hanh
Relative: ../01-bai-giang
Filesystem: exFAT
`),h?g("Đã tạo danh-muc-duong-dan.md."):l(2,"Đã tạo danh-muc-duong-dan.md xác định đúng chuẩn exFAT & đường dẫn tương đối."),T?.("✓ Chính xác! exFAT hỗ trợ đọc/ghi hai chiều Windows & macOS không giới hạn 4 GB."),y()):T?.("Hãy chọn hệ thống tệp hỗ trợ đọc/ghi cả Windows & macOS cho tệp > 4 GB (exFAT).")})}return c&&(c.hidden=!1,c.innerHTML=`
      <div class="thp-shell__helper-left">
        <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-os02-zip>Nén & Kiểm thử .zip (JSZip)</button>
      </div>
      <div class="thp-shell__helper-right"><span style="color:var(--c-text-muted,#475569);">Bật File name extensions → Xóa .pdf.bat → Chuẩn hóa kebab-case → Xuất .zip thật.</span></div>
    `,c.querySelector("[data-os02-zip]")?.addEventListener("click",async()=>{const{blob:a,zipName:o,fileCount:e}=await b.exportZipBlob("CSE122_TH-OS02_TinHocPortal.zip"),i=document.createElement("a");i.href=URL.createObjectURL(a),i.download=o,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),1500),h?g(`Đã xuất gói ${o}.`):l(3,`Đã đóng gói ${e} tệp thành ${o} và kiểm thử giải nén không lỗi.`)})),y(),{async exportFile(){return c?.querySelector("[data-os02-zip]")?.click(),"CSE122_TH-OS02_TinHocPortal.zip"},async resetSample(){f=!1,y()},getGuideStepTarget(a){return{selector:s,title:`Bước ${a+1}/4`,description:"Thao tác trên File Explorer (bật phần mở rộng, xóa .pdf.bat, kebab-case, xuất .zip).",side:"top",align:"center"}},onResize(){},destroy(){_=!0}}}export{j as createOsAppsAdapter};
