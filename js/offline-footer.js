/* Footer chủ đề Đáy Đại Dương & Cá Lồng Đèn (offline-footer.js) — TinHocPortal */
(function () {
  "use strict";

  var LIT_DURATION = 780;
  var PARTICLE_COUNT = 26;
  var BUBBLE_COUNT = 12;

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  /* Template SVG Nền Cát Đáy Đại Dương + Nhân vật Cá Lồng Đèn đồng bộ phong cách nét vẽ bo tròn */
  function buildOceanSceneMarkup(uid) {
    var p = "ofl-" + uid + "-";
    return (
      '<div class="ofl-seabed-wrap" aria-hidden="true">' +
        '<svg class="ofl-seabed-svg" viewBox="0 0 1440 220" preserveAspectRatio="xMidYMax slice" focusable="false">' +
          '<defs>' +
            '<linearGradient id="' + p + 'dune-far" x1="0" y1="0" x2="0" y2="1">' +
              '<stop offset="0%" stop-color="#142942"/>' +
              '<stop offset="100%" stop-color="#0b192c"/>' +
            '</linearGradient>' +
            '<linearGradient id="' + p + 'dune-mid" x1="0" y1="0" x2="0" y2="1">' +
              '<stop offset="0%" stop-color="#1c354f"/>' +
              '<stop offset="100%" stop-color="#102136"/>' +
            '</linearGradient>' +
            '<linearGradient id="' + p + 'dune-front" x1="0" y1="0" x2="0" y2="1">' +
              '<stop offset="0%" stop-color="#26425b"/>' +
              '<stop offset="52%" stop-color="#1a3147"/>' +
              '<stop offset="100%" stop-color="#102033"/>' +
            '</linearGradient>' +
            '<radialGradient id="' + p + 'sand-glow" cx="50%" cy="32%" r="50%" fx="50%" fy="20%">' +
              '<stop offset="0%" stop-color="#ffd166" stop-opacity="0.52"/>' +
              '<stop offset="32%" stop-color="#f2b64c" stop-opacity="0.26"/>' +
              '<stop offset="68%" stop-color="#c98f3a" stop-opacity="0.09"/>' +
              '<stop offset="100%" stop-color="#c98f3a" stop-opacity="0"/>' +
            '</radialGradient>' +
            '<clipPath id="' + p + 'sand-clip">' +
              '<path d="M0 156 C 180 128, 340 132, 520 148 C 680 162, 830 132, 1020 142 C 1200 152, 1340 128, 1440 144 L 1440 220 L 0 220 Z"/>' +
            '</clipPath>' +
          '</defs>' +

          /* Lớp đồi cát xa (background ocean ridge) */
          '<path d="M0 138 C 220 104, 420 142, 680 124 C 920 108, 1180 134, 1440 112 L 1440 220 L 0 220 Z" fill="url(#' + p + 'dune-far)"/>' +

          /* Cụm rong biển & san hô tối giản góc TRÁI (đồng bộ nét bo tròn) */
          '<g fill="none" stroke-linecap="round" stroke-linejoin="round">' +
            '<path class="ofl-kelp-sway" d="M 108 176 C 98 144, 114 118, 102 82" stroke="#1b4363" stroke-width="5.5"/>' +
            '<path class="ofl-kelp-sway" d="M 104 146 C 88 138, 84 126, 94 118" stroke="#225275" stroke-width="3.2"/>' +
            '<path class="ofl-kelp-sway" d="M 106 122 C 122 114, 124 102, 114 96" stroke="#225275" stroke-width="3"/>' +
            '<path class="ofl-kelp-sway ofl-kelp-sway--slow" d="M 142 178 C 154 146, 138 122, 150 94" stroke="#183a57" stroke-width="4.5"/>' +
            '<path class="ofl-kelp-sway ofl-kelp-sway--mid" d="M 176 180 C 168 156, 182 138, 174 116" stroke="#204a6d" stroke-width="3.4"/>' +
            /* San hô nhánh tối giản góc trái */
            '<path d="M 222 174 C 222 156, 214 144, 206 132 M 222 162 C 228 148, 238 140, 244 128 M 216 146 C 210 142, 204 142, 198 146 M 232 146 C 238 144, 245 144, 250 149" stroke="#275072" stroke-width="2.6"/>' +
          '</g>' +

          /* Cụm rong biển & san hô tối giản góc PHẢI */
          '<g fill="none" stroke-linecap="round" stroke-linejoin="round">' +
            '<path class="ofl-kelp-sway ofl-kelp-sway--slow" d="M 1318 176 C 1328 142, 1310 116, 1324 80" stroke="#1b4363" stroke-width="5.2"/>' +
            '<path class="ofl-kelp-sway ofl-kelp-sway--slow" d="M 1320 142 C 1336 134, 1340 122, 1330 114" stroke="#225275" stroke-width="3"/>' +
            '<path class="ofl-kelp-sway" d="M 1282 178 C 1272 152, 1286 132, 1276 106" stroke="#183a57" stroke-width="4.2"/>' +
            '<path d="M 1228 174 C 1228 158, 1236 146, 1244 136 M 1228 164 C 1220 152, 1212 146, 1206 136" stroke="#275072" stroke-width="2.6"/>' +
          '</g>' +

          /* Lớp cát giữa */
          '<path d="M0 148 C 260 124, 460 156, 740 134 C 980 116, 1220 150, 1440 132 L 1440 220 L 0 220 Z" fill="url(#' + p + 'dune-mid)" stroke="#244568" stroke-width="1.6"/>' +

          /* Lớp nền cát chính uốn lượn dọc đáy trang */
          '<path d="M0 156 C 180 128, 340 132, 520 148 C 680 162, 830 132, 1020 142 C 1200 152, 1340 128, 1440 144 L 1440 220 L 0 220 Z" fill="url(#' + p + 'dune-front)" stroke="#2c537a" stroke-width="2"/>' +

          /* Vùng hắt ánh sáng vàng ấm lên mặt cát khi đèn cá bật */
          '<g clip-path="url(#' + p + 'sand-clip)">' +
            '<ellipse class="ofl-sand-light" data-ofl-sand-glow cx="660" cy="158" rx="420" ry="96" fill="url(#' + p + 'sand-glow)"/>' +
          '</g>' +

          /* Gợn cát mảnh uốn lượn tự nhiên (trạng thái nền & ánh hắt vàng) */
          '<g fill="none" stroke="#2b4f74" stroke-width="1.7" stroke-linecap="round" opacity="0.65">' +
            '<path d="M 164 186 Q 232 178 298 186"/>' +
            '<path d="M 380 176 Q 465 168 552 177"/>' +
            '<path d="M 526 196 Q 635 186 748 197"/>' +
            '<path d="M 624 166 Q 716 158 804 167"/>' +
            '<path d="M 862 184 Q 952 175 1044 184"/>' +
            '<path d="M 1088 172 Q 1168 165 1246 173"/>' +
          '</g>' +
          '<g class="ofl-sand-ripple-lit" fill="none" stroke="#f7cf74" stroke-width="1.8" stroke-linecap="round">' +
            '<path d="M 432 175 Q 505 168 574 176" opacity="0.45"/>' +
            '<path d="M 548 195 Q 646 186 742 195" opacity="0.72"/>' +
            '<path d="M 612 165 Q 702 158 790 166" opacity="0.82"/>' +
            '<path d="M 688 180 Q 752 174 816 181" opacity="0.52"/>' +
          '</g>' +

          /* Đá sỏi nhỏ, cụm cỏ biển & vỏ sò tối giản (hiển thị đẹp trên cả Desktop & Mobile) */
          '<g fill="none" stroke-linecap="round" stroke-linejoin="round">' +
            '<path class="ofl-kelp-sway ofl-kelp-sway--mid" d="M 508 206 C 504 192, 511 180, 506 168 M 517 207 C 522 194, 517 184, 523 174" stroke="#224e6e" stroke-width="2.6"/>' +
            '<path class="ofl-kelp-sway ofl-kelp-sway--slow" d="M 926 206 C 931 192, 924 180, 930 166 M 916 208 C 912 196, 916 186, 911 177" stroke="#224e6e" stroke-width="2.6"/>' +
          '</g>' +
          '<g stroke="#0c1b2e" stroke-width="1.8" stroke-linejoin="round">' +
            '<ellipse cx="268" cy="184" rx="22" ry="10" fill="#1d3854"/>' +
            '<ellipse cx="298" cy="190" rx="13" ry="6.5" fill="#264768"/>' +
            '<ellipse cx="242" cy="193" rx="10" ry="5" fill="#162d47"/>' +
            '<ellipse cx="546" cy="206" rx="13" ry="5.5" fill="#203d5a"/>' +
            '<ellipse cx="566" cy="209" rx="8" ry="3.8" fill="#294c6e"/>' +
            '<ellipse cx="888" cy="206" rx="14" ry="5.8" fill="#203d5a"/>' +
            '<ellipse cx="866" cy="210" rx="8.5" ry="4" fill="#294c6e"/>' +
            '<ellipse cx="1166" cy="186" rx="24" ry="10.5" fill="#1d3854"/>' +
            '<ellipse cx="1136" cy="192" rx="12" ry="6" fill="#264768"/>' +
            '<ellipse cx="1196" cy="194" rx="11" ry="5.5" fill="#162d47"/>' +
          '</g>' +
          /* Vỏ sò xoắn tối giản */
          '<path d="M 836 207 C 836 200, 845 199, 847 205 C 848 210, 842 211, 839 208" fill="none" stroke="#45729c" stroke-width="1.7" stroke-linecap="round"/>' +
          '<path d="M 1066 192 C 1066 184, 1077 183, 1079 190 C 1080 195, 1073 197, 1070 193" fill="none" stroke="#3c6791" stroke-width="1.8" stroke-linecap="round"/>' +
        '</svg>' +
      '</div>' +

      /* Sân khấu nhân vật Cá Lồng Đèn & nút bật/tắt tích hợp trực tiếp trên bóng đèn */
      '<div class="ofl-angler-stage">' +
        '<svg class="ofl-angler-svg" viewBox="0 0 560 360" aria-hidden="true" focusable="false">' +
          '<defs>' +
            /* Thân cá: chuyển sắc phẳng dịu đậm chất minh họa biên tập */
            '<radialGradient id="' + p + 'fish-body" cx="34%" cy="38%" r="68%">' +
              '<stop offset="0%" stop-color="#29486b"/>' +
              '<stop offset="52%" stop-color="#19304d"/>' +
              '<stop offset="100%" stop-color="#0f1f34"/>' +
            '</radialGradient>' +
            '<linearGradient id="' + p + 'fin-grad" x1="0" y1="0" x2="1" y2="1">' +
              '<stop offset="0%" stop-color="#2b5178" stop-opacity="0.92"/>' +
              '<stop offset="100%" stop-color="#142942" stop-opacity="0.88"/>' +
            '</linearGradient>' +
            '<radialGradient id="' + p + 'face-warmth" cx="12%" cy="36%" r="58%">' +
              '<stop offset="0%" stop-color="#ffe599" stop-opacity="0.52"/>' +
              '<stop offset="45%" stop-color="#ffd166" stop-opacity="0.22"/>' +
              '<stop offset="100%" stop-color="#ffd166" stop-opacity="0"/>' +
            '</radialGradient>' +
            '<radialGradient id="' + p + 'bulb-core" cx="46%" cy="44%" r="54%">' +
              '<stop offset="0%" stop-color="#fffbe0"/>' +
              '<stop offset="48%" stop-color="#fff3b0"/>' +
              '<stop offset="84%" stop-color="#ffd166"/>' +
              '<stop offset="100%" stop-color="#f2b23d"/>' +
            '</radialGradient>' +
            '<radialGradient id="' + p + 'bulb-halo" cx="50%" cy="50%" r="50%">' +
              '<stop offset="0%" stop-color="#fff3b0" stop-opacity="0.72"/>' +
              '<stop offset="32%" stop-color="#ffd166" stop-opacity="0.34"/>' +
              '<stop offset="68%" stop-color="#ffc446" stop-opacity="0.12"/>' +
              '<stop offset="100%" stop-color="#ffc446" stop-opacity="0"/>' +
            '</radialGradient>' +
            '<radialGradient id="' + p + 'fish-shadow" cx="50%" cy="50%" r="50%">' +
              '<stop offset="0%" stop-color="#040c18" stop-opacity="0.46"/>' +
              '<stop offset="62%" stop-color="#040c18" stop-opacity="0.18"/>' +
              '<stop offset="100%" stop-color="#040c18" stop-opacity="0"/>' +
            '</radialGradient>' +
            '<radialGradient id="' + p + 'sand-pool" cx="50%" cy="50%" r="50%">' +
              '<stop offset="0%" stop-color="#ffd166" stop-opacity="0.34"/>' +
              '<stop offset="48%" stop-color="#ffc446" stop-opacity="0.14"/>' +
              '<stop offset="100%" stop-color="#ffc446" stop-opacity="0"/>' +
            '</radialGradient>' +
            '<linearGradient id="' + p + 'bulb-off" x1="0" y1="0" x2="0" y2="1">' +
              '<stop offset="0%" stop-color="#244468"/>' +
              '<stop offset="100%" stop-color="#132842"/>' +
            '</linearGradient>' +
            '<radialGradient id="' + p + 'eye-iris" cx="42%" cy="40%" r="58%">' +
              '<stop offset="0%" stop-color="#7bc0e6"/>' +
              '<stop offset="65%" stop-color="#356a94"/>' +
              '<stop offset="100%" stop-color="#16324f"/>' +
            '</radialGradient>' +
            '<clipPath id="' + p + 'body-clip">' +
              '<path d="M 196 196 C 204 150, 246 116, 308 116 C 368 116, 412 146, 448 174 L 448 200 C 414 232, 366 258, 306 260 C 254 262, 206 254, 184 224 C 194 228, 230 232, 266 214 C 236 206, 212 201, 196 196 Z"/>' +
            '</clipPath>' +
          '</defs>' +

          /* Bóng mềm dưới thân cá & vệt hắt sáng vàng dịu tan mềm xuống cát */
          '<ellipse cx="322" cy="316" rx="126" ry="18" fill="url(#' + p + 'fish-shadow)"/>' +
          '<ellipse class="ofl-fish-shadow-lit" cx="122" cy="312" rx="108" ry="18" fill="url(#' + p + 'sand-pool)"/>' +

          /* Toàn bộ cụm thân cá bồng bềnh nhẹ */
          '<g class="ofl-fish-float">' +

            /* 1. Vây đuôi (Caudal fin) */
            '<g class="ofl-fin-tail">' +
              '<path d="M 442 186 C 468 156, 498 134, 526 130 C 516 154, 515 170, 528 186 C 515 202, 516 218, 526 244 C 498 240, 468 216, 442 186 Z" fill="url(#' + p + 'fin-grad)" stroke="#0a1627" stroke-width="2.4" stroke-linejoin="round"/>' +
              '<g stroke="#4b7aa5" stroke-width="1.4" stroke-linecap="round" opacity="0.72">' +
                '<path d="M 450 183 Q 486 164 516 144"/>' +
                '<path d="M 452 185 Q 488 176 516 168"/>' +
                '<path d="M 452 187 Q 490 187 520 186"/>' +
                '<path d="M 452 189 Q 488 199 516 208"/>' +
                '<path d="M 450 191 Q 486 212 516 232"/>' +
              '</g>' +
            '</g>' +

            /* 2. Vây lưng (Dorsal fin) & Vây hậu môn (Anal fin) */
            '<g>' +
              '<path d="M 336 126 C 354 94, 392 86, 422 104 C 412 122, 410 138, 420 152 C 390 144, 362 136, 336 126 Z" fill="url(#' + p + 'fin-grad)" stroke="#0a1627" stroke-width="2.3" stroke-linejoin="round"/>' +
              '<g stroke="#4b7aa5" stroke-width="1.35" stroke-linecap="round" opacity="0.68">' +
                '<path d="M 352 126 Q 372 110 392 100"/>' +
                '<path d="M 368 130 Q 388 118 408 110"/>' +
                '<path d="M 384 136 Q 400 130 412 128"/>' +
              '</g>' +
              '<path d="M 346 244 C 366 270, 396 278, 418 264 C 408 250, 408 238, 416 226 C 392 234, 368 240, 346 244 Z" fill="url(#' + p + 'fin-grad)" stroke="#0a1627" stroke-width="2.3" stroke-linejoin="round"/>' +
              '<g stroke="#4b7aa5" stroke-width="1.35" stroke-linecap="round" opacity="0.65">' +
                '<path d="M 362 246 Q 380 256 398 264"/>' +
                '<path d="M 378 242 Q 394 248 408 254"/>' +
              '</g>' +
            '</g>' +

            /* 3. Khoang miệng & hàm răng biểu trưng (tạo hình thân thiện, gọn gàng) */
            '<path d="M 196 196 Q 232 204 268 214 Q 226 238 184 224 C 188 213, 192 204, 196 196 Z" fill="#081220"/>' +
            /* Răng hàm trên */
            '<g fill="#e6eff8" stroke="#0a1627" stroke-width="1.4" stroke-linejoin="round">' +
              '<path d="M 205 198 L 208 209 L 214 200 Z"/>' +
              '<path d="M 222 202 L 225 212 L 230 204 Z"/>' +
              '<path d="M 238 206 L 241 214 L 246 208 Z"/>' +
            '</g>' +
            /* Răng hàm dưới (đặc trưng cá lồng đèn, đầu bo nhẹ thân thiện) */
            '<g fill="#eef5fc" stroke="#0a1627" stroke-width="1.5" stroke-linejoin="round">' +
              '<path d="M 192 223 L 197 209 L 203 225 Z"/>' +
              '<path d="M 209 226 L 214 212 L 220 227 Z"/>' +
              '<path d="M 227 226 L 232 214 L 237 225 Z"/>' +
              '<path d="M 244 223 L 248 215 L 253 221 Z"/>' +
            '</g>' +

            /* 4. Thân chính cá lồng đèn */
            '<path d="M 196 196 C 204 150, 246 116, 308 116 C 368 116, 412 146, 448 174 L 448 200 C 414 232, 366 258, 306 260 C 254 262, 206 254, 184 224 C 194 228, 230 232, 266 214 C 236 206, 212 201, 196 196 Z" fill="url(#' + p + 'fish-body)" stroke="#0a1627" stroke-width="2.6" stroke-linejoin="round"/>' +

            /* Mảng bóng lưng & mảng sáng bụng (flat-shading tinh tế) */
            '<g clip-path="url(#' + p + 'body-clip)">' +
              '<path d="M 220 112 C 296 108, 386 126, 454 176 L 454 152 C 394 114, 306 98, 220 112 Z" fill="#0c192c" opacity="0.46"/>' +
              '<path d="M 196 244 C 254 256, 336 254, 418 220 L 448 202 L 448 268 L 180 268 Z" fill="#2c4f75" opacity="0.26"/>' +
              /* Lớp ánh vàng ấm hắt lên khuôn mặt và trán cá khi bật đèn */
              '<rect class="ofl-fish-rim" x="176" y="108" width="210" height="164" fill="url(#' + p + 'face-warmth)"/>' +
            '</g>' +

            /* Viền ánh hắt vàng dọc theo trán & cằm khi bật đèn */
            '<g class="ofl-fish-rim" fill="none" stroke="#ffe082" stroke-linecap="round">' +
              '<path d="M 198 193 C 206 156, 234 128, 274 120" stroke-width="2.2" opacity="0.88"/>' +
              '<path d="M 186 226 C 198 244, 218 254, 246 257" stroke-width="2" opacity="0.62"/>' +
              '<path d="M 200 198 Q 230 205 262 213" stroke-width="1.5" opacity="0.55"/>' +
            '</g>' +

            /* Đường mang cá, gai lưng mảnh & đốm phát quang bên hông */
            '<path d="M 288 184 Q 302 206 286 228" fill="none" stroke="#0c192b" stroke-width="2.2" stroke-linecap="round"/>' +
            '<path d="M 291 186 Q 304 206 289 226" fill="none" stroke="#47729c" stroke-width="1.3" stroke-linecap="round" opacity="0.55"/>' +
            '<path d="M 276 122 C 280 112, 286 109, 290 118 M 302 117 C 306 108, 312 106, 315 116" fill="none" stroke="#396088" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
            '<g fill="#7bb2dd" opacity="0.45">' +
              '<circle cx="332" cy="172" r="2.1"/>' +
              '<circle cx="352" cy="178" r="1.7"/>' +
              '<circle cx="372" cy="183" r="1.5"/>' +
              '<circle cx="390" cy="186" r="1.3"/>' +
            '</g>' +

            /* 5. Mắt cá có chiều sâu & tia sáng phản chiếu bóng đèn */
            '<g>' +
              '<path d="M 232 154 Q 248 145 264 155" fill="none" stroke="#0b1729" stroke-width="2" stroke-linecap="round"/>' +
              '<circle cx="248" cy="170" r="14.5" fill="#0b1729" stroke="#3c668f" stroke-width="1.6"/>' +
              '<circle cx="248" cy="170" r="11" fill="url(#' + p + 'eye-iris)"/>' +
              '<circle cx="246" cy="170" r="5.6" fill="#07101d"/>' +
              '<circle cx="242" cy="165" r="3.1" fill="#fffdf2"/>' +
              '<circle class="ofl-fish-rim" cx="252" cy="175" r="1.7" fill="#ffd166"/>' +
            '</g>' +

            /* 6. Vây ngực bên hông (quạt nhẹ nhàng) */
            '<g class="ofl-fin-pectoral">' +
              '<path d="M 304 208 C 325 194, 352 199, 358 218 C 352 237, 326 242, 304 226 Z" fill="url(#' + p + 'fin-grad)" stroke="#0a1627" stroke-width="2.2" stroke-linejoin="round"/>' +
              '<g stroke="#5282ae" stroke-width="1.35" stroke-linecap="round" opacity="0.72">' +
                '<path d="M 310 214 Q 330 207 348 210"/>' +
                '<path d="M 310 218 Q 332 218 352 220"/>' +
                '<path d="M 310 222 Q 328 227 344 230"/>' +
              '</g>' +
            '</g>' +

            /* 7. Cần câu phát sáng (Illicium) & Bóng đèn (Esca) tích hợp nút nguồn */
            '<g class="ofl-lure-group">' +
              /* Khớp gốc cần câu trên trán cá */
              '<path d="M 234 134 Q 244 126 254 132" fill="none" stroke="#0a1627" stroke-width="4" stroke-linecap="round"/>' +
              /* Thân cần câu uốn vòm tự nhiên vươn về phía trước */
              '<path d="M 244 131 C 234 64, 174 34, 134 60 C 115 73, 114 102, 118 128" fill="none" stroke="#0a1627" stroke-width="5.6" stroke-linecap="round"/>' +
              '<path d="M 244 131 C 234 64, 174 34, 134 60 C 115 73, 114 102, 118 128" fill="none" stroke="#3b638a" stroke-width="3.2" stroke-linecap="round"/>' +
              /* Lõi sợi phát sáng vàng dọc theo cần đèn khi bật */
              '<path class="ofl-lure-core-lit" d="M 242 128 C 232 65, 174 36, 135 61 C 116 74, 115 102, 118 128" fill="none" stroke="#ffe599" stroke-width="1.5" stroke-linecap="round" opacity="0.88"/>' +

              /* Vòng hào quang vàng tròn đồng tâm tan mềm trực tiếp quanh bóng đèn */
              '<g class="ofl-bulb-glow-layers">' +
                '<circle class="ofl-bulb-pulse" cx="118" cy="156" r="76" fill="url(#' + p + 'bulb-halo)"/>' +
              '</g>' +

              /* Chuôi đèn nhỏ gắn đầu cần */
              '<path d="M 109 132 Q 118 123 127 132 L 124 138 Q 118 135 112 138 Z" fill="#203b59" stroke="#0a1627" stroke-width="2" stroke-linejoin="round"/>' +

              /* Bóng đèn ở trạng thái BẬT (màu vàng ấm #FFF3B0 -> #FFD166) */
              '<g class="ofl-bulb-glass-on">' +
                '<path d="M 118 135 C 131 135, 139 144, 139 156 C 139 168, 130 177, 118 177 C 106 177, 97 168, 97 156 C 97 144, 105 135, 118 135 Z" fill="url(#' + p + 'bulb-core)" stroke="#fff6cf" stroke-width="2.2"/>' +
              '</g>' +

              /* Bóng đèn ở trạng thái TẮT (thủy tinh xanh biển sâu rõ nét, dễ nhận biết để bấm bật lại) */
              '<g class="ofl-bulb-glass-off">' +
                '<path d="M 118 135 C 131 135, 139 144, 139 156 C 139 168, 130 177, 118 177 C 106 177, 97 168, 97 156 C 97 144, 105 135, 118 135 Z" fill="url(#' + p + 'bulb-off)" stroke="#6d9cc7" stroke-width="2"/>' +
              '</g>' +

              /* Biểu tượng nút nguồn (đồng bộ nét vẽ với TinH⏻cPortal) nằm gọn trong tâm bóng đèn */
              '<g class="ofl-bulb-glyph">' +
                '<path d="M 112.4 150.6 A 8.4 8.4 0 1 0 123.6 150.6"/>' +
                '<path d="M 118 145.4 V 155.8"/>' +
              '</g>' +

              /* Điểm bóng kính nhỏ tăng cảm giác chiều sâu vector */
              '<path d="M 104 150 C 105 144, 109 141, 113 140" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" opacity="0.62"/>' +
            '</g>' +
          '</g>' +
        '</svg>' +

        /* Nút tương tác HTML gốc ôm trọn bóng đèn — hỗ trợ chuột, chạm, phím Enter/Space & trình đọc màn hình */
        '<button type="button" class="ofl-bulb-btn" aria-pressed="true" aria-label="Tắt đèn cá lồng đèn">' +
          '<span class="ofl-bulb-tip" aria-hidden="true">Tắt đèn</span>' +
        '</button>' +
      '</div>'
    );
  }

  function createParticles(w, h) {
    var list = [];
    for (var i = 0; i < PARTICLE_COUNT; i++) {
      list.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1.1 + Math.random() * 1.9,
        vx: (Math.random() - 0.5) * 6,
        vy: -(3 + Math.random() * 8),
        phase: Math.random() * Math.PI * 2,
        speed: 0.6 + Math.random() * 0.9
      });
    }
    return list;
  }

  function createBubbles(w, h) {
    var list = [];
    for (var i = 0; i < BUBBLE_COUNT; i++) {
      list.push({
        x: w * (0.12 + Math.random() * 0.76),
        y: h * (0.35 + Math.random() * 0.65),
        r: 2.2 + Math.random() * 3.8,
        vy: -(9 + Math.random() * 13),
        wobble: 4 + Math.random() * 8,
        phase: Math.random() * Math.PI * 2
      });
    }
    return list;
  }

  var uidCounter = 0;

  function ensureOceanMarkup(footer) {
    uidCounter += 1;

    // Gỡ bỏ các phần tử video/poster/sky cũ nếu trang chưa cập nhật HTML
    var legacy = footer.querySelectorAll(".ofl-poster, .ofl-video, .ofl-sky, .ofl-tint");
    for (var i = 0; i < legacy.length; i++) {
      if (legacy[i].parentNode) legacy[i].parentNode.removeChild(legacy[i]);
    }

    var grid = footer.querySelector(".ofl-grid");

    if (!footer.querySelector(".ofl-ocean-bg")) {
      var bg = document.createElement("div");
      bg.className = "ofl-ocean-bg";
      bg.setAttribute("aria-hidden", "true");
      footer.insertBefore(bg, footer.firstChild);
    }

    if (!footer.querySelector(".ofl-ocean-rays")) {
      var rays = document.createElement("div");
      rays.className = "ofl-ocean-rays";
      rays.setAttribute("aria-hidden", "true");
      footer.insertBefore(rays, grid || null);
    }

    if (!footer.querySelector(".ofl-depth-vignette")) {
      var vig = document.createElement("div");
      vig.className = "ofl-depth-vignette";
      vig.setAttribute("aria-hidden", "true");
      footer.insertBefore(vig, grid || null);
    }

    if (!footer.querySelector(".ofl-light-halo")) {
      var halo = document.createElement("div");
      halo.className = "ofl-light-halo";
      halo.setAttribute("aria-hidden", "true");
      footer.insertBefore(halo, grid || null);
    }

    var scene = footer.querySelector(".ofl-scene");
    if (!scene) {
      scene = document.createElement("div");
      scene.className = "ofl-scene";
      footer.appendChild(scene);
    }
    scene.removeAttribute("aria-hidden");

    // Đảm bảo .ofl-scene nằm sau .ofl-grid trong flex-column để không bao giờ đè lên chữ
    if (grid && scene.compareDocumentPosition(grid) & Node.DOCUMENT_POSITION_FOLLOWING) {
      footer.appendChild(scene);
    }

    if (!scene.querySelector(".ofl-angler-stage")) {
      scene.innerHTML = buildOceanSceneMarkup(uidCounter);
    }

    if (!footer.querySelector(".ofl-light-bloom")) {
      var bloom = document.createElement("div");
      bloom.className = "ofl-light-bloom";
      bloom.setAttribute("aria-hidden", "true");
      footer.insertBefore(bloom, scene.nextSibling);
    }
  }

  function initFooter(footer) {
    if (!footer || footer.getAttribute("data-ofl-init") === "1") return;
    footer.setAttribute("data-ofl-init", "1");

    ensureOceanMarkup(footer);

    var riseItems = footer.querySelectorAll(".ofl-rise");
    for (var i = 0; i < riseItems.length; i++) {
      riseItems[i].style.setProperty("--i", String(i));
    }

    var powerBtn = footer.querySelector(".ofl-power");
    var bulbBtn = footer.querySelector(".ofl-bulb-btn");
    var bulbTip = footer.querySelector(".ofl-bulb-tip");
    var stage = footer.querySelector(".ofl-angler-stage");
    var sandGlow = footer.querySelector("[data-ofl-sand-glow]");

    var isLightOn = footer.getAttribute("data-light") !== "off";
    var lightPos = { x: 0, y: 0, ready: false };

    function updateA11yAndState() {
      var stateStr = isLightOn ? "on" : "off";
      footer.setAttribute("data-light", stateStr);
      footer.setAttribute("data-state", isLightOn ? "online" : "offline");

      if (bulbBtn) {
        bulbBtn.setAttribute("aria-pressed", isLightOn ? "true" : "false");
        bulbBtn.setAttribute(
          "aria-label",
          isLightOn
            ? "Tắt đèn cá lồng đèn (đang bật ánh sáng vàng)"
            : "Bật đèn cá lồng đèn (đang tắt đèn)"
        );
      }
      if (bulbTip) {
        bulbTip.textContent = isLightOn ? "Tắt đèn" : "Bật đèn";
      }
      if (powerBtn) {
        powerBtn.setAttribute("aria-pressed", isLightOn ? "true" : "false");
        powerBtn.setAttribute(
          "aria-label",
          isLightOn
            ? "TinHocPortal — tắt đèn cá lồng đèn"
            : "TinHocPortal — bật đèn cá lồng đèn"
        );
      }
    }

    /* Tính toán & đồng bộ tọa độ tâm sáng (--light-x, --light-y) khớp tuyệt đối tâm bóng đèn */
    function syncLightOrigin() {
      if (!bulbBtn) return;
      var fr = footer.getBoundingClientRect();
      var br = bulbBtn.getBoundingClientRect();
      if (!fr.width || !fr.height) return;

      var lx = (br.left - fr.left) + br.width * 0.5;
      var ly = (br.top - fr.top) + br.height * 0.5;
      lightPos.x = lx;
      lightPos.y = ly;
      lightPos.ready = true;

      footer.style.setProperty("--light-x", lx.toFixed(1) + "px");
      footer.style.setProperty("--light-y", ly.toFixed(1) + "px");

      // Đồng bộ tâm ánh hắt vàng trên nền cát theo trục ngang bóng đèn
      if (sandGlow) {
        var normX = clamp(lx / fr.width, 0.15, 0.85);
        sandGlow.setAttribute("cx", (normX * 1440).toFixed(1));
      }
    }

    var litRaf = 0;
    function litPulse() {
      if (litRaf) cancelAnimationFrame(litRaf);
      var start = performance.now();
      footer.style.setProperty("--lit", "0.95");
      function tick(now) {
        var p = clamp((now - start) / LIT_DURATION, 0, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        var val = 0.95 * (1 - eased);
        footer.style.setProperty("--lit", val.toFixed(4));
        if (p < 1) {
          litRaf = requestAnimationFrame(tick);
        } else {
          footer.style.setProperty("--lit", "0");
          litRaf = 0;
        }
      }
      litRaf = requestAnimationFrame(tick);
    }

    function toggleLight() {
      isLightOn = !isLightOn;
      updateA11yAndState();
      syncLightOrigin();
      litPulse();
    }

    updateA11yAndState();

    if (bulbBtn) {
      bulbBtn.addEventListener("click", toggleLight);
      bulbBtn.addEventListener("mouseenter", function () {
        if (stage) stage.classList.add("is-bulb-hover");
      });
      bulbBtn.addEventListener("mouseleave", function () {
        if (stage) stage.classList.remove("is-bulb-hover");
      });
      bulbBtn.addEventListener("focus", function () {
        if (stage) stage.classList.add("is-bulb-hover");
      });
      bulbBtn.addEventListener("blur", function () {
        if (stage) stage.classList.remove("is-bulb-hover");
      });
    }

    if (powerBtn) {
      powerBtn.addEventListener("click", toggleLight);
    }

    /* Hiệu ứng hạt phù du & bong bóng đáy biển nhẹ nhàng (tôn trọng reduced-motion) */
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      footer.classList.add("is-in");
      syncLightOrigin();
      window.addEventListener("resize", syncLightOrigin);
      return;
    }

    footer.classList.add("ofl-js");

    var fxCanvas = document.createElement("canvas");
    fxCanvas.className = "ofl-fx";
    fxCanvas.setAttribute("aria-hidden", "true");
    var bgEl = footer.querySelector(".ofl-ocean-bg");
    if (bgEl && bgEl.nextSibling) {
      footer.insertBefore(fxCanvas, bgEl.nextSibling);
    } else {
      footer.insertBefore(fxCanvas, footer.firstChild);
    }
    var ctx = fxCanvas.getContext ? fxCanvas.getContext("2d") : null;

    var dpr = 1;
    var cw = 1;
    var ch = 1;
    var particles = [];
    var bubbles = [];

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = footer.clientWidth || 1;
      ch = footer.clientHeight || 1;
      fxCanvas.width = Math.max(1, Math.round(cw * dpr));
      fxCanvas.height = Math.max(1, Math.round(ch * dpr));
      if (!particles.length) {
        particles = createParticles(cw, ch);
        bubbles = createBubbles(cw, ch);
      }
      syncLightOrigin();
      requestAnimationFrame(syncLightOrigin);
    }

    var resizeTimer = 0;
    function onWindowResize() {
      syncLightOrigin();
      requestAnimationFrame(syncLightOrigin);
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(syncLightOrigin, 160);
    }

    resize();
    if (typeof ResizeObserver === "function") {
      var ro = new ResizeObserver(resize);
      ro.observe(footer);
      if (stage) ro.observe(stage);
      var gridEl = footer.querySelector(".ofl-grid");
      var sceneEl = footer.querySelector(".ofl-scene");
      if (gridEl) ro.observe(gridEl);
      if (sceneEl) ro.observe(sceneEl);
    }
    window.addEventListener("resize", onWindowResize);
    window.addEventListener("load", syncLightOrigin);
    window.addEventListener("orientationchange", onWindowResize);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        requestAnimationFrame(syncLightOrigin);
      }).catch(function () {});
    }
    // Đồng bộ lại sau khi các script khác (như app-portal.js) cập nhật nội dung footer
    requestAnimationFrame(syncLightOrigin);
    setTimeout(syncLightOrigin, 220);
    setTimeout(syncLightOrigin, 750);

    var inView = false;
    var rafId = 0;
    var lastTime = 0;
    var smoothGlow = isLightOn ? 1 : 0;

    function drawAmbient(now) {
      if (!ctx) return;
      var dt = lastTime ? Math.min(0.05, (now - lastTime) * 0.001) : 0.016;
      lastTime = now;

      var targetGlow = isLightOn ? 1 : 0;
      smoothGlow += (targetGlow - smoothGlow) * Math.min(1, dt * 6);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cw, ch);

      var nowSec = now * 0.001;
      var lx = lightPos.ready ? lightPos.x : cw * 0.45;
      var ly = lightPos.ready ? lightPos.y : ch * 0.66;
      var glowRadius = Math.max(cw, ch) * 0.42;

      // 1. Hạt phù du phát quang li ti (nhận sắc vàng ấm gần bóng đèn khi đèn bật)
      for (var i = 0; i < particles.length; i++) {
        var pt = particles[i];
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        if (pt.y < -8) {
          pt.y = ch + 8;
          pt.x = Math.random() * cw;
        }
        if (pt.x < -8) pt.x = cw + 8;
        if (pt.x > cw + 8) pt.x = -8;

        var dx = pt.x - lx;
        var dy = pt.y - ly;
        var dist = Math.sqrt(dx * dx + dy * dy);
        var proximity = clamp(1 - dist / glowRadius, 0, 1) * smoothGlow;

        var twinkle = 0.45 + 0.55 * Math.sin(pt.phase + nowSec * pt.speed * 2);
        var alpha = (0.14 + 0.24 * twinkle) + proximity * 0.42;

        // Pha màu từ xanh biển dịu sang vàng ấm gần bóng đèn
        var cr = Math.round(146 + 109 * proximity);
        var cg = Math.round(196 + 47 * proximity);
        var cb = Math.round(236 - 60 * proximity);

        ctx.fillStyle = "rgba(" + cr + "," + cg + "," + cb + "," + alpha.toFixed(3) + ")";
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r + proximity * 0.6, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Bong bóng nước nhỏ li ti (đồng bộ nét vẽ mảnh, tinh tế)
      for (var j = 0; j < bubbles.length; j++) {
        var b = bubbles[j];
        b.y += b.vy * dt;
        if (b.y < -16) {
          b.y = ch - 20;
          b.x = cw * (0.12 + Math.random() * 0.76);
        }
        var bx = b.x + Math.sin(nowSec * 1.1 + b.phase) * b.wobble;
        var bdx = bx - lx;
        var bdy = b.y - ly;
        var bProx = clamp(1 - Math.sqrt(bdx * bdx + bdy * bdy) / (glowRadius * 0.85), 0, 1) * smoothGlow;

        var br = Math.round(140 + 115 * bProx);
        var bg = Math.round(198 + 38 * bProx);
        var bb = Math.round(238 - 96 * bProx);
        var ba = 0.16 + 0.22 * bProx;

        ctx.strokeStyle = "rgba(" + br + "," + bg + "," + bb + "," + ba.toFixed(3) + ")";
        ctx.lineWidth = 1.15;
        ctx.beginPath();
        ctx.arc(bx, b.y, b.r, 0, Math.PI * 2);
        ctx.stroke();

        // Điểm bóng sáng nhỏ trong bong bóng
        ctx.fillStyle = "rgba(255,255,255," + (ba * 0.85).toFixed(3) + ")";
        ctx.beginPath();
        ctx.arc(bx - b.r * 0.34, b.y - b.r * 0.34, Math.max(0.7, b.r * 0.22), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function frame(now) {
      rafId = 0;
      if (!inView) return;
      drawAmbient(now);
      rafId = requestAnimationFrame(frame);
    }

    function ensureLoop() {
      if (!rafId && inView) {
        lastTime = 0;
        rafId = requestAnimationFrame(frame);
      }
    }

    if (typeof IntersectionObserver === "function") {
      var enterObs = new IntersectionObserver(function (entries) {
        for (var k = 0; k < entries.length; k++) {
          if (entries[k].isIntersecting) {
            footer.classList.add("is-in");
            syncLightOrigin();
            enterObs.disconnect();
            break;
          }
        }
      }, { threshold: 0.2 });
      enterObs.observe(footer);

      var visObs = new IntersectionObserver(function (entries) {
        for (var k = 0; k < entries.length; k++) {
          inView = entries[k].isIntersecting;
        }
        if (inView) {
          syncLightOrigin();
          ensureLoop();
        } else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      }, { threshold: 0 });
      visObs.observe(footer);
    } else {
      footer.classList.add("is-in");
      inView = true;
      syncLightOrigin();
      ensureLoop();
    }
  }

  function boot() {
    var nodes = document.querySelectorAll(".ofl-footer");
    for (var i = 0; i < nodes.length; i++) {
      initFooter(nodes[i]);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
