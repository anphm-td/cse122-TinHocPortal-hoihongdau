import { fetchSampleText, parseCsv } from "../shell/sample-loader.js";
import { aoaToUniverCellData, getDefaultUniverStyles } from "./excel-xlsx-bridge.js";

async function safeLoadCsv(fileName, fallbackRows) {
  try {
    const txt = await fetchSampleText(fileName);
    const parsed = parseCsv(txt);
    if (parsed.length > 1) return parsed;
  } catch (_) {}
  return fallbackRows;
}

/**
 * Builds the exact curriculum workbook snapshot for TH-E01..TH-E04.
 */
export async function buildPracticeWorkbookSnapshot(practiceId) {
  const pid = String(practiceId || "TH-E01").toUpperCase();
  const styles = getDefaultUniverStyles();

  if (pid === "TH-E01") {
    const raw = await safeLoadCsv("TH-E01_BangDiem_Mau.csv", [
      ["STT", "Ma_SV", "Ho_Ten", "QT", "GK", "CK"],
      ["1", "SV-01", "Trần Minh Khôi", "8.5", "9.0", "9.2"],
      ["2", "SV-02", "Lê Thu Hà", "9.0", "8.5", "8.6"],
      ["3", "SV-03", "Nguyễn Quốc Bảo", "7.0", "7.5", "8.0"],
      ["4", "SV-04", "Phạm Gia Hân", "8.0", "3.5", "7.5"],
      ["5", "SV-05", "Vũ Hoàng Nam", "6.5", "6.0", "5.8"],
      ["6", "SV-06", "Đặng Ngọc Ánh", "9.5", "9.2", "9.4"],
      ["7", "SV-07", "Hoàng Đức Anh", "4.5", "5.0", "4.2"],
      ["8", "SV-08", "Bùi Thanh Thảo", "7.5", "8.0", "7.2"],
      ["9", "SV-09", "Đỗ Tuấn Kiệt", "5.5", "6.0", "5.0"],
      ["10", "SV-10", "Lý Gia Huy", "6.0", "7.0", "3.8"]
    ]);

    const students = raw.slice(1);
    // Ensure 12 rows (rows 6..17 -> 0-indexed 5..16) to match exact syllabus G6:G17 & M27=12
    if (students.length === 10) {
      students.push(["11", "SV-11", "Ngô Phương Linh", "8.8", "8.2", "8.6"]);
      students.push(["12", "SV-12", "Trịnh Quang Minh", "5.8", "6.2", "6.4"]);
    }

    const aoa = [
      [{ v: "BẢNG ĐIỂM HỌC PHẦN CSE122 (TH-E01)", s: "thp_title" }],
      ["", "", "Trọng số thành phần:", { v: "QT (20%)", s: "thp_param" }, { v: "GK (30%)", s: "thp_param" }, { v: "CK (50%)", s: "thp_param" }],
      ["", "", "Hệ số (khóa $D$3:$F$3):", { v: 0.2, s: "thp_param" }, { v: 0.3, s: "thp_param" }, { v: 0.5, s: "thp_param" }],
      [],
      [
        { v: "STT", s: "thp_hdr" },
        { v: "Ma_SV", s: "thp_hdr" },
        { v: "Ho_Ten", s: "thp_hdr" },
        { v: "QT", s: "thp_hdr" },
        { v: "GK", s: "thp_hdr" },
        { v: "CK", s: "thp_hdr" },
        { v: "Tong_Ket", s: "thp_hdr" },
        { v: "Ket_Qua", s: "thp_hdr" },
        { v: "Xep_Loai", s: "thp_hdr" },
        { v: "Hoc_Bong", s: "thp_hdr" }
      ]
    ];

    students.forEach((row) => {
      aoa.push([
        Number(row[0]),
        row[1],
        row[2],
        Number(row[3]),
        Number(row[4]),
        Number(row[5]),
        "",
        "",
        "",
        ""
      ]);
    });

    // Rows 18..20 (0-indexed 17..19)
    aoa.push(["", "", { v: "Trung bình (AVERAGE)", s: "thp_total" }, "", "", "", ""]);
    aoa.push(["", "", { v: "Cao nhất (MAX)", s: "thp_total" }, "", "", "", ""]);
    aoa.push(["", "", { v: "Thấp nhất (MIN)", s: "thp_total" }, "", "", "", ""]);
    aoa.push([]); // Row 21

    // Row 22 (0-indexed 21) -> L22:N27
    const pad11 = ["", "", "", "", "", "", "", "", "", "", ""];
    aoa.push([...pad11, { v: "Xếp loại", s: "thp_hdr" }, { v: "Số lượng", s: "thp_hdr" }, { v: "Tỷ lệ", s: "thp_hdr" }]);
    aoa.push([...pad11, "Giỏi", "", ""]);
    aoa.push([...pad11, "Khá", "", ""]);
    aoa.push([...pad11, "Trung bình", "", ""]);
    aoa.push([...pad11, "Học lại", "", ""]);
    aoa.push([...pad11, { v: "Tổng cộng", s: "thp_total" }, "", ""]);

    return {
      id: "wb_th_e01",
      name: "CSE122_TH-E01_BangDiem",
      styles,
      sheetOrder: ["sh_bangdiem"],
      sheets: {
        sh_bangdiem: {
          id: "sh_bangdiem",
          name: "BangDiem",
          rowCount: 36,
          columnCount: 16,
          cellData: aoaToUniverCellData(aoa, null),
          columnData: {
            0: { w: 48 },
            1: { w: 74 },
            2: { w: 165 },
            3: { w: 68 },
            4: { w: 68 },
            5: { w: 68 },
            6: { w: 92 },
            7: { w: 98 },
            8: { w: 108 },
            9: { w: 112 },
            11: { w: 110 },
            12: { w: 88 },
            13: { w: 88 }
          }
        }
      }
    };
  }

  if (pid === "TH-E02") {
    const raw = await safeLoadCsv("TH-E02_DoanhThu_Mau.csv", [
      ["Ma_Chuyen", "Ma_Tram", "Ten_Don_Vi", "Khu_Vuc", "Quy", "Chi_So_Sau_SL", "Chi_So_Hieu_Suat", "Chi_So_Chat_Luong", "So_Mau", "Don_Gia_Mau"],
      ["NT-01", "NT", "Trạm Vịnh Nha Trang", "Nam Trung Bộ", "Quý 1", "25", "26.8", "33.4", "18", "450000"],
      ["CD-02", "CD", "Trạm Quần đảo Côn Đảo", "Đông Nam Bộ", "Quý 1", "140", "22.5", "34.6", "24", "600000"],
      ["PQ-03", "PQ", "Trạm Nam Phú Quốc", "Vịnh Thái Lan", "Quý 1", "40", "28.2", "32.8", "15", "520000"],
      ["CL-04", "CL", "Trạm Cù Lao Chàm", "Trung Trung Bộ", "Quý 1", "115", "24.1", "34.1", "20", "480000"]
    ]);

    const mainAoa = [
      [
        "Ma_Chuyen",
        "Quy",
        "So_Mau",
        "Chi_So_Hieu_Suat",
        "Ten_Chi_Nhanh (VLOOKUP)",
        "Khu_Vuc (VLOOKUP)",
        "Don_Gia (VLOOKUP)",
        "Chiet_Khau (IF)",
        "Doanh_Thu"
      ]
    ];
    raw.slice(1).forEach((r) => {
      mainAoa.push([r[0], r[4], Number(r[8]), Number(r[6]), "", "", "", "", ""]);
    });

    const lookupAoa = [
      ["Ma_CN", "Ten_Chi_Nhanh", "Khu_Vuc", "Don_Gia"],
      ["NT", "Trạm Vịnh Nha Trang", "Nam Trung Bộ", 450000],
      ["CD", "Trạm Quần đảo Côn Đảo", "Đông Nam Bộ", 600000],
      ["PQ", "Trạm Nam Phú Quốc", "Vịnh Thái Lan", 520000],
      ["CL", "Trạm Cù Lao Chàm", "Trung Trung Bộ", 480000],
      ["LY", "Trạm Đảo Lý Sơn", "Bắc Trung Bộ & Duyên hải", 500000]
    ];

    return {
      id: "wb_th_e02",
      name: "CSE122_TH-E02_DoanhThu",
      styles,
      sheetOrder: ["sh_doanhthu", "sh_danhmuc"],
      sheets: {
        sh_doanhthu: {
          id: "sh_doanhthu",
          name: "DoanhThu",
          rowCount: 35,
          columnCount: 14,
          cellData: aoaToUniverCellData(mainAoa),
          columnData: {
            0: { w: 92 },
            1: { w: 72 },
            2: { w: 78 },
            3: { w: 120 },
            4: { w: 185 },
            5: { w: 155 },
            6: { w: 118 },
            7: { w: 112 },
            8: { w: 125 }
          }
        },
        sh_danhmuc: {
          id: "sh_danhmuc",
          name: "DanhMuc_ChiNhanh",
          rowCount: 20,
          columnCount: 8,
          cellData: aoaToUniverCellData(lookupAoa),
          columnData: {
            0: { w: 78 },
            1: { w: 195 },
            2: { w: 190 },
            3: { w: 110 }
          }
        }
      }
    };
  }

  if (pid === "TH-E03") {
    const raw = await safeLoadCsv("TH-E03_DonHang_Mau.csv", [
      ["Ma_DH", "Ngay_Ban", "Khach_Hang", "Chi_Nhanh", "Ma_SP", "So_Luong_Va_Phi"],
      ["DH-1001", "2026-04-02", "  nguyễn   văn an ", "Hà Nội", "lp-01 ", "2 | 50000 VNĐ"],
      ["DH-1002", "2026-04-03", "TRẦN THỊ bình", "TP. Hồ Chí Minh", "LP-02", "1 | 0 VNĐ"]
    ]);

    const splitIdx = raw.findIndex((r, i) => i > 0 && r[0] === "Ma_SP");
    const dirtyOrders = splitIdx > 0 ? raw.slice(0, splitIdx).filter((r) => r.some((x) => x)) : raw;
    const prodRows =
      splitIdx > 0
        ? raw.slice(splitIdx).map((r) => r.slice(0, 4))
        : [
            ["Ma_SP", "Ten_San_Pham", "Nhom_Hang", "Don_Gia_Niem_Yet"],
            ["LP-01", "Laptop Văn phòng 14 inch", "Máy tính", 14500000],
            ["LP-02", "Laptop Đồ họa 16 inch", "Máy tính", 24000000],
            ["TB-01", "Máy tính bảng 11 inch", "Thiết bị di động", 9800000],
            ["PK-01", "Chuột không dây Silent", "Phụ kiện", 450000],
            ["PK-02", "Màn hình 27 inch 2K", "Màn hình", 6200000]
          ];

    const cleanHeaders = [
      ["Ma_DH", "Ngay_Ban", "Khach_Hang", "Chi_Nhanh", "Ma_SP", "So_Luong", "Phi_Ship", "Ten_San_Pham (XLOOKUP)", "Don_Gia (XLOOKUP)", "Thanh_Tien"]
    ];
    const dynamicAoa = [
      [{ v: "Chi_Nhanh_DuyNhat (UNIQUE)", s: "thp_hdr" }, "", { v: "Lọc chi nhánh:", s: "thp_param" }, { v: "Hà Nội", s: "thp_param" }],
      ["", "", { v: "Ngày mua mới nhất:", s: "thp_param" }, ""]
    ];

    return {
      id: "wb_th_e03",
      name: "CSE122_TH-E03_ERP_XLOOKUP",
      styles,
      sheetOrder: ["sh_dirty", "sh_clean", "sh_sp", "sh_dyn"],
      sheets: {
        sh_dirty: {
          id: "sh_dirty",
          name: "DuLieu_Ban",
          rowCount: 30,
          columnCount: 10,
          cellData: aoaToUniverCellData(dirtyOrders),
          columnData: { 0: { w: 90 }, 1: { w: 100 }, 2: { w: 165 }, 3: { w: 135 }, 4: { w: 80 }, 5: { w: 145 } }
        },
        sh_clean: {
          id: "sh_clean",
          name: "DuLieu_Sach",
          rowCount: 35,
          columnCount: 12,
          cellData: aoaToUniverCellData(cleanHeaders),
          columnData: { 0: { w: 88 }, 1: { w: 98 }, 2: { w: 155 }, 3: { w: 130 }, 4: { w: 78 }, 5: { w: 82 }, 6: { w: 88 }, 7: { w: 185 }, 8: { w: 120 }, 9: { w: 125 } }
        },
        sh_sp: {
          id: "sh_sp",
          name: "tblSanPham",
          rowCount: 20,
          columnCount: 8,
          cellData: aoaToUniverCellData(prodRows),
          columnData: { 0: { w: 82 }, 1: { w: 205 }, 2: { w: 135 }, 3: { w: 135 } }
        },
        sh_dyn: {
          id: "sh_dyn",
          name: "TraCuu_Dong",
          rowCount: 25,
          columnCount: 10,
          cellData: aoaToUniverCellData(dynamicAoa, null),
          columnData: { 0: { w: 180 }, 2: { w: 145 }, 3: { w: 135 } }
        }
      }
    };
  }

  // TH-E04: Power Query Combine Q1+Q2 & KPI Dashboard
  const q1Raw = await safeLoadCsv("TH-E04_ChiNhanh_Q1.csv", [
    ["Ngay", "Chi_Nhanh", "Nhom_Hang", "Doanh_Thu_Tr", "Gia_Von_Tr", "So_Don"],
    ["2026-01-10", "  Hà Nội ", "Máy tính", "180", "135", "12"]
  ]);
  const q2Raw = await safeLoadCsv("TH-E04_ChiNhanh_Q2.csv", [
    ["Ngay", "Chi_Nhanh", "Nhom_Hang", "Doanh_Thu_Tr", "Gia_Von_Tr", "So_Don"],
    ["2026-04-09", " Hà Nội ", "Máy tính", "210", "154", "14"]
  ]);
  const planWide = [
    ["Chi_Nhanh", "T1_2026", "T2_2026", "T3_2026"],
    ["Hà Nội", 170, 155, 210],
    ["TP. Hồ Chí Minh", 230, 140, 270],
    ["Đà Nẵng", 105, 160, 110],
    ["Cần Thơ", 75, 90, 140]
  ];

  return {
    id: "wb_th_e04",
    name: "CSE122_TH-E04_PowerQuery_KPI",
    styles,
    sheetOrder: ["sh_q1", "sh_q2", "sh_plan"],
    sheets: {
      sh_q1: {
        id: "sh_q1",
        name: "Q1_Raw",
        rowCount: 30,
        columnCount: 10,
        cellData: aoaToUniverCellData(q1Raw),
        columnData: { 0: { w: 100 }, 1: { w: 145 }, 2: { w: 135 }, 3: { w: 112 }, 4: { w: 105 }, 5: { w: 80 } }
      },
      sh_q2: {
        id: "sh_q2",
        name: "Q2_Raw",
        rowCount: 25,
        columnCount: 10,
        cellData: aoaToUniverCellData(q2Raw),
        columnData: { 0: { w: 100 }, 1: { w: 145 }, 2: { w: 135 }, 3: { w: 112 }, 4: { w: 105 }, 5: { w: 80 } }
      },
      sh_plan: {
        id: "sh_plan",
        name: "KeHoach_Ngang",
        rowCount: 20,
        columnCount: 8,
        cellData: aoaToUniverCellData(planWide),
        columnData: { 0: { w: 150 }, 1: { w: 95 }, 2: { w: 95 }, 3: { w: 95 } }
      }
    }
  };
}

/**
 * Per-step Driver.js guidance metadata & quick-formula examples (used in Learning Mode).
 */
export const EXCEL_STEP_GUIDES = {
  "TH-E01": [
    {
      target: '[data-guide-id="formula-helper"]',
      title: "Bước 1/5: Tính điểm tổng kết bằng địa chỉ tuyệt đối ($)",
      description:
        "Chọn ô G6 trong lưới Excel và gõ =ROUND(D6*$D$3+E6*$E$3+F6*$F$3,1) rồi nhấn Enter (kéo xuống G17), hoặc bấm nút “Chèn mẫu bước hiện tại” để xem công thức chạy thật và tự chỉnh sửa."
    },
    {
      target: '[data-guide-id="check-formulas"]',
      title: "Bước 2/5: Xét Đạt / Chưa đạt với điều kiện điểm liệt (< 4.0)",
      description:
        "Tại ô H6 gõ =IF(AND(G6>=5,MIN(D6:F6)>=4),\"Đạt\",\"Chưa đạt\"). Lưu ý SV-04 (GK=3.5) và SV-10 (CK=3.8) sẽ bị “Chưa đạt”."
    },
    {
      target: '[data-guide-id="check-formulas"]',
      title: "Bước 3/5: Xếp loại 4 mức & Tính học bổng",
      description:
        "Tại I6 viết hàm IF lồng (Học lại / Giỏi / Khá / Trung bình) và J6 tính học bổng số (2.000.000 / 1.000.000 / 0), rồi bấm “Kiểm tra công thức”."
    },
    {
      target: '[data-guide-id="check-formulas"]',
      title: "Bước 4/5: Thống kê COUNTIF bảng L23:N27",
      description:
        "Tại M23 gõ =COUNTIF($I$6:$I$17,L23) cho 4 mức, M27 gõ =SUM(M23:M26) (= 12) và cột N tính tỷ lệ =M23/$M$27."
    },
    {
      target: '[data-guide-id="export-file"]',
      title: "Bước 5/5: Kiểm lỗi & Xuất tệp Excel (.xlsx)",
      description:
        "Đảm bảo không có lỗi #NAME? / #VALUE! / #N/A trên bảng tính, sau đó bấm “Xuất .xlsx” để tải tệp bảng điểm chuẩn về máy."
    }
  ],
  "TH-E02": [
    {
      target: '[data-guide-id="formula-helper"]',
      title: "Bước 1/5: VLOOKUP liên Sheet từ DanhMuc_ChiNhanh",
      description:
        "Tại ô E2 gõ =IFERROR(VLOOKUP(LEFT(A2,2),DanhMuc_ChiNhanh!$A$2:$D$6,2,0),\"\") (tương tự cột F trả về cột 3, cột G trả về cột 4)."
    },
    {
      target: '[data-guide-id="check-formulas"]',
      title: "Bước 2/5: Hàm IF chiết khấu & Tính Doanh thu",
      description:
        "Tại H2 dùng hàm IF tính chiết khấu theo số mẫu (vd =IF(C2>=25,0.1,IF(C2>=20,0.05,0))) và I2 gõ =C2*G2*(1-H2)."
    },
    {
      target: '[data-guide-id="pivot-drawer-btn"]',
      title: "Bước 3/5: Dựng Pivot Table tổng hợp (BaoCao_Pivot)",
      description:
        "Nhấn nút “Pivot Table Builder” để mở trình dựng Pivot giống Excel, chọn Rows = Chi nhánh, Values = Sum Doanh thu & Average Hiệu suất."
    },
    {
      target: '[data-guide-id="pivot-drawer-btn"]',
      title: "Bước 4/5: Pivot phân tích chéo Chi nhánh × Quý",
      description:
        "Trong Pivot Table Builder, chọn Columns = Quy để tạo bảng chéo Chi nhánh × Quý và bật bộ lọc Slicer theo Quý."
    },
    {
      target: '[data-guide-id="export-file"]',
      title: "Bước 5/5: Xuất tệp báo cáo .xlsx",
      description:
        "Kiểm tra số liệu tổng hợp và bấm “Xuất .xlsx” để hoàn tất bài thực hành TH-E02."
    }
  ],
  "TH-E03": [
    {
      target: '[data-guide-id="erp-clean-btn"]',
      title: "Bước 1/5: Làm sạch dữ liệu bẩn & Loại trùng",
      description:
        "Bấm “Làm sạch ERP (Remove Duplicates + Tách cột)” hoặc tự dùng hàm TRIM/PROPER/UPPER trên Sheet DuLieu_Sach để còn đúng 12 đơn sạch."
    },
    {
      target: '[data-guide-id="formula-helper"]',
      title: "Bước 2/5: Tra cứu XLOOKUP / VLOOKUP từ tblSanPham",
      description:
        "Trên Sheet DuLieu_Sach, dùng XLOOKUP hoặc VLOOKUP tra Ten_San_Pham (H2) và Don_Gia (I2) từ tblSanPham!$A$2:$D$6, rồi tính Thanh_Tien (J2)."
    },
    {
      target: '[data-guide-id="check-formulas"]',
      title: "Bước 3/5: Kiểm tra ràng buộc Data Validation",
      description:
        "Đảm bảo cột Ma_DH không trùng lặp (=COUNTIF($A$2:$A$13,A2)=1) và So_Luong nằm trong khoảng 1–100."
    },
    {
      target: '[data-guide-id="check-formulas"]',
      title: "Bước 4/5: Xác nhận bảo vệ công thức (Protect Sheet)",
      description:
        "Rà soát toàn bộ vùng công thức H2:J13 không bị lỗi #N/A / #VALUE! và bấm “Kiểm tra công thức”."
    },
    {
      target: '[data-guide-id="export-file"]',
      title: "Bước 5/5: Mảng động UNIQUE/FILTER & Xuất .xlsx",
      description:
        "Chuyển sang Sheet TraCuu_Dong, viết công thức =UNIQUE(DuLieu_Sach!D2:D13) và xuất tệp .xlsx."
    }
  ],
  "TH-E04": [
    {
      target: '[data-guide-id="pq-drawer-btn"]',
      title: "Bước 1/5: Power Query Combine Files (Q1)",
      description:
        "Nhấn “Power Query (Gộp & Unpivot)” để làm sạch khoảng trắng, xóa dòng trùng trong Q1_Raw, thêm cột Loi_Nhuan_Tr và xuất sang Sheet Data_Clean."
    },
    {
      target: '[data-guide-id="pq-drawer-btn"]',
      title: "Bước 2/5: Unpivot bảng KeHoach_Ngang",
      description:
        "Trong cửa sổ Power Query, chuyển tab “Unpivot Kế hoạch” để xoay 4 chi nhánh × 3 tháng thành 12 dòng chuẩn (Sheet KeHoach_Unpivot)."
    },
    {
      target: '[data-guide-id="pq-drawer-btn"]',
      title: "Bước 3/5: Tạo Sheet Dashboard KPI 3 tầng",
      description:
        "Dựng Sheet Dashboard với 3 thẻ KPI dùng công thức SUM động trỏ thẳng vào Data_Clean (Doanh thu, Lợi nhuận, Tổng số đơn)."
    },
    {
      target: '[data-guide-id="pq-drawer-btn"]',
      title: "Bước 4/5: Kiểm thử 1-click Refresh All (Gộp thêm Q2)",
      description:
        "Bấm “Refresh All (+ Q2_Raw)” để hợp nhất thêm dữ liệu Quý 2 và xem KPI trên Sheet Dashboard tự động nhảy số."
    },
    {
      target: '[data-guide-id="export-file"]',
      title: "Bước 5/5: Xuất tệp Dashboard .xlsx sạch",
      description:
        "Bấm “Xuất .xlsx” để lưu báo cáo sạch (không dùng macro .xlsm) và hoàn tất bài thực hành."
    }
  ]
};
