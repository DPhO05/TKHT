const dashboards = [
  {
    id: "registration",
    icon: "▤",
    nav: "Đăng ký học tập",
    navSub: "Học phần & tín chỉ",
    eyebrow: "UC 01 · Quản lý học tập",
    title: "Đăng ký học tập",
    description: "Theo dõi tiến độ đăng ký, sức chứa lớp học phần và nhu cầu học tập của sinh viên trong học kỳ.",
    primaryAction: "Mở đợt đăng ký",
    metrics: [
      ["Sinh viên đã đăng ký", "8.492", "+12,4%", "so với học kỳ trước", "♙", "up"],
      ["Lượt đăng ký học phần", "42.680", "+8,7%", "trong đợt hiện tại", "▤", "up"],
      ["Lớp đã đầy", "38", "14,2%", "tổng số lớp mở", "◫", "warn"],
      ["Yêu cầu chờ duyệt", "126", "−6,3%", "cần xử lý hôm nay", "⌛", "up"],
    ],
    chartTitle: "Lượt đăng ký theo ngày",
    chartSub: "So sánh đăng ký mới và lượt điều chỉnh",
    chartLabels: ["02/06", "03/06", "04/06", "05/06", "06/06", "07/06", "08/06", "09/06"],
    chartPrimary: [34, 52, 46, 76, 65, 92, 71, 84],
    chartSecondary: [18, 24, 19, 31, 28, 36, 29, 33],
    sideTitle: "Tỷ lệ theo khối ngành",
    progress: [
      ["Công nghệ thông tin", 92, "2.104 SV", "⌘"],
      ["Kinh tế - Quản trị", 86, "1.876 SV", "▥"],
      ["Ngôn ngữ", 74, "1.204 SV", "A"],
      ["Kỹ thuật", 68, "1.058 SV", "⌬"],
    ],
    tableTitle: "Lớp học phần cần chú ý",
    tableSub: "Cập nhật sức chứa theo thời gian thực",
    columns: ["Học phần", "Giảng viên", "Đã đăng ký", "Sức chứa", "Trạng thái"],
    rows: [
      [["Cơ sở dữ liệu nâng cao", "INT4204 · Nhóm 01", "CSDL"], "TS. Trần Minh", "58 sinh viên", "60", ["Sắp đầy", "pending"]],
      [["Kiến trúc phần mềm", "INT3105 · Nhóm 02", "KTPM"], "ThS. Lê Thu", "45 sinh viên", "45", ["Đã đầy", "danger"]],
      [["Kinh tế vi mô", "ECO2001 · Nhóm 05", "KTVM"], "TS. Vũ Anh", "72 sinh viên", "80", ["Đang mở", "success"]],
      [["Tiếng Anh học thuật", "ENG1103 · Nhóm 03", "TA"], "ThS. Bùi Hà", "28 sinh viên", "35", ["Đang mở", "success"]],
    ],
  },
  {
    id: "tuition",
    icon: "₫",
    nav: "Quản lý học phí",
    navSub: "Công nợ & thanh toán",
    eyebrow: "UC 02 · Tài chính sinh viên",
    title: "Quản lý học phí",
    description: "Tổng hợp công nợ, giao dịch và trạng thái thanh toán được đồng bộ với hệ thống thu phí.",
    primaryAction: "Tạo thông báo thu",
    metrics: [
      ["Tổng phải thu", "24,8 tỷ", "+5,2%", "học kỳ hiện tại", "₫", "up"],
      ["Đã thu", "19,6 tỷ", "79,0%", "tổng phải thu", "✓", "up"],
      ["Công nợ quá hạn", "1,24 tỷ", "−3,8%", "so với tháng trước", "!", "up"],
      ["Giao dịch hôm nay", "386", "+14,1%", "qua cổng thanh toán", "↔", "up"],
    ],
    chartTitle: "Dòng tiền học phí",
    chartSub: "Số tiền đã thu và công nợ phát sinh (triệu đồng)",
    chartLabels: ["T1", "T2", "T3", "T4", "T5", "T6", "T7", "T8"],
    chartPrimary: [42, 58, 76, 55, 88, 72, 96, 84],
    chartSecondary: [20, 28, 33, 26, 31, 29, 24, 18],
    sideTitle: "Kênh thanh toán",
    progress: [
      ["Cổng thanh toán trực tuyến", 72, "14,1 tỷ", "↗"],
      ["Chuyển khoản ngân hàng", 18, "3,5 tỷ", "▣"],
      ["Thanh toán tại quầy", 8, "1,6 tỷ", "₫"],
      ["Miễn giảm học phí", 2, "0,4 tỷ", "%"],
    ],
    tableTitle: "Giao dịch gần đây",
    tableSub: "Đồng bộ từ hệ thống thu phí",
    columns: ["Sinh viên", "Mã giao dịch", "Số tiền", "Thời gian", "Trạng thái"],
    rows: [
      [["Nguyễn Minh Anh", "SV2201045", "NA"], "PAY-260612-4821", "8.450.000 ₫", "10:42 · 12/06", ["Thành công", "success"]],
      [["Trần Gia Huy", "SV2302188", "TH"], "PAY-260612-4819", "6.200.000 ₫", "10:35 · 12/06", ["Đang xử lý", "pending"]],
      [["Lê Phương Thảo", "SV2100876", "LT"], "PAY-260612-4812", "12.750.000 ₫", "09:58 · 12/06", ["Thành công", "success"]],
      [["Phạm Quốc Bảo", "SV2403211", "PB"], "PAY-260612-4805", "4.100.000 ₫", "09:22 · 12/06", ["Thất bại", "danger"]],
    ],
  },
  {
    id: "scores",
    icon: "★",
    nav: "Quản lý điểm số",
    navSub: "Kết quả học tập",
    eyebrow: "UC 03 · Kết quả đào tạo",
    title: "Quản lý điểm số",
    description: "Kiểm soát tiến độ nhập điểm, phân bố kết quả học tập và các yêu cầu phúc khảo của sinh viên.",
    primaryAction: "Nhập bảng điểm",
    metrics: [
      ["Điểm trung bình", "3,18 / 4", "+0,12", "so với học kỳ trước", "★", "up"],
      ["Bảng điểm hoàn tất", "92,6%", "+4,1%", "1.284 lớp học phần", "✓", "up"],
      ["Sinh viên cảnh báo", "284", "3,2%", "tổng sinh viên", "!", "warn"],
      ["Yêu cầu phúc khảo", "47", "18 mới", "trong 7 ngày qua", "?", "warn"],
    ],
    chartTitle: "Phân bố kết quả học tập",
    chartSub: "Tỷ lệ sinh viên theo nhóm điểm",
    chartLabels: ["A+", "A", "B+", "B", "C+", "C", "D", "F"],
    chartPrimary: [28, 54, 78, 94, 71, 48, 24, 12],
    chartSecondary: [22, 48, 69, 86, 76, 54, 29, 15],
    sideTitle: "Tiến độ nhập điểm",
    progress: [
      ["Khoa Công nghệ thông tin", 98, "246/251 lớp", "⌘"],
      ["Khoa Kinh tế", 94, "312/332 lớp", "▥"],
      ["Khoa Ngoại ngữ", 91, "186/204 lớp", "A"],
      ["Khoa Kỹ thuật", 87, "226/260 lớp", "⌬"],
    ],
    tableTitle: "Bảng điểm chờ xác nhận",
    tableSub: "Các lớp vừa được giảng viên gửi lên",
    columns: ["Học phần", "Giảng viên", "Số sinh viên", "Ngày gửi", "Trạng thái"],
    rows: [
      [["Trí tuệ nhân tạo", "INT3401 · Nhóm 01", "AI"], "PGS. Nguyễn Sơn", "62", "12/06/2026", ["Chờ duyệt", "pending"]],
      [["Marketing căn bản", "MKT1102 · Nhóm 04", "MKT"], "TS. Hoàng Linh", "84", "12/06/2026", ["Đã xác nhận", "success"]],
      [["Xác suất thống kê", "MAT2203 · Nhóm 02", "XS"], "ThS. Đỗ Nam", "58", "11/06/2026", ["Cần bổ sung", "danger"]],
      [["Luật kinh tế", "LAW2011 · Nhóm 03", "LAW"], "TS. Lê Hạnh", "76", "11/06/2026", ["Chờ duyệt", "pending"]],
    ],
  },
  {
    id: "schedule",
    icon: "▦",
    nav: "Thời khóa biểu",
    navSub: "Lịch học & phòng học",
    eyebrow: "UC 04 · Điều phối đào tạo",
    title: "Quản lý thời khóa biểu",
    description: "Điều phối lịch học, phòng học và giảng viên; phát hiện nhanh các xung đột trong kế hoạch đào tạo.",
    primaryAction: "Xếp thời khóa biểu",
    metrics: [
      ["Lớp đang vận hành", "1.284", "+86", "so với học kỳ trước", "▦", "up"],
      ["Phòng học sử dụng", "148 / 162", "91,4%", "công suất toàn trường", "▣", "up"],
      ["Xung đột lịch", "12", "−8", "sau lần tối ưu gần nhất", "!", "up"],
      ["Lịch thay đổi", "24", "7 hôm nay", "cần gửi thông báo", "↻", "warn"],
    ],
    chartTitle: "Mức sử dụng phòng học",
    chartSub: "Tỷ lệ sử dụng theo khung giờ trong ngày",
    chartLabels: ["Tiết 1", "Tiết 2", "Tiết 3", "Tiết 4", "Tiết 5", "Tiết 6", "Tiết 7", "Tiết 8"],
    chartPrimary: [75, 91, 96, 88, 62, 84, 78, 55],
    chartSecondary: [54, 66, 72, 69, 48, 62, 58, 39],
    sideTitle: "Công suất theo khu",
    progress: [
      ["Nhà A · Giảng đường", 96, "38/40 phòng", "A"],
      ["Nhà B · Thực hành", 88, "29/33 phòng", "B"],
      ["Nhà C · Phòng máy", 82, "23/28 phòng", "C"],
      ["Nhà D · Đa năng", 64, "16/25 phòng", "D"],
    ],
    tableTitle: "Thay đổi lịch gần nhất",
    tableSub: "Các thay đổi cần thông báo đến sinh viên",
    columns: ["Học phần", "Lịch mới", "Phòng", "Giảng viên", "Trạng thái"],
    rows: [
      [["Lập trình hướng đối tượng", "INT2204 · Nhóm 02", "OOP"], "Thứ 2 · Tiết 1–3", "B305", "ThS. Phạm Long", ["Đã thông báo", "success"]],
      [["Quản trị chiến lược", "BUS3301 · Nhóm 01", "QT"], "Thứ 3 · Tiết 4–6", "A201", "TS. Trần Vân", ["Chờ xác nhận", "pending"]],
      [["Mạng máy tính", "INT2306 · Nhóm 03", "NET"], "Thứ 5 · Tiết 7–9", "C402", "ThS. Vũ Đức", ["Có xung đột", "danger"]],
      [["Kỹ năng giao tiếp", "SKL1002 · Nhóm 06", "KN"], "Thứ 6 · Tiết 1–3", "D108", "ThS. Hà My", ["Đã thông báo", "success"]],
    ],
  },
  {
    id: "graduation",
    icon: "♜",
    nav: "Xét duyệt tốt nghiệp",
    navSub: "Hồ sơ & điều kiện",
    eyebrow: "UC 05 · Tốt nghiệp",
    title: "Đăng ký & xét duyệt tốt nghiệp",
    description: "Theo dõi hồ sơ tốt nghiệp, kiểm tra điều kiện tích lũy và tổ chức quy trình xét duyệt minh bạch.",
    primaryAction: "Mở đợt xét duyệt",
    metrics: [
      ["Hồ sơ đăng ký", "1.246", "+9,8%", "đợt tháng 06/2026", "♜", "up"],
      ["Đủ điều kiện", "1.068", "85,7%", "đã kiểm tra tự động", "✓", "up"],
      ["Cần bổ sung", "126", "10,1%", "hồ sơ còn thiếu", "!", "warn"],
      ["Chờ hội đồng", "52", "4,2%", "sẽ xét ngày 20/06", "⌛", "warn"],
    ],
    chartTitle: "Tiến độ xử lý hồ sơ",
    chartSub: "Số hồ sơ hoàn tất theo từng ngày",
    chartLabels: ["05/06", "06/06", "07/06", "08/06", "09/06", "10/06", "11/06", "12/06"],
    chartPrimary: [26, 38, 52, 64, 57, 81, 89, 96],
    chartSecondary: [18, 22, 31, 28, 25, 34, 29, 21],
    sideTitle: "Điều kiện tốt nghiệp",
    progress: [
      ["Hoàn thành tín chỉ", 94, "1.171 hồ sơ", "▤"],
      ["Chuẩn đầu ra ngoại ngữ", 88, "1.096 hồ sơ", "A"],
      ["Chứng chỉ kỹ năng", 91, "1.134 hồ sơ", "✓"],
      ["Không còn công nợ", 86, "1.072 hồ sơ", "₫"],
    ],
    tableTitle: "Hồ sơ cần xử lý",
    tableSub: "Ưu tiên hồ sơ có thời hạn gần nhất",
    columns: ["Sinh viên", "Ngành học", "Tín chỉ", "Hạn xử lý", "Trạng thái"],
    rows: [
      [["Phan Nhật Minh", "SV2200412", "PM"], "Kỹ thuật phần mềm", "132 / 132", "14/06/2026", ["Đủ điều kiện", "success"]],
      [["Nguyễn Thùy Dương", "SV2101288", "ND"], "Quản trị kinh doanh", "128 / 130", "14/06/2026", ["Thiếu tín chỉ", "danger"]],
      [["Đỗ Anh Khoa", "SV2202094", "DK"], "Hệ thống thông tin", "134 / 132", "15/06/2026", ["Chờ xác minh", "pending"]],
      [["Bùi Khánh Linh", "SV2100871", "BL"], "Ngôn ngữ Anh", "126 / 126", "15/06/2026", ["Đủ điều kiện", "success"]],
    ],
  },
  {
    id: "conduct",
    icon: "◆",
    nav: "Rèn luyện & học bổng",
    navSub: "Đánh giá & khen thưởng",
    eyebrow: "UC 06 · Công tác sinh viên",
    title: "Điểm rèn luyện & học bổng",
    description: "Quản lý kết quả rèn luyện, quỹ học bổng và quy trình xét cấp cho sinh viên theo từng tiêu chí.",
    primaryAction: "Tạo đợt đánh giá",
    metrics: [
      ["Điểm rèn luyện TB", "82,4", "+2,6", "so với kỳ trước", "◆", "up"],
      ["Đã hoàn thành đánh giá", "91,8%", "+7,2%", "8.126 sinh viên", "✓", "up"],
      ["Quỹ học bổng", "6,8 tỷ", "+12,0%", "năm học 2025–2026", "₫", "up"],
      ["Hồ sơ học bổng", "742", "186 mới", "đang trong kỳ xét", "♙", "warn"],
    ],
    chartTitle: "Phân loại điểm rèn luyện",
    chartSub: "Số sinh viên theo mức xếp loại",
    chartLabels: ["Xuất sắc", "Tốt", "Khá", "Trung bình", "Yếu", "Chưa ĐG"],
    chartPrimary: [48, 92, 76, 38, 12, 18],
    chartSecondary: [41, 84, 72, 45, 16, 24],
    sideTitle: "Phân bổ quỹ học bổng",
    progress: [
      ["Khuyến khích học tập", 56, "3,8 tỷ", "★"],
      ["Hỗ trợ hoàn cảnh khó khăn", 24, "1,6 tỷ", "♥"],
      ["Doanh nghiệp tài trợ", 14, "0,95 tỷ", "▣"],
      ["Nghiên cứu khoa học", 6, "0,45 tỷ", "⌘"],
    ],
    tableTitle: "Hồ sơ học bổng nổi bật",
    tableSub: "Xếp theo điểm xét duyệt từ cao xuống thấp",
    columns: ["Sinh viên", "Loại học bổng", "Điểm HT", "Điểm RL", "Trạng thái"],
    rows: [
      [["Vũ Quỳnh Chi", "SV2301092", "VC"], "Khuyến khích học tập", "3,92 / 4", "96", ["Đề xuất duyệt", "success"]],
      [["Hoàng Đức Anh", "SV2203124", "HA"], "Nghiên cứu khoa học", "3,81 / 4", "94", ["Chờ hội đồng", "pending"]],
      [["Trần Mai Phương", "SV2400087", "TP"], "Doanh nghiệp tài trợ", "3,88 / 4", "92", ["Cần bổ sung", "danger"]],
      [["Lê Tuấn Kiệt", "SV2302156", "LK"], "Hỗ trợ khó khăn", "3,62 / 4", "90", ["Đề xuất duyệt", "success"]],
    ],
  },
  {
    id: "enterprise",
    icon: "▥",
    nav: "Liên kết doanh nghiệp",
    navSub: "Đối tác & cơ hội",
    eyebrow: "UC 07 · Hợp tác doanh nghiệp",
    title: "Liên kết doanh nghiệp",
    description: "Kết nối đối tác, quản lý chương trình thực tập và mở rộng cơ hội nghề nghiệp dành cho sinh viên.",
    primaryAction: "Thêm doanh nghiệp",
    metrics: [
      ["Doanh nghiệp đối tác", "186", "+24", "trong năm học này", "▥", "up"],
      ["Vị trí thực tập", "1.420", "+18,6%", "đang mở tuyển", "♙", "up"],
      ["Sinh viên ứng tuyển", "3.284", "+11,2%", "trong 30 ngày", "↗", "up"],
      ["Thỏa thuận sắp hết hạn", "14", "trong 60 ngày", "cần gia hạn", "!", "warn"],
    ],
    chartTitle: "Cơ hội thực tập theo tháng",
    chartSub: "Vị trí mới và số sinh viên được tiếp nhận",
    chartLabels: ["T11", "T12", "T1", "T2", "T3", "T4", "T5", "T6"],
    chartPrimary: [38, 46, 42, 61, 78, 84, 96, 88],
    chartSecondary: [24, 31, 28, 44, 56, 62, 71, 68],
    sideTitle: "Đối tác theo lĩnh vực",
    progress: [
      ["Công nghệ thông tin", 42, "78 doanh nghiệp", "⌘"],
      ["Tài chính - Ngân hàng", 24, "45 doanh nghiệp", "₫"],
      ["Sản xuất - Kỹ thuật", 20, "37 doanh nghiệp", "⌬"],
      ["Dịch vụ - Khác", 14, "26 doanh nghiệp", "▥"],
    ],
    tableTitle: "Chương trình tuyển dụng mới",
    tableSub: "Cơ hội mới nhất từ doanh nghiệp đối tác",
    columns: ["Doanh nghiệp", "Chương trình", "Vị trí", "Hạn đăng ký", "Trạng thái"],
    rows: [
      [["FPT Software", "Đối tác chiến lược", "FPT"], "Fresher Academy 2026", "120", "30/06/2026", ["Đang tuyển", "success"]],
      [["Vietcombank", "Đối tác tài chính", "VCB"], "Thực tập sinh tiềm năng", "45", "25/06/2026", ["Đang tuyển", "success"]],
      [["Samsung R&D", "Đối tác công nghệ", "SR"], "Talent Program 2026", "80", "20/06/2026", ["Sắp đóng", "pending"]],
      [["Shopee Việt Nam", "Đối tác tuyển dụng", "SP"], "Apprentice Program", "35", "18/06/2026", ["Sắp đóng", "danger"]],
    ],
  },
];

const root = document.getElementById("dashboardRoot");
const mainNav = document.getElementById("mainNav");
const sidebar = document.getElementById("sidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");
const globalSearch = document.getElementById("globalSearch");
let activeId = localStorage.getItem("unicore-active-dashboard") || "registration";
let searchTerm = "";
let toastTimer;

function navMarkup() {
  mainNav.innerHTML = dashboards
    .map(
      (item) => `
        <button class="nav-item ${item.id === activeId ? "active" : ""}" data-dashboard="${item.id}">
          <span class="nav-icon">${item.icon}</span>
          <span class="nav-copy">
            <strong>${item.nav}</strong>
            <span>${item.navSub}</span>
          </span>
        </button>
      `,
    )
    .join("");
}

function metricMarkup(metric) {
  const [label, value, trend, note, icon, trendType] = metric;
  return `
    <article class="metric-card">
      <div class="metric-top">
        <span class="metric-label">${label}</span>
        <span class="metric-icon">${icon}</span>
      </div>
      <div class="metric-value">${value}</div>
      <div class="metric-foot">
        <span class="trend ${trendType}">${trend}</span>
        <span>${note}</span>
      </div>
    </article>
  `;
}

function chartMarkup(data) {
  return `
    <div class="chart-wrap">
      <div class="chart">
        ${data.chartPrimary
          .map(
            (value, index) => `
              <div class="bar-group" title="${data.chartLabels[index]}">
                <div class="bar secondary" style="height:${data.chartSecondary[index]}%"></div>
                <div class="bar" style="height:${value}%"></div>
              </div>
            `,
          )
          .join("")}
      </div>
      <div class="chart-labels">
        ${data.chartLabels.map((label) => `<span>${label}</span>`).join("")}
      </div>
      <div class="chart-legend">
        <span class="legend-item"><i class="legend-dot"></i>Kỳ hiện tại</span>
        <span class="legend-item"><i class="legend-dot secondary"></i>Kỳ trước</span>
      </div>
    </div>
  `;
}

function progressMarkup(data) {
  return `
    <div class="progress-list">
      ${data.progress
        .map(
          ([label, value, detail, icon]) => `
            <div class="progress-row">
              <div class="progress-label">
                <span class="progress-label-icon">${icon}</span>
                <span>${label}</span>
              </div>
              <span class="progress-value">${detail}</span>
              <div class="progress-track">
                <div class="progress-fill" style="width:${value}%"></div>
              </div>
            </div>
          `,
        )
        .join("")}
    </div>
  `;
}

function tableCellMarkup(cell, index) {
  if (Array.isArray(cell) && cell.length === 3 && index === 0) {
    return `
      <div class="table-primary">
        <span class="row-avatar">${cell[2]}</span>
        <div>
          <strong>${cell[0]}</strong>
          <span>${cell[1]}</span>
        </div>
      </div>
    `;
  }
  if (Array.isArray(cell) && cell.length === 2) {
    return `<span class="badge ${cell[1]}">${cell[0]}</span>`;
  }
  return cell;
}

function filteredRows(data) {
  if (!searchTerm) return data.rows;
  const normalized = searchTerm.toLocaleLowerCase("vi");
  return data.rows.filter((row) => JSON.stringify(row).toLocaleLowerCase("vi").includes(normalized));
}

function tableMarkup(data) {
  const rows = filteredRows(data);
  return `
    <section class="panel table-panel">
      <div class="panel-head">
        <div>
          <h2 class="panel-title">${data.tableTitle}</h2>
          <p class="panel-subtitle">${searchTerm ? `Kết quả tìm kiếm cho “${escapeHtml(searchTerm)}”` : data.tableSub}</p>
        </div>
        <button class="text-button" data-action="view-all">Xem tất cả →</button>
      </div>
      ${
        rows.length
          ? `<div class="table-scroll">
              <table>
                <thead><tr>${data.columns.map((column) => `<th>${column}</th>`).join("")}</tr></thead>
                <tbody>
                  ${rows
                    .map(
                      (row) =>
                        `<tr>${row.map((cell, index) => `<td>${tableCellMarkup(cell, index)}</td>`).join("")}</tr>`,
                    )
                    .join("")}
                </tbody>
              </table>
            </div>`
          : `<div class="empty-state">Không tìm thấy dữ liệu phù hợp.</div>`
      }
    </section>
  `;
}

function renderDashboard() {
  const data = dashboards.find((item) => item.id === activeId) || dashboards[0];
  root.innerHTML = `
    <header class="page-head">
      <div>
        <div class="eyebrow">${data.eyebrow}</div>
        <h1 class="page-title">${data.title}</h1>
        <p class="page-description">${data.description}</p>
      </div>
      <div class="page-actions">
        <button class="secondary-button" data-action="export">⇩ Xuất báo cáo</button>
        <button class="primary-button" data-action="primary">
          <span class="button-plus">+</span>${data.primaryAction}
        </button>
      </div>
    </header>

    <section class="metric-grid">
      ${data.metrics.map(metricMarkup).join("")}
    </section>

    <section class="dashboard-grid">
      <article class="panel">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">${data.chartTitle}</h2>
            <p class="panel-subtitle">${data.chartSub}</p>
          </div>
          <button class="text-button" data-action="period">8 kỳ gần nhất ⌄</button>
        </div>
        ${chartMarkup(data)}
      </article>
      <article class="panel">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">${data.sideTitle}</h2>
            <p class="panel-subtitle">Dữ liệu cập nhật đến 12/06/2026</p>
          </div>
          <button class="text-button" data-action="detail">Chi tiết</button>
        </div>
        ${progressMarkup(data)}
      </article>
    </section>

    ${tableMarkup(data)}
  `;

  bindDashboardActions(data);
}

function bindDashboardActions(data) {
  root.querySelectorAll("[data-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.dataset.action;
      const messages = {
        primary: `Đã mở chức năng: ${data.primaryAction}`,
        export: `Đang chuẩn bị báo cáo ${data.title.toLocaleLowerCase("vi")}`,
        period: "Đã cập nhật phạm vi dữ liệu 8 kỳ gần nhất",
        detail: `Đang mở chi tiết ${data.sideTitle.toLocaleLowerCase("vi")}`,
        "view-all": `Đang hiển thị toàn bộ ${data.tableTitle.toLocaleLowerCase("vi")}`,
      };
      showToast(messages[action]);
    });
  });
}

function setActiveDashboard(id) {
  activeId = id;
  searchTerm = "";
  globalSearch.value = "";
  localStorage.setItem("unicore-active-dashboard", id);
  navMarkup();
  renderDashboard();
  closeSidebar();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showToast(message) {
  const toast = document.getElementById("toast");
  document.getElementById("toastMessage").textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function closeSidebar() {
  sidebar.classList.remove("open");
  sidebarOverlay.classList.remove("show");
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" };
    return entities[character];
  });
}

mainNav.addEventListener("click", (event) => {
  const button = event.target.closest("[data-dashboard]");
  if (button) setActiveDashboard(button.dataset.dashboard);
});

document.getElementById("menuButton").addEventListener("click", () => {
  sidebar.classList.add("open");
  sidebarOverlay.classList.add("show");
});

document.getElementById("sidebarClose").addEventListener("click", closeSidebar);
sidebarOverlay.addEventListener("click", closeSidebar);

globalSearch.addEventListener("input", (event) => {
  searchTerm = event.target.value.trim();
  renderDashboard();
});

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    globalSearch.focus();
  }
  if (event.key === "Escape") {
    globalSearch.blur();
    closeSidebar();
  }
});

navMarkup();
renderDashboard();
