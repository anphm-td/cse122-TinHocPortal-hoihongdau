import{E as x,a as b,l as T,p as C}from"./vendor-codemirror-CFyiTP33.js";import"./vendor-skulpt-Cowu0-Kf.js";import{c as _}from"./sdk-common-CldPoO9U.js";import{i as A}from"../shell.js";import"./vendor-univer-Bev8_c6r.js";import"./vendor-superdoc-CSW0QaiX.js";import"./vendor-konva-lyUwS1rT.js";import"./vendor-driver-CEP8j6Ox.js";function P(e){return new Promise((f,h)=>{const c=window.Sk;if(!c){h(new Error("Skulpt runtime chưa sẵn sàng."));return}let u="";c.configure({output:r=>{u+=r},read:r=>{if(c.builtinFiles===void 0||c.builtinFiles.files[r]===void 0)throw new Error("File not found: '"+r+"'");return c.builtinFiles.files[r]}}),c.misceval.asyncToPromise(()=>c.importMainWithBody("<stdin>",!1,e,!0)).then(()=>f(u.trim())).catch(r=>h(r))})}const w=`# TH-ALG02 — Thống kê 10 máy chủ (lọc giá trị lỗi < 0, chống chia cho 0)
metrics = [45.0, 62.5, -99.0, 78.0, 91.2, 84.5, -1.0, 91.2, 71.0, 88.0]

valid = 0
max_val = -1.0
max_idx = -1
cam = 0
do = 0

for i in range(len(metrics)):
    x = metrics[i]
    if x >= 0:
        valid += 1
        if x > max_val:
            max_val = x
            max_idx = i
        if x >= 85:
            do += 1
        elif x >= 75:
            cam += 1

print("Hop le:", valid, "/", len(metrics))
print("Cuc dai:", max_val, "tai chi so", max_idx)
print("May Cam:", cam, "| May Do:", do)
`,L=`# TH-ALG03 — Sửa lỗi Binary Search (while left < right -> while left <= right)
def tim_ma_sach(arr, x):
    left = 0
    right = len(arr) - 1
    while left < right:  # <-- Sửa '<' thành '<=' để pass 6/6 Test Cases!
        mid = (left + right) // 2
        if arr[mid] == x:
            return mid
        elif arr[mid] < x:
            left = mid + 1
        else:
            right = mid - 1
    return -1

A = [10100, 10200, 10500, 10800, 11200, 11900]
tests = [
    ("TC01 Normal", A, 10200, 1),
    ("TC02 Boundary Left", A, 10100, 0),
    ("TC03 Boundary Right", A, 11900, 5),
    ("TC04 Edge Single", [5000], 5000, 0),
    ("TC05 Not Found", A, 8500, -1),
    ("TC06 Empty", [], 10200, -1),
]
passed = 0
for name, arr, target, expected in tests:
    got = tim_ma_sach(arr, target)
    ok = (got == expected)
    if ok:
        passed += 1
    print(name, "->", "PASS" if ok else "FAIL (got " + str(got) + ", exp " + str(expected) + ")")
print("TONG KET:", passed, "/ 6 PASS")
`;async function H({hostEl:e,helperEl:f,practice:h,initialSteps:c=[],onStepVerified:u,onStateChange:r,onStatus:d}){A("thp-sdk-common-css",_);const g=String(h?.id||"TH-ALG02").toUpperCase(),y=g==="TH-ALG03",o=!!h?._microLessonId,p=c.slice();let m=!1,a=null;function i(t,n){m||p[t]||(p[t]=!0,u?.(t,n),r?.({practiceId:g,verified:p.slice()}))}function l(t){o&&(p[0]?p[1]||i(1,t):i(0,t))}const S=y?L:w;e.innerHTML=`
    <div class="thp-sdk-root">
      <div class="thp-sdk-split">
        <div class="thp-sdk-main">
          <div class="thp-sdk-card" style="padding:0;overflow:hidden;">
            <div style="padding:8px 12px;background:#f1f5f9;border-bottom:1px solid #cbd5e1;display:flex;justify-content:space-between;align-items:center;">
              <strong>CodeMirror 6 • Python 3 (Skulpt Client-Side Runner)</strong>
              <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-py-run>▶ Chạy Python (Skulpt)</button>
            </div>
            <div data-py-editor style="min-height:260px;max-height:340px;overflow:auto;"></div>
          </div>
          <div class="thp-sdk-console" data-py-out>Bấm "▶ Chạy Python (Skulpt)" để thực thi trực tiếp trên trình duyệt (0 backend).</div>
        </div>

        <aside class="thp-sdk-side" style="flex:0 0 320px;">
          ${y?`
            <div class="thp-sdk-card">
              <h5>Bước 1 & 2: Selection Sort & Binary Search Trace</h5>
              <p style="margin:0 0 6px;font-size:12px;">Selection Sort (i=0..5) chọn min mỗi lượt và hoán đổi; Binary Search tìm <code>10200</code> trong 2 bước, dừng <code>8500</code> khi <code>left &gt; right</code>.</p>
              <button type="button" class="thp-shell__btn" data-alg3-trace>Xác nhận bảng vết Sort & Search</button>
            </div>
            <div class="thp-sdk-card">
              <h5>Bước 3 & 4: Sửa lỗi Off-by-One</h5>
              <p style="margin:0 0 6px;font-size:12px;">Chạy bản lỗi để thấy TC02/TC03/TC04 FAIL, sau đó sửa <code>while left &lt; right:</code> thành <code>while left &lt;= right:</code> và chạy lại để đạt <b>6/6 PASS</b>.</p>
              <button type="button" class="thp-shell__btn thp-shell__btn--accent" data-alg3-autofix>Áp bản sửa while left &lt;= right</button>
            </div>
          `:`
            <div class="thp-sdk-card">
              <h5>Bước 1: Trace Table (METRIC-FILTER v1.0)</h5>
              <p style="margin:0 0 6px;font-size:12px;">7 vòng lặp + dòng kiểm tra dừng <code>i = 7</code>, bỏ qua giá trị lỗi âm <code>-99</code>.</p>
              <button type="button" class="thp-shell__btn" data-alg2-trace>Xác nhận Trace Table</button>
            </div>
            <div class="thp-sdk-card">
              <h5>Bước 2: Phân tích lỗi lặp vô hạn</h5>
              <p style="margin:0 0 6px;font-size:12px;">Nếu đặt <code>i = i + 1</code> bên trong <code>IF x &gt;= 0</code>, điều gì xảy ra tại <code>i = 2 (x = -99)</code>?</p>
              <select class="thp-sdk-select" data-alg2-inf>
                <option value="">-- Chọn giải thích đúng --</option>
                <option value="loop">i mãi bằng 2 nên vòng lặp chạy vô hạn (Infinite Loop)</option>
                <option value="skip">Chương trình tự nhảy sang i = 3</option>
              </select>
              <button type="button" class="thp-shell__btn thp-shell__btn--accent" style="margin-top:6px;" data-alg2-inf-ok>Xác nhận phân tích lỗi</button>
            </div>
          `}
        </aside>
      </div>
    </div>
  `;const k=e.querySelector("[data-py-editor]"),s=e.querySelector("[data-py-out]");a=new x({state:b.create({doc:S,extensions:[T(),C()]}),parent:k});async function v(){const t=a.state.doc.toString();s&&(s.textContent="Đang thực thi Python bằng Skulpt...");try{const n=await P(t);s&&(s.textContent=n||"(Chương trình chạy xong, không có stdout)"),y?(n.includes("FAIL")&&(o?l("Đã chạy bộ 6 Test Cases trên Skulpt."):i(2,"Đã chạy 6 Test Cases lên hàm lỗi và phát hiện các ca FAIL (TC03/TC04).")),n.includes("6 / 6 PASS")&&(o?l("Đã sửa lỗi Binary Search đạt 6/6 PASS."):(i(2,"Đã kiểm thử đủ 6 Test Cases (Normal, Boundary, Edge)."),i(3,"Đã sửa while left <= right và kiểm thử hồi quy PASS 6/6 trên Skulpt!")),d?.("✓ Xuất sắc! Kiểm thử hồi quy Binary Search đạt 6/6 PASS trên Skulpt Python."))):n.includes("8 / 10")&&n.includes("91.2")&&n.includes("4")&&(o?l("Đã chạy Skulpt Python khớp 100% kết quả chuẩn."):(i(2,"Đã cài đặt thuật toán Phần B dùng dấu > chặt giữ chỉ số cực đại đầu tiên."),i(3,"Đã chạy Skulpt Python khớp 8/10 hợp lệ, cực đại 91.2 tại chỉ số 4, 2 Cam, 2 Đỏ.")),d?.("✓ Kết quả Python khớp 100%: 8/10 hợp lệ, cực đại 91.2 tại chỉ số 4."))}catch(n){s&&(s.textContent=`Lỗi Python: ${n?.toString?.()||n}`)}}return e.querySelector("[data-py-run]")?.addEventListener("click",v),e.querySelector("[data-alg2-trace]")?.addEventListener("click",()=>{o?l("Đã xác nhận Trace Table."):i(0,"Đã lập đầy đủ Trace Table 7 vòng lặp + dòng dừng i = 7.")}),e.querySelector("[data-alg2-inf-ok]")?.addEventListener("click",()=>{e.querySelector("[data-alg2-inf]")?.value==="loop"?(o?l("Đã phân tích lỗi lặp vô hạn."):i(1,"Đã giải thích chính xác lỗi lặp vô hạn tại i = 2 khi x = -99."),d?.("✓ Chính xác! Vì i không tăng khi x < 0 nên chương trình lặp vô hạn tại i = 2.")):d?.("Chưa đúng — hãy xem biến i có tăng khi x = -99 không.")}),e.querySelector("[data-alg3-trace]")?.addEventListener("click",()=>{o?l("Đã lập vết Selection Sort & Binary Search."):(i(0,"Đã mô phỏng bảng Selection Sort qua các lượt i = 0..5."),i(1,"Đã lập vết Binary Search cho x1 = 10200 (2 bước) và x2 = 8500 (left > right)."))}),e.querySelector("[data-alg3-autofix]")?.addEventListener("click",()=>{const t=a.state.doc.toString().replace("while left < right:","while left <= right:");a.dispatch({changes:{from:0,to:a.state.doc.length,insert:t}}),v()}),d?.(`Đã khởi động CodeMirror 6 + Skulpt Python Runner (${g}).`),{async resetSample(){a.dispatch({changes:{from:0,to:a.state.doc.length,insert:S}})},getGuideStepTarget(t){return{selector:e,title:`Bước ${t+1}/4`,description:"Chạy mã Python trực tiếp bằng Skulpt và hoàn tất các bước kiểm chứng thuật toán.",side:"top",align:"center"}},onResize(){},destroy(){m=!0;try{a?.destroy()}catch{}}}}export{H as createAlgoPythonAdapter};
