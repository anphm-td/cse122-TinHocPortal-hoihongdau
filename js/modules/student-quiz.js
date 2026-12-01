// 20 câu hỏi tổng kết Chương 1: Hệ điều hành & Tin học cơ bản (Tầng 1: Mặt Trời 0m - 200m)
const CHAPTER_1_QUESTIONS = [
  {
    q: "Thành phần nào được xem là 'bộ não' thực hiện tính toán và xử lý lệnh của máy tính?",
    opts: ["RAM", "CPU (Bộ xử lý trung tâm)", "Ổ cứng SSD", "Màn hình"],
    ans: 1,
    exp: "CPU (Central Processing Unit) chịu trách nhiệm xử lý lệnh và điều khiển mọi hoạt động tính toán của máy tính."
  },
  {
    q: "Bộ nhớ nào sẽ bị mất toàn bộ dữ liệu đang lưu khi tắt nguồn máy tính?",
    opts: ["Ổ cứng HDD", "USB Flash", "RAM", "Ổ cứng SSD"],
    ans: 2,
    exp: "RAM là bộ nhớ truy cập ngẫu nhiên khả biến (volatile), dữ liệu sẽ bị xóa khi mất điện."
  },
  {
    q: "1 Megabyte (MB) xấp xỉ bằng bao nhiêu Kilobyte (KB) theo hệ nhị phân?",
    opts: ["100 KB", "512 KB", "1024 KB", "2048 KB"],
    ans: 2,
    exp: "Theo chuẩn nhị phân trong tin học, 1 MB = 1024 KB (2^10 KB)."
  },
  {
    q: "Thiết bị nào sau đây thuộc nhóm thiết bị NHẬP (Input Device)?",
    opts: ["Máy in", "Loa ngoài", "Bàn phím", "Máy chiếu"],
    ans: 2,
    exp: "Bàn phím dùng để đưa dữ liệu ký tự và lệnh vào máy tính; máy in, loa, máy chiếu là thiết bị xuất (Output)."
  },
  {
    q: "Hệ điều hành (Operating System) có vai trò chính là gì?",
    opts: ["Chỉ dùng để soạn thảo văn bản", "Quản lý tài nguyên phần cứng và làm cầu nối giữa người dùng với máy tính", "Tăng tốc độ đường truyền Internet", "Thay thế hoàn toàn CPU"],
    ans: 1,
    exp: "Hệ điều hành (Windows, macOS, Linux...) điều phối phần cứng và cung cấp môi trường để chạy các phần mềm ứng dụng."
  },
  {
    q: "Tổ hợp phím nào trên Windows dùng để mở nhanh File Explorer (Trình quản lý tệp)?",
    opts: ["Windows + E", "Windows + L", "Ctrl + E", "Alt + E"],
    ans: 0,
    exp: "Windows + E mở nhanh File Explorer; Windows + L dùng để khóa màn hình máy tính."
  },
  {
    q: "Phím tắt nào dùng để đóng nhanh cửa sổ ứng dụng đang hoạt động trên Windows?",
    opts: ["Ctrl + C", "Alt + F4", "Shift + Delete", "Ctrl + S"],
    ans: 1,
    exp: "Alt + F4 đóng nhanh cửa sổ hiện hành; nếu đang ở màn hình Desktop sẽ mở hộp thoại tắt máy."
  },
  {
    q: "Khi nhấn Shift + Delete trên một tệp tin trong Windows, điều gì sẽ xảy ra?",
    opts: ["Di chuyển tệp vào Thùng rác (Recycle Bin)", "Xóa vĩnh viễn tệp mà không đưa vào Thùng rác", "Đổi tên tệp tin", "Sao chép tệp tin"],
    ans: 1,
    exp: "Delete thông thường đưa tệp vào Recycle Bin, còn Shift + Delete sẽ xóa trực tiếp khỏi ổ đĩa."
  },
  {
    q: "Phím tắt nào dùng để đổi tên (Rename) nhanh một tệp hoặc thư mục đang chọn?",
    opts: ["F1", "F2", "F5", "F12"],
    ans: 1,
    exp: "F2 dùng để đổi tên nhanh; F1 mở trợ giúp và F5 dùng để làm mới (Refresh)."
  },
  {
    q: "Tổ hợp phím nào dùng để sao chép (Copy) dữ liệu đã chọn?",
    opts: ["Ctrl + X", "Ctrl + V", "Ctrl + C", "Ctrl + Z"],
    ans: 2,
    exp: "Ctrl + C là Copy, Ctrl + X là Cut (Cắt), Ctrl + V là Paste (Dán) và Ctrl + Z là Undo (Hoàn tác)."
  },
  {
    q: "Để chọn toàn bộ tệp tin trong một thư mục Windows, ta dùng tổ hợp phím nào?",
    opts: ["Ctrl + A", "Ctrl + S", "Ctrl + P", "Ctrl + F"],
    ans: 0,
    exp: "Ctrl + A (Select All) chọn tất cả đối tượng trong cửa sổ hiện tại."
  },
  {
    q: "Ký tự nào KHÔNG ĐƯỢC PHÉP dùng khi đặt tên tệp tin trên hệ điều hành Windows?",
    opts: ["Dấu gạch dưới (_)", "Dấu gạch ngang (-)", "Dấu hỏi chấm (?)", "Chữ số (0-9)"],
    ans: 2,
    exp: "Windows cấm các ký tự đặc biệt \\ / : * ? \" < > | trong tên tệp và thư mục."
  },
  {
    q: "Phần mở rộng (đuôi tệp) .pdf thường đại diện cho loại tệp nào?",
    opts: ["Tệp âm thanh", "Tệp tài liệu định dạng cố định (Portable Document Format)", "Tệp thực thi chương trình Windows", "Tệp nén dữ liệu"],
    ans: 1,
    exp: "PDF giữ nguyên bố cục văn bản, phông chữ trên mọi thiết bị; .exe là tệp thực thi và .zip/.rar là tệp nén."
  },
  {
    q: "Tổ hợp phím nào giúp chuyển đổi nhanh giữa các cửa sổ ứng dụng đang mở trên Windows?",
    opts: ["Alt + Tab", "Ctrl + Shift", "Windows + D", "Ctrl + P"],
    ans: 0,
    exp: "Alt + Tab chuyển qua lại giữa các ứng dụng đang chạy; Windows + D thu nhỏ tất cả để hiện Desktop."
  },
  {
    q: "Phần mềm nào sau đây là phần mềm NGUỒN MỞ (Open Source)?",
    opts: ["Microsoft Windows 11", "Adobe Photoshop", "Linux (Ubuntu)", "Microsoft Office 365"],
    ans: 2,
    exp: "Linux (như Ubuntu) là hệ điều hành mã nguồn mở miễn phí, cho phép cộng đồng xem và tùy biến mã nguồn."
  },
  {
    q: "Đơn vị nhỏ nhất để biểu diễn thông tin trong máy tính (nhận giá trị 0 hoặc 1) là gì?",
    opts: ["Byte", "Bit", "Kilobyte", "Hertz"],
    ans: 1,
    exp: "Bit (Binary Digit) là đơn vị cơ bản nhất (0 hoặc 1); 1 Byte = 8 Bit."
  },
  {
    q: "Để chụp nhanh một vùng màn hình trên Windows 10/11 (Snipping Tool), ta nhấn tổ hợp phím nào?",
    opts: ["Windows + Shift + S", "Ctrl + Alt + S", "Alt + Shift + P", "Windows + R"],
    ans: 0,
    exp: "Windows + Shift + S mở công cụ chụp ảnh một vùng màn hình cực nhanh trên Windows 10/11."
  },
  {
    q: "Task Manager (Trình quản lý tác vụ) trên Windows thường dùng để làm gì?",
    opts: ["Chỉnh sửa ảnh chuyên nghiệp", "Xem hiệu năng CPU/RAM và đóng ứng dụng bị treo", "Gửi email hàng loạt", "Cài đặt phông chữ tiếng Việt"],
    ans: 1,
    exp: "Task Manager (Ctrl + Shift + Esc) giúp theo dõi CPU, RAM, ổ đĩa và buộc dừng (End Task) ứng dụng không phản hồi."
  },
  {
    q: "Thư mục gốc (Root Directory) của ổ đĩa C trên Windows được ký hiệu là gì?",
    opts: ["C:/Root", "C:\\", "D:\\System", "Home/C"],
    ans: 1,
    exp: "Trên Windows, đường dẫn thư mục gốc của ổ C được viết là C:\\."
  },
  {
    q: "Để bảo vệ dữ liệu quan trọng tránh mất mát khi ổ cứng hỏng, thói quen tốt nhất là gì?",
    opts: ["Không bao giờ tắt máy tính", "Sao lưu định kỳ (Backup) lên ổ cứng ngoài hoặc đám mây", "Đổi tên tệp mỗi ngày", "Đặt tất cả tệp ngoài màn hình Desktop"],
    ans: 1,
    exp: "Sao lưu định kỳ (Backup) theo quy tắc lưu thêm bản dự phòng trên Cloud/USB giúp khôi phục dữ liệu an toàn khi gặp sự cố."
  }
];

// 4 bậc đánh giá khi đạt trên 40% (> 40%, tức từ 9/20 câu đúng trở lên)
function getRankInfo(correctCount, total) {
  const pct = Math.round((correctCount / total) * 100);
  if (pct <= 40) {
    return {
      passed: false,
      label: "Chưa đạt (≤ 40%)",
      icon: "🌊",
      color: "#f43f5e",
      bg: "rgba(244, 63, 94, 0.18)",
      desc: "Cá Mập Trắng Lớn đã giật đứt dây câu và lặn mất! Bạn cần đạt trên 40% (từ 9/20 câu đúng) để mở khóa Chương 2."
    };
  }
  if (pct >= 90) {
    return {
      passed: true,
      label: "Xuất sắc",
      icon: "🏆",
      color: "#facc15",
      bg: "rgba(250, 204, 21, 0.2)",
      desc: "Đỉnh cao! Bạn kéo gọn Cá Mập Trắng Lớn lên boong với độ chính xác cực cao và mở khóa Tầng 2 – Chạng Vạng!"
    };
  }
  if (pct >= 75) {
    return {
      passed: true,
      label: "Hoàn hảo",
      icon: "🦈",
      color: "#38bdf8",
      bg: "rgba(56, 189, 248, 0.2)",
      desc: "Kỹ năng câu cá và kiến thức Chương 1 rất chắc chắn! Bạn đã chinh phục Cá Mập Trắng và sẵn sàng lặn sang Chương 2."
    };
  }
  if (pct >= 60) {
    return {
      passed: true,
      label: "Tốt",
      icon: "🎖️",
      color: "#10b981",
      bg: "rgba(16, 185, 129, 0.2)",
      desc: "Làm tốt lắm! Bạn đã thu phục thành công Trùm cuối Tầng Mặt Trời và mở khóa Chương 2."
    };
  }
  return {
    passed: true,
    label: "Hoàn thành",
    icon: "✅",
    color: "#a78bfa",
    bg: "rgba(167, 139, 250, 0.2)",
    desc: "Bạn đã vượt qua ngưỡng 40% để qua Chương 2! Hãy xem lại các câu sai để củng cố kiến thức vững hơn nhé."
  };
}

let currentIdx = 0;
let answers = {}; // { index: selectedOptionIndex }
let eliminatedMap = {}; // { index: [optIdx1, optIdx2] }
let sonarLeft = 2;
let streak = 0;
let soundEnabled = true;
let elapsedSeconds = 0;
let timerHandle = null;
let audioCtx = null;

// ==================== WEB AUDIO API SOUND EFFECTS (OFFLINE) ====================
function playTone(freq, duration, type = "sine", volume = 0.08, delay = 0) {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime + delay);
    gain.gain.setValueAtTime(volume, audioCtx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + delay + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(audioCtx.currentTime + delay);
    osc.stop(audioCtx.currentTime + delay + duration);
  } catch (e) {}
}

function playPullSound(curStreak) {
  const base = 460 + Math.min(curStreak, 6) * 45;
  playTone(base, 0.12, "triangle", 0.09, 0);
  playTone(base * 1.25, 0.18, "sine", 0.09, 0.08);
}

function playMissSound() {
  playTone(210, 0.18, "sawtooth", 0.06, 0);
  playTone(150, 0.24, "sine", 0.07, 0.1);
}

function playVictorySound() {
  [523, 659, 784, 1046].forEach((f, i) => playTone(f, 0.24, "triangle", 0.09, i * 0.1));
}

// ==================== AMBIENT BUBBLES & FLOATING TEXT ====================
function initBubbles() {
  const layer = document.getElementById("bubblesLayer");
  if (!layer) return;
  layer.innerHTML = "";
  for (let i = 0; i < 16; i++) {
    const b = document.createElement("span");
    b.className = "bubble";
    const size = 6 + Math.random() * 14;
    b.style.width = `${size}px`;
    b.style.height = `${size}px`;
    b.style.left = `${Math.random() * 100}%`;
    b.style.animationDuration = `${4 + Math.random() * 6}s`;
    b.style.animationDelay = `${-Math.random() * 6}s`;
    layer.appendChild(b);
  }
}

function spawnFloatPop(text, kind) {
  const lane = document.getElementById("fishingLane");
  if (!lane) return;
  const el = document.createElement("div");
  el.className = `float-pop ${kind}`;
  el.textContent = text;
  lane.appendChild(el);
  setTimeout(() => el.remove(), 980);
}

function launchConfetti() {
  const colors = ["#facc15", "#38bdf8", "#10b981", "#a78bfa", "#fb7185"];
  for (let i = 0; i < 42; i++) {
    const c = document.createElement("span");
    c.className = "confetti-piece";
    c.style.left = `${Math.random() * 100}vw`;
    c.style.background = colors[i % colors.length];
    c.style.animationDuration = `${1.6 + Math.random() * 1.4}s`;
    c.style.animationDelay = `${Math.random() * 0.4}s`;
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 3200);
  }
}

function startTimer() {
  clearInterval(timerHandle);
  elapsedSeconds = 0;
  document.getElementById("timerBadge").textContent = "⏱️ 00:00";
  timerHandle = setInterval(() => {
    elapsedSeconds++;
    const m = String(Math.floor(elapsedSeconds / 60)).padStart(2, "0");
    const s = String(elapsedSeconds % 60).padStart(2, "0");
    document.getElementById("timerBadge").textContent = `⏱️ ${m}:${s}`;
  }, 1000);
}

function getBossSpeech(pct, lastAction) {
  if (lastAction === "dive") return '"Ha ha! Đừng hòng kéo được ta!"';
  if (pct >= 90) return '"Á! Ta lên tới mặt nước rồi!!"';
  if (pct >= 75) return '"Sao ngươi thuộc Tin học cơ bản ghê vậy?!"';
  if (pct >= 45) return '"Khoan đã! Dây câu chắc quá!"';
  if (pct > 0) return '"Hừm, chỉ mới gãi ngứa ta thôi!"';
  return '"Thử kéo ta lên xem nào!"';
}

function getStats() {
  const total = CHAPTER_1_QUESTIONS.length;
  let answered = 0;
  let correct = 0;
  Object.entries(answers).forEach(([idx, opt]) => {
    answered++;
    if (CHAPTER_1_QUESTIONS[Number(idx)].ans === opt) correct++;
  });
  const pct = Math.round((correct / total) * 100);
  return { total, answered, correct, pct };
}

function updateFishingArena(lastAction = null) {
  const { total, answered, correct, pct } = getStats();

  // Vị trí Cá Mập Trắng: bắt đầu ở đáy (135px), mỗi câu đúng kéo lên gần mặt nước (tối thiểu 6px)
  const ratio = correct / total;
  const fishTop = Math.round(135 - ratio * 128);
  const lineHeight = fishTop + 44;

  const arena = document.getElementById("fishingArena");
  const bossFish = document.getElementById("bossFish");
  const fishingLine = document.getElementById("fishingLine");
  bossFish.style.top = `${fishTop}px`;
  fishingLine.style.height = `${lineHeight}px`;
  fishingLine.classList.toggle("combo-hot", streak >= 3);

  document.getElementById("bossSpeech").textContent = getBossSpeech(pct, lastAction);

  if (lastAction === "pull") {
    bossFish.classList.remove("pull-up", "dive-down");
    arena.classList.remove("flash-ok", "flash-err");
    void bossFish.offsetWidth;
    bossFish.classList.add("pull-up");
    arena.classList.add("flash-ok");
    spawnFloatPop(streak >= 3 ? `🔥 COMBO x${streak}! KÉO MẠNH!` : "+KÉO LÊN! 🎣", streak >= 3 ? "combo" : "ok");
    setTimeout(() => arena.classList.remove("flash-ok"), 450);
  } else if (lastAction === "dive") {
    bossFish.classList.remove("pull-up", "dive-down");
    arena.classList.remove("flash-ok", "flash-err");
    void bossFish.offsetWidth;
    bossFish.classList.add("dive-down");
    arena.classList.add("flash-err");
    spawnFloatPop("🌊 CÁ MẬP VÙNG VẪY!", "err");
    setTimeout(() => arena.classList.remove("flash-err"), 450);
  }

  const depthMeters = Math.max(0, Math.round(200 - ratio * 200));
  document.getElementById("fishDepthText").textContent = `${depthMeters}m`;
  document.getElementById("hudScoreText").textContent = `${correct} / ${total} (${pct}%)`;
  document.getElementById("hudStreakText").textContent = streak >= 3 ? `🔥 Combo x${streak}!` : `${streak} câu liên tiếp`;

  const meterFill = document.getElementById("meterFill");
  meterFill.style.width = `${pct}%`;

  const rankNow = getRankInfo(correct, total);
  document.getElementById("meterStatusText").innerHTML = rankNow.passed
    ? `Đã vượt mốc 40% • Bậc hiện tại: <strong style="color:${rankNow.color};">${rankNow.label}</strong>`
    : `Cần > 40% (từ 9/20 câu đúng) để kéo Cá Mập lên và qua Chương 2 (Đã làm ${answered}/${total})`;
}

function renderQuestion() {
  const total = CHAPTER_1_QUESTIONS.length;
  const item = CHAPTER_1_QUESTIONS[currentIdx];
  const chosen = answers[currentIdx];
  const eliminated = eliminatedMap[currentIdx] || [];

  document.getElementById("qBadge").textContent = `CÂU ${currentIdx + 1} / ${total} • TẦNG MẶT TRỜI`;
  document.getElementById("qTitle").textContent = item.q;

  const sonarBtn = document.getElementById("sonar5050Btn");
  sonarBtn.textContent = `📡 Phao Sonar 50/50 (còn ${sonarLeft})`;
  sonarBtn.disabled = sonarLeft <= 0 || chosen !== undefined || eliminated.length > 0;

  const list = document.getElementById("optionsList");
  list.innerHTML = "";

  item.opts.forEach((optText, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "opt-btn";
    btn.textContent = `${String.fromCharCode(65 + i)}. ${optText}`;
    btn.disabled = chosen !== undefined || eliminated.includes(i);

    if (eliminated.includes(i)) btn.classList.add("eliminated");
    if (chosen !== undefined) {
      if (i === item.ans) btn.classList.add("correct");
      else if (i === chosen) btn.classList.add("wrong");
    }

    btn.addEventListener("click", () => handleAnswer(i));
    list.appendChild(btn);
  });

  const expBox = document.getElementById("explainBox");
  if (chosen !== undefined) {
    const isCorrect = chosen === item.ans;
    expBox.className = `explain-box show ${isCorrect ? "ok" : "err"}`;
    expBox.innerHTML = isCorrect
      ? `<strong>🎣 Kéo cần thành công! Cá Mập Trắng bị kéo gần mặt nước hơn!</strong><br>${item.exp}`
      : `<strong>🌊 Trượt rồi! Cá Mập Trắng vùng vẫy kéo dây câu.</strong><br>Giải thích: ${item.exp}`;
  } else {
    expBox.className = "explain-box";
    expBox.textContent = "";
  }

  document.getElementById("prevBtn").disabled = currentIdx === 0;
  document.getElementById("nextBtn").textContent = currentIdx === total - 1 ? "Xem kết quả tổng kết 🏆" : "Câu tiếp theo →";

  renderQuestionGrid();
}

function handleAnswer(selectedIdx) {
  if (answers[currentIdx] !== undefined) return;
  answers[currentIdx] = selectedIdx;
  const isCorrect = selectedIdx === CHAPTER_1_QUESTIONS[currentIdx].ans;

  if (isCorrect) {
    streak++;
    playPullSound(streak);
    updateFishingArena("pull");
  } else {
    streak = 0;
    playMissSound();
    updateFishingArena("dive");
  }

  renderQuestion();

  const { answered, total } = getStats();
  if (answered === total) {
    setTimeout(showResultModal, 700);
  }
}

function useSonar5050() {
  if (sonarLeft <= 0 || answers[currentIdx] !== undefined || eliminatedMap[currentIdx]) return;
  const item = CHAPTER_1_QUESTIONS[currentIdx];
  const wrongIndices = [0, 1, 2, 3].filter(i => i !== item.ans);
  wrongIndices.sort(() => Math.random() - 0.5);
  eliminatedMap[currentIdx] = wrongIndices.slice(0, 2);
  sonarLeft--;
  playTone(880, 0.14, "sine", 0.08, 0);
  playTone(1174, 0.16, "sine", 0.07, 0.08);
  spawnFloatPop("📡 SONAR 50/50!", "combo");
  renderQuestion();
}

function renderQuestionGrid() {
  const grid = document.getElementById("qNumGrid");
  grid.innerHTML = "";
  CHAPTER_1_QUESTIONS.forEach((item, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "q-num";
    btn.textContent = idx + 1;

    if (idx === currentIdx) btn.classList.add("current");
    if (answers[idx] !== undefined) {
      btn.classList.add(answers[idx] === item.ans ? "ok" : "err");
    }
    btn.addEventListener("click", () => {
      currentIdx = idx;
      renderQuestion();
    });
    grid.appendChild(btn);
  });
}

function showResultModal() {
  clearInterval(timerHandle);
  const { total, answered, correct, pct } = getStats();
  const rank = getRankInfo(correct, total);

  document.getElementById("resIcon").textContent = rank.icon;
  document.getElementById("resTitle").textContent = rank.passed
    ? "Chúc mừng! Bạn đã chinh phục Chương 1!"
    : "Chưa vượt qua Chương 1";

  const pill = document.getElementById("resRankPill");
  pill.textContent = `Bậc: ${rank.label}`;
  pill.style.color = rank.color;
  pill.style.background = rank.bg;
  pill.style.border = `1px solid ${rank.color}`;

  document.getElementById("resDesc").textContent = rank.desc;
  document.getElementById("resCorrect").textContent = `${correct}/${total}`;
  document.getElementById("resPercent").textContent = `${pct}%`;
  document.getElementById("resStatus").textContent = rank.passed ? "Qua Chương 2" : "Thử lại";

  const nextChBtn = document.getElementById("unlockNextBtn");
  nextChBtn.style.display = rank.passed ? "inline-flex" : "none";

  if (rank.passed) {
    playVictorySound();
    launchConfetti();
  } else {
    playMissSound();
  }

  const history = JSON.parse(localStorage.getItem("thp_quiz_attempts_v1") || "[]");
  history.unshift({
    chapter: 1,
    boss: "Cá Mập Trắng Lớn",
    correct,
    total,
    answered,
    percent: pct,
    rank: rank.label,
    passed: rank.passed,
    durationSec: elapsedSeconds,
    at: new Date().toISOString()
  });
  localStorage.setItem("thp_quiz_attempts_v1", JSON.stringify(history.slice(0, 10)));

  document.getElementById("resultModal").classList.add("open");
}

function closeResultModal() {
  document.getElementById("resultModal").classList.remove("open");
}

function restartGame() {
  currentIdx = 0;
  answers = {};
  eliminatedMap = {};
  sonarLeft = 2;
  streak = 0;
  closeResultModal();
  startTimer();
  updateFishingArena();
  renderQuestion();
}

// Event bindings
document.getElementById("prevBtn").addEventListener("click", () => {
  if (currentIdx > 0) {
    currentIdx--;
    renderQuestion();
  }
});

document.getElementById("nextBtn").addEventListener("click", () => {
  if (currentIdx < CHAPTER_1_QUESTIONS.length - 1) {
    currentIdx++;
    renderQuestion();
  } else {
    showResultModal();
  }
});

document.getElementById("sonar5050Btn").addEventListener("click", useSonar5050);
document.getElementById("soundToggleBtn").addEventListener("click", (e) => {
  soundEnabled = !soundEnabled;
  e.target.textContent = soundEnabled ? "🔊 Âm thanh: Bật" : "🔇 Âm thanh: Tắt";
});
document.getElementById("finishEarlyBtn").addEventListener("click", showResultModal);
document.getElementById("restartBtn").addEventListener("click", restartGame);
document.getElementById("modalRetryBtn").addEventListener("click", restartGame);
document.getElementById("modalReviewBtn").addEventListener("click", closeResultModal);

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});

// Init
initBubbles();
startTimer();
updateFishingArena();
renderQuestion();
