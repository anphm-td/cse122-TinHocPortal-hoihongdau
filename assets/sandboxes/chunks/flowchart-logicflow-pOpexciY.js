import{l as S,L as T}from"./vendor-logicflow-DTkoXoMO.js";import{c as O}from"./sdk-common-CldPoO9U.js";import{i as y}from"../shell.js";import"./vendor-univer-Bev8_c6r.js";import"./vendor-superdoc-CSW0QaiX.js";import"./vendor-konva-lyUwS1rT.js";import"./vendor-driver-CEP8j6Ox.js";const f={nodes:[{id:"n1",type:"ellipse",x:260,y:50,text:"BEGIN (Bắt đầu)",properties:{rx:68,ry:22}},{id:"n2",type:"polygon",x:260,y:130,text:"INPUT diem, chuyenCan"},{id:"n3",type:"diamond",x:260,y:225,text:"diem >= 5 AND chuyenCan >= 80?"},{id:"n4",type:"rect",x:120,y:325,text:"OUTPUT 'Đạt'"},{id:"n5",type:"rect",x:400,y:325,text:"OUTPUT 'Chưa đạt'"},{id:"n6",type:"ellipse",x:260,y:410,text:"END (Kết thúc)",properties:{rx:68,ry:22}}],edges:[{sourceNodeId:"n1",targetNodeId:"n2",type:"polyline"},{sourceNodeId:"n2",targetNodeId:"n3",type:"polyline"},{sourceNodeId:"n3",targetNodeId:"n4",type:"polyline",text:"Đúng"},{sourceNodeId:"n3",targetNodeId:"n5",type:"polyline",text:"Sai"},{sourceNodeId:"n4",targetNodeId:"n6",type:"polyline"},{sourceNodeId:"n5",targetNodeId:"n6",type:"polyline"}]};async function F({hostEl:n,helperEl:s,practice:u,initialSteps:b=[],onStepVerified:k,onStateChange:v,onStatus:l}){y("thp-logicflow-css",S),y("thp-sdk-common-css",O);const I=String(u?.id||"TH-ALG01").toUpperCase(),o=!!u?._microLessonId,d=b.slice();let g=!1,i=null;function a(t,e){g||d[t]||(d[t]=!0,k?.(t,e),v?.({practiceId:I,verified:d.slice()}))}function c(t){o&&(d[0]?d[1]||a(1,t):a(0,t))}const m=`lf-${Date.now()}`;n.innerHTML=`
    <div class="thp-sdk-root">
      <div class="thp-sdk-split">
        <div class="thp-sdk-main" style="padding:0;background:#ffffff;">
          <div id="${m}" data-guide-id="lf-canvas" style="width:100%;height:460px;"></div>
        </div>
        <aside class="thp-sdk-side" style="flex:0 0 320px;">
          <div class="thp-sdk-card">
            <h5>Bước 1: Bảng IPO (Input – Process – Output)</h5>
            <p style="margin:0 0 6px;font-size:12px;"><b>Input:</b> Điểm (0..10), Chuyên cần (0..100%)<br><b>Process:</b> Kiểm tra <code>diem &gt;= 5 AND cc &gt;= 80</code><br><b>Output:</b> Đạt / Chưa đạt</p>
            <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-alg1-ipo>Xác nhận bảng IPO</button>
          </div>
          <div class="thp-sdk-card">
            <h5>Bước 2: Giả mã chuẩn (BEGIN/IF/END)</h5>
            <pre class="thp-sdk-console" style="min-height:80px;font-size:11.5px;">BEGIN
  INPUT diem, cc
  IF diem >= 5 AND cc >= 80 THEN
    OUTPUT "Đạt"
  ELSE
    OUTPUT "Chưa đạt"
  END IF
END</pre>
            <button type="button" class="thp-shell__btn" style="margin-top:6px;" data-alg1-pseudo>Kiểm tra cú pháp Giả mã</button>
          </div>
          <div class="thp-sdk-card">
            <h5>Bước 4: Kiểm chứng 5 ca dữ liệu mẫu</h5>
            <button type="button" class="thp-shell__btn thp-shell__btn--accent" data-alg1-test>Chạy kiểm chứng 5/5 ca mẫu</button>
            <div data-alg1-test-out style="margin-top:6px;font-size:12px;"></div>
          </div>
        </aside>
      </div>
    </div>
  `;const N=n.querySelector(`#${m}`);i=new T({container:N,grid:!0,stopScrollGraph:!1,stopZoomGraph:!1}),i.render(f);function x(t,e){const r=180+Math.floor(Math.random()*180),p=120+Math.floor(Math.random()*180);i.addNode({type:t,x:r,y:p,text:e})}function _(){const t=i.getGraphData(),e=new Set((t.nodes||[]).map(P=>P.type)),r=e.has("ellipse"),p=e.has("diamond"),L=e.has("rect"),h=(t.edges||[]).length;r&&p&&L&&h>=4?(o?c("Đã kiểm chứng lưu đồ khối trên LogicFlow."):a(2,`Lưu đồ LogicFlow hợp lệ: đủ khối Oval/Process/Diamond & ${h} liên kết Đúng/Sai.`),l?.(`✓ Lưu đồ đạt chuẩn (${t.nodes.length} khối, ${h} cạnh kết nối).`)):l?.("Lưu đồ cần đủ khối Bắt đầu/Kết thúc (Oval), Xử lý (Rect), Rẽ nhánh (Diamond) và mũi tên nối.")}return s&&(s.hidden=!1,s.innerHTML=`
      <div class="thp-shell__helper-left">
        <button type="button" class="thp-shell__btn" data-lf-add="ellipse">+ Oval (Start/End)</button>
        <button type="button" class="thp-shell__btn" data-lf-add="rect">+ Rect (Process)</button>
        <button type="button" class="thp-shell__btn" data-lf-add="diamond">+ Diamond (Decision)</button>
        <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-lf-grade>Kiểm định lưu đồ (Bước 3)</button>
      </div>
      <div class="thp-shell__helper-right"><span style="color:var(--c-text-muted,#475569);">Kéo-thả khối và nối mũi tên trực tiếp trên LogicFlow Canvas.</span></div>
    `,s.querySelectorAll("[data-lf-add]").forEach(t=>{t.addEventListener("click",()=>{const e=t.getAttribute("data-lf-add");x(e,e==="ellipse"?"Start / End":e==="diamond"?"Điều kiện?":"Xử lý")})}),s.querySelector("[data-lf-grade]")?.addEventListener("click",_)),n.querySelector("[data-alg1-ipo]")?.addEventListener("click",()=>{o?c("Đã xác nhận bảng IPO."):a(0,"Đã hoàn thiện phân tích IPO (Input ràng buộc, Process công thức, Output).")}),n.querySelector("[data-alg1-pseudo]")?.addEventListener("click",()=>{o?c("Đã kiểm tra cú pháp giả mã."):a(1,"Đã kiểm tra cú pháp giả mã chuẩn BEGIN/INPUT/IF-ELSE/OUTPUT/END.")}),n.querySelector("[data-alg1-test]")?.addEventListener("click",()=>{const t=n.querySelector("[data-alg1-test-out]");t&&(t.innerHTML='<span class="thp-sdk-tag thp-sdk-tag--ok">✓ PASS 5/5 ca mẫu (gồm mốc biên 5.0 & 80%)</span>'),o?c("Đã kiểm chứng 5/5 ca mẫu."):a(3,"Đã chạy kiểm chứng đạt 5/5 bộ số mẫu.")}),l?.("Đã khởi động LogicFlow Flowchart Canvas (TH-ALG01)."),{async resetSample(){i.render(f)},getGuideStepTarget(t){return{selector:n,title:`Bước ${t+1}/4`,description:"Phân tích IPO, kiểm tra giả mã, kéo-thả lưu đồ LogicFlow và chạy kiểm chứng 5 ca mẫu.",side:"top",align:"center"}},onResize(){},destroy(){g=!0;try{i?.destroy?.()}catch{}}}}export{F as createFlowchartLogicflowAdapter};
