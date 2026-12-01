const form = document.querySelector("#birth-form");
const fields = form.elements;
const status = document.querySelector("#status");
const result = document.querySelector("#result-content");
const title = document.querySelector("#result-title");
const subtitle = document.querySelector("#result-subtitle");
const download = document.querySelector("#export");
const mode = document.querySelector("#mode");
const submit = form.querySelector(".primary");
const branches = "子丑寅卯辰巳午未申酉戌亥";
const chartPositions = ["4 / 3", "4 / 2", "4 / 1", "3 / 1", "2 / 1", "1 / 1",
  "1 / 2", "1 / 3", "1 / 4", "2 / 4", "3 / 4", "4 / 4"];
const palaceNames = {
  命宫: ["Mệnh", "Tính cách và cách hành động"], 兄弟: ["Huynh Đệ", "Quan hệ anh chị em"],
  夫妻: ["Phu Thê", "Tình cảm và quan hệ đôi lứa"], 子女: ["Tử Tức", "Con cái và quan hệ với thế hệ sau"],
  财帛: ["Tài Bạch", "Cách tạo và quản lý nguồn lực"], 疾厄: ["Tật Ách", "Thói quen sinh hoạt và cách ứng phó với áp lực"],
  迁移: ["Thiên Di", "Môi trường bên ngoài và sự dịch chuyển"], 交友: ["Nô Bộc", "Bạn bè, đồng nghiệp và cộng sự"],
  官禄: ["Quan Lộc", "Công việc và vai trò nghề nghiệp"], 田宅: ["Điền Trạch", "Nhà cửa và môi trường sống"],
  福德: ["Phúc Đức", "Đời sống tinh thần"], 父母: ["Phụ Mẫu", "Quan hệ với cha mẹ và người đi trước"],
};
const stars = {
  紫微: "Tử Vi", 天机: "Thiên Cơ", 太阳: "Thái Dương", 武曲: "Vũ Khúc", 天同: "Thiên Đồng",
  廉贞: "Liêm Trinh", 天府: "Thiên Phủ", 太阴: "Thái Âm", 贪狼: "Tham Lang", 巨门: "Cự Môn",
  天相: "Thiên Tướng", 天梁: "Thiên Lương", 七杀: "Thất Sát", 破军: "Phá Quân", 文昌: "Văn Xương",
  文曲: "Văn Khúc", 左辅: "Tả Phù", 右弼: "Hữu Bật", 天魁: "Thiên Khôi", 天钺: "Thiên Việt",
  禄存: "Lộc Tồn", 擎羊: "Kình Dương", 陀罗: "Đà La", 火星: "Hỏa Tinh", 铃星: "Linh Tinh",
  地空: "Địa Không", 地劫: "Địa Kiếp", 天马: "Thiên Mã", 天刑: "Thiên Hình", 天姚: "Thiên Diêu",
  红鸾: "Hồng Loan", 天喜: "Thiên Hỷ", 天哭: "Thiên Khốc", 天虚: "Thiên Hư",
};
const associations = {
  紫微: "điều phối và trách nhiệm", 天机: "tính toán và thích nghi", 太阳: "sự chủ động và đóng góp",
  武曲: "kỷ luật và quản lý nguồn lực", 天同: "hòa hợp và sự thoải mái", 廉贞: "nguyên tắc và ranh giới",
  天府: "gìn giữ và tổ chức nguồn lực", 太阴: "quan sát và tích lũy", 贪狼: "giao tiếp và khám phá",
  巨门: "tranh luận và phân tích", 天相: "cân bằng và phối hợp", 天梁: "bảo trợ và nguyên tắc",
  七杀: "quyết đoán và ứng phó thử thách", 破军: "thay đổi và tái cấu trúc",
};
const everydayExamples = {
  紫微: "Gom ý kiến, phân công và đứng ra chịu trách nhiệm cho quyết định chung.",
  天机: "So sánh vài phương án và đổi cách làm khi có thông tin mới.",
  太阳: "Chủ động nhận phần việc cần người đứng ra hoặc chia sẻ điều mình biết.",
  武曲: "Đặt tiêu chí rõ ràng và theo dõi tiến độ hoặc nguồn lực bằng số liệu.",
  天同: "Tạo không khí dễ chịu để mọi người có thể trao đổi thẳng thắn.",
  廉贞: "Thống nhất trước nguyên tắc và giới hạn khi một việc có nhiều bên liên quan.",
  天府: "Sắp xếp nguồn lực để dùng ổn định, đồng thời giữ một phần dự phòng.",
  太阴: "Dành thời gian quan sát và chuẩn bị trước khi quyết định.",
  贪狼: "Tìm hiểu lựa chọn mới qua gặp gỡ, trao đổi và thử nghiệm.",
  巨门: "Đặt câu hỏi và kiểm tra cách hiểu khi các bên diễn đạt khác nhau.",
  天相: "Làm rõ nhu cầu của các bên để tìm phương án có thể cùng thực hiện.",
  天梁: "Chia sẻ kinh nghiệm và giúp người khác hiểu nguyên tắc trước khi tự làm.",
  七杀: "Chọn việc cần xử lý trước và ra quyết định khi thời gian hạn chế.",
  破军: "Xem phần nào của cách làm cũ cần bỏ hoặc thay để đáp ứng tình hình mới.",
};
const readingTopics = {
  命宫: ["Tính cách và cách hành động", "Khi gặp việc khó, cách phản ứng nào thường giúp bạn xử lý tốt vấn đề?"],
  兄弟: ["Quan hệ anh chị em", "Trong gia đình, khi nào bạn thấy dễ nhờ anh chị em hỗ trợ, và điều gì giúp hai bên hiểu nhau hơn?"],
  夫妻: ["Tình cảm và đời sống đôi lứa", "Khi hai người có kỳ vọng khác nhau, bạn thường nói rõ nhu cầu của mình bằng cách nào?"],
  子女: ["Con cái và thế hệ sau", "Khi hướng dẫn người trẻ, bạn cân bằng giữa việc hỗ trợ và để họ tự quyết như thế nào?"],
  财帛: ["Tiền bạc và nguồn lực", "Cách kiếm tiền, chi tiêu hoặc tích lũy nào đang phù hợp nhất với mục tiêu thực tế của bạn?"],
  疾厄: ["Sinh hoạt, nghỉ ngơi và áp lực", "Dấu hiệu nào giúp bạn nhận ra mình cần nghỉ ngơi hoặc điều chỉnh nhịp sinh hoạt?"],
  迁移: ["Thích nghi với môi trường mới", "Khi bước vào môi trường lạ, điều gì giúp bạn bắt nhịp và phát huy sở trường?"],
  交友: ["Bạn bè, đồng nghiệp và cộng sự", "Khi làm việc cùng người khác, bạn cần thỏa thuận rõ điều gì để việc phối hợp thuận lợi?"],
  官禄: ["Công việc và vai trò nghề nghiệp", "Trong những công việc từng làm tốt, bạn thường đảm nhận vai trò gì và muốn phát triển kỹ năng nào?"],
  田宅: ["Nhà cửa và môi trường sống", "Những điều gì trong không gian sống giúp bạn thấy ổn định và thoải mái?"],
  福德: ["Đời sống tinh thần", "Hoạt động hoặc thói quen nào thực sự giúp bạn lấy lại cân bằng sau giai đoạn bận rộn?"],
  父母: ["Cha mẹ và người đi trước", "Bạn đã học được cách ứng xử nào từ gia đình hoặc người hướng dẫn mà mình muốn tiếp tục phát huy?"],
};
const transformationThemes = {
  化禄: "cơ hội hoặc điều kiện thuận lợi",
  化权: "sự chủ động và trách nhiệm",
  化科: "học hỏi, ghi nhận hoặc hỗ trợ",
  化忌: "điều dễ vướng mắc cần xem xét kỹ",
};
const brightness = { 庙: "Miếu", 旺: "Vượng", 得地: "Đắc địa", 利: "Lợi", 平: "Bình", 不得地: "Bất đắc địa", 落陷: "Hãm" };
const transformations = { 化禄: "Hóa Lộc", 化权: "Hóa Quyền", 化科: "Hóa Khoa", 化忌: "Hóa Kỵ" };
const elements = { 水二局: "Thủy Nhị Cục", 木三局: "Mộc Tam Cục", 金四局: "Kim Tứ Cục", 土五局: "Thổ Ngũ Cục", 火六局: "Hỏa Lục Cục" };
const characters = Object.fromEntries(Array.from("甲乙丙丁戊己庚辛壬癸子丑寅卯辰巳午未申酉戌亥").map((character, index) => [
  character, "Giáp Ất Bính Đinh Mậu Kỷ Canh Tân Nhâm Quý Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi".split(" ")[index],
]));
const canChi = (value) => Array.from(value).map((character) => characters[character] ?? (character === "时" ? "" : character)).filter(Boolean).join(" ");
const palace = (key) => palaceNames[key][0];
const span = ({ start_age, end_age }) => `${start_age}–${end_age} tuổi mụ`;
const dateVi = (value) => value.split("-").reverse().join("/");
let activeRequest;
let current;
let sample = false;
let chartWorker;
let requestSequence = 0;
const browserEngine = document.documentElement.dataset.chartEngine === "browser";

function node(tag, content, className) {
  const element = document.createElement(tag);
  if (content) element.textContent = content;
  if (className) element.className = className;
  return element;
}

function list(items) {
  const element = node("ul");
  element.append(...items.map((item) => node("li", item)));
  return element;
}

function block(heading, className = "") {
  const element = node("section", "", `block ${className}`);
  element.append(node("h3", heading));
  return element;
}

function starLine(star) {
  return [stars[star.name], brightness[star.brightness], transformations[star.sihua]].filter(Boolean).join(" · ");
}

function transformationList(items) {
  return list(items.map((item) => `${transformations[item.type]} · ${stars[item.star]} tại cung ${palace(item.palace)}`));
}

function relatedPalaces(selected, chart) {
  const index = branches.indexOf(selected.branch);
  return [4, 8, 6].map((offset) => chart.palaces.find((item) => item.branch === branches[(index + offset) % 12]));
}

function starThemes(palaceData) {
  return palaceData.major_stars.map(({ name }) => `${stars[name]} gợi về ${associations[name]}`).join(", còn ");
}

function plainPalace(selected, chart) {
  if (selected.major_stars.length) {
    return `Theo cách đọc Tử Vi, ${starThemes(selected)}. Có thể đối chiếu các chủ đề này với trải nghiệm của bạn trong lĩnh vực của cung.`;
  }
  const [first, second, opposite] = relatedPalaces(selected, chart);
  return `Cung này thuộc nhóm vô chính diệu, nghĩa là ô cung thiếu sao chính. Hãy đọc cùng cung ${palace(opposite.name)} ở phía đối diện${opposite.major_stars.length ? `, nơi ${starThemes(opposite)}` : ""}, và hai cung tam hợp là ${palace(first.name)} và ${palace(second.name)}.`;
}

function renderPalace(panel, selected, chart) {
  const related = relatedPalaces(selected, chart);
  panel.replaceChildren(
    node("h3", `Cung ${palace(selected.name)} · ${canChi(selected.ganzhi)}`),
    node("p", palaceNames[selected.name][1]),
    list([
      `Chính tinh · ${selected.major_stars.map(starLine).join(", ") || "Vô chính diệu"}`,
      `Phụ tinh · ${selected.minor_stars.map(starLine).concat(selected.adjective_stars.map((name) => stars[name])).join(", ") || "Không có trong kết quả tính"}`,
      `Tam hợp · ${palace(related[0].name)} và ${palace(related[1].name)}`,
      `Đối cung · ${palace(related[2].name)}`,
      `Đại hạn · ${span(selected.decadal)}`,
    ]),
  );
  panel.append(node("p", plainPalace(selected, chart)));
}

function renderReading({ chart, horoscope }) {
  const reading = node("div", "", "reading");
  reading.id = "plain-result";
  const overview = block("Bắt đầu từ Mệnh và Thân", "reading-intro");
  const self = chart.palaces.find(({ name }) => name === "命宫");
  const body = chart.palaces.find(({ is_shen_gong }) => is_shen_gong);
  overview.append(
    node("p", "Trong Tử Vi, cung Mệnh dùng để đọc tính cách và cách hành động. Vị trí Thân cho biết cung nào cần đọc thêm khi xem cách những nét đó thể hiện trong đời sống."),
    node("p", `Cung Mệnh nói về tính cách và cách hành động. ${plainPalace(self, chart)}`),
    node("p", body === self
      ? "Thân nằm cùng cung Mệnh, nên phần tổng quan đọc cả hai qua cung Mệnh."
      : `Thân nằm tại cung ${palace(body.name)}, liên quan đến chủ đề ${readingTopics[body.name][0].toLocaleLowerCase("vi")}. Xem phần giải nghĩa cung này bên dưới.`),
  );
  reading.append(overview);

  if (horoscope) {
    const timeReading = block(`Cách đọc năm ${horoscope.query_lunar_year}`);
    const yearTopic = readingTopics[horoscope.yearly.ming_on_natal_palace][0].toLocaleLowerCase("vi");
    if (horoscope.decadal) {
      const { natal_palace } = horoscope.decadal;
      const periodTopic = readingTopics[natal_palace][0].toLocaleLowerCase("vi");
      timeReading.append(node("p", `Đại hạn là khoảng 10 năm tính theo tuổi mụ. Năm đang xem nằm trong khoảng ${span(horoscope.decadal)}, ứng với cung ${palace(natal_palace)}. Có thể dùng chủ đề ${periodTopic} để đọc bối cảnh của giai đoạn này.`));
    }
    timeReading.append(node("p", `Lưu niên là phần đọc theo từng năm âm lịch. Năm này có Mệnh lưu niên tại cung ${palace(horoscope.yearly.ming_on_natal_palace)} của lá số gốc, gợi xem thêm về ${yearTopic}.`));
    reading.append(timeReading);
  }

  const topics = block("Giải nghĩa từng cung", "reading-topics");
  topics.append(node("p", "Mở chủ đề bạn quan tâm. Mỗi mục có phần diễn giải, câu hỏi để tự đối chiếu và dữ liệu dùng để đọc."));
  const glossary = node("details", "", "evidence");
  glossary.append(node("summary", "Giải thích các từ thường gặp"), list([
    "Chính tinh là sao chính dùng để bắt đầu đọc một cung.",
    "Tam hợp là hai cung đọc cùng cung đang xem. Đối cung là cung nằm ngay phía đối diện trên sơ đồ.",
    "Tứ hóa gồm bốn cách đọc sao là Lộc, Quyền, Khoa và Kỵ. Bản mệnh tính từ năm sinh, đại hạn tính theo giai đoạn và lưu niên tính theo năm đang xem.",
  ]));
  topics.append(glossary);
  const layers = [
    ["Bản mệnh", chart.year_sihua],
    ["Đại hạn", horoscope?.decadal?.sihua ?? []],
    [`Lưu niên ${horoscope?.query_lunar_year ?? ""}`, horoscope?.yearly.sihua ?? []],
  ];
  for (const selected of chart.palaces) {
    const [topic, question] = readingTopics[selected.name];
    const details = node("details", "", "reading-topic");
    const summary = node("summary");
    summary.append(node("span", topic), node("small", `Cung ${palace(selected.name)}`));
    const content = node("div", "", "reading-text");
    const hints = layers.flatMap(([layer, items]) => items.filter(({ palace: key }) => key === selected.name)
      .map((item) => `${layer} · ${stars[item.star]} ${transformations[item.type]} gợi chú ý đến ${transformationThemes[item.type]}.`));
    const [first, second, opposite] = relatedPalaces(selected, chart);
    const evidence = node("details", "", "evidence");
    evidence.append(node("summary", "Dữ liệu trên lá số"), list([
      `Chính tinh · ${selected.major_stars.map(starLine).join(", ") || "Vô chính diệu"}`,
      `Cung đọc cùng · ${palace(first.name)}, ${palace(second.name)} (tam hợp) và ${palace(opposite.name)} (đối cung)`,
    ]));
    content.append(node("p", plainPalace(selected, chart)));
    if (selected.major_stars.length) {
      content.append(node("p", "Ví dụ để hình dung ý nghĩa của sao trong đời sống"), list(
        selected.major_stars.map(({ name }) => `${stars[name]} · ${everydayExamples[name]}`),
      ));
    }
    if (hints.length) content.append(list(hints));
    content.append(node("p", question, "reflection"), evidence);
    details.append(summary, content);
    details.open = selected === self;
    topics.append(details);
  }
  reading.append(topics);
  return reading;
}

function resultViews(reading, technical) {
  const controls = node("div", "", "result-views");
  controls.setAttribute("role", "group");
  controls.setAttribute("aria-label", "Cách xem kết quả");
  const buttons = [[reading, "Đọc dễ hiểu"], [technical, "Xem lá số 12 cung"]].map(([view, label]) => {
    const button = node("button", label, "secondary");
    button.type = "button";
    button.setAttribute("aria-controls", view.id);
    button.setAttribute("aria-pressed", String(view === reading));
    button.addEventListener("click", () => {
      reading.hidden = view !== reading;
      technical.hidden = view !== technical;
      buttons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
    });
    return button;
  });
  controls.append(...buttons);
  technical.hidden = true;
  return controls;
}

function render(data, profile) {
  const { chart, calendar, normalized_input: input, horoscope } = data;
  title.textContent = "Kết quả lá số";
  subtitle.textContent = `${profile.name || "Hồ sơ cá nhân"} · ${profile.gender === "male" ? "Nam" : "Nữ"} · Giờ ${canChi(calendar.hour_branch)}`;
  const grid = node("div", "", "chart");
  const center = node("div", "", "chart-center");
  const centerText = node("div");
  const icon = node("div", "✧", "symbol");
  icon.setAttribute("aria-hidden", "true");
  const lunarDate = `${calendar.lunar_day}/${calendar.lunar_month}/${calendar.lunar_year}${calendar.is_leap_month ? " (nhuận)" : ""}`;
  centerText.append(icon, node("strong", elements[chart.wuxing_ju.name]),
    node("p", `Năm ${canChi(calendar.year_ganzhi)} · Âm lịch ${lunarDate}`),
    node("p", `Mệnh tại ${canChi(chart.ming_gong.branch)} · Thân cư ${palace(chart.shen_gong.palace)}`),
    node("p", `Mệnh chủ ${stars[chart.ming_zhu]} · Thân chủ ${stars[chart.shen_zhu]}`));
  center.append(centerText);
  grid.append(center);

  const blocks = node("div", "", "blocks");
  const detail = block("Chi tiết cung");
  detail.id = "chi-tiet-cung";
  detail.setAttribute("aria-live", "polite");
  const buttons = chart.palaces.map((item) => {
    const button = node("button", "", "cell");
    const top = node("span", "", "cell-top");
    top.append(node("strong", palace(item.name) + (item.is_shen_gong ? " · Thân" : ""), "cell-name"),
      node("span", canChi(item.ganzhi), "cell-branch"));
    const major = item.major_stars.map((star) => stars[star.name]).join(" · ");
    button.type = "button";
    button.style.gridArea = chartPositions[branches.indexOf(item.branch)];
    button.setAttribute("aria-controls", detail.id);
    button.setAttribute("aria-pressed", String(item.name === "命宫"));
    button.append(top, node("span", major || "Vô chính diệu", `cell-main ${major ? "" : "missing"}`),
      node("span", span(item.decadal), "cell-foot"));
    button.addEventListener("click", () => {
      buttons.forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
      renderPalace(detail, item, chart);
    });
    return button;
  });
  grid.append(...buttons);
  renderPalace(detail, chart.palaces[0], chart);
  blocks.append(detail);

  const natal = block("Tứ hóa bản mệnh");
  natal.append(transformationList(chart.year_sihua));
  blocks.append(natal);
  if (horoscope) {
    const cycles = block(`Đại hạn và lưu niên ${horoscope.query_lunar_year}`);
    const cycle = horoscope.decadal;
    cycles.append(node("p", cycle
      ? `Đại hạn tại cung ${palace(cycle.natal_palace)} · ${span(cycle)}`
      : "Tuổi mụ của năm xem nằm ngoài các khoảng đại hạn đã tính."));
    if (cycle) cycles.append(transformationList(cycle.sihua));
    cycles.append(node("p", `Lưu niên ${canChi(horoscope.yearly.ganzhi)} · ${horoscope.nominal_age} tuổi mụ · Mệnh lưu niên tại cung ${palace(horoscope.yearly.ming_on_natal_palace)} của bản mệnh.`),
      transformationList(horoscope.yearly.sihua));
    const yearly = node("details");
    yearly.append(node("summary", "Đối chiếu 12 cung lưu niên"), list(horoscope.yearly.palaces.map((item) =>
      `${palace(item.name)} tại ${canChi(item.branch)} · Cung ${palace(item.natal_palace)} của bản mệnh`)));
    cycles.append(yearly);
    blocks.append(cycles);
  }

  const rules = block("Dữ liệu và quy tắc đã dùng");
  const [civilDate, civilTime] = input.civil_solar_datetime.split(" ");
  const solar = input.true_solar_time;
  rules.append(list([
    `Giờ sinh đồng hồ · ${dateVi(civilDate)} lúc ${civilTime} · ${profile.timezone}`,
    `Ngày dương dùng lập lá số · ${dateVi(calendar.chart_solar_date)}`,
    solar ? `Giờ mặt trời thực · ${solar.true_solar_datetime} · Kinh độ ${solar.longitude}°` : "Dùng giờ đồng hồ tại nơi sinh.",
    `Từ 23:00 · ${input.late_zi_rule === "next_day" ? "Tính sang ngày hôm sau" : "Giữ nguyên ngày sinh"}`,
    `Tháng nhuận · ${{ split_15: "Ngày 1–15 theo tháng hiện tại, từ ngày 16 theo tháng sau", current: "Theo tháng hiện tại", next: "Theo tháng sau" }[input.leap_month_rule]}${calendar.is_leap_month ? ` · Tháng dùng an sao ${calendar.chart_month}` : ""}`,
    `Đại hạn · ${chart.decadal_direction === "顺行" ? "Thuận hành" : "Nghịch hành"} · Tính theo tuổi mụ`,
    "Tam Hợp · Đổi năm vào mùng 1 tháng Giêng theo lịch của thư viện lunar_python.",
  ]));
  blocks.append(rules);
  const reading = renderReading(data);
  const technical = node("div");
  technical.id = "technical-result";
  technical.append(grid, blocks);
  result.replaceChildren(resultViews(reading, technical), reading, technical);
  if (data.warnings.length) {
    const notes = block("Thông tin cần đối chiếu", "warning");
    notes.append(list(data.warnings.map((warning) => {
      if (warning.startsWith("出生时间距")) return "Giờ sinh cách ranh giới giữa hai giờ địa chi tối đa 15 phút. Có thể lập hai lá số theo hai giờ liền kề nếu giờ sinh chưa chắc chắn.";
      if (warning.startsWith("出生于 23")) return "Quy tắc giờ Tý đã chuyển ngày dùng để lập lá số sang ngày hôm sau.";
      if (warning.startsWith("出生于农历闰")) return `Ngày sinh âm lịch thuộc tháng nhuận. App dùng tháng ${calendar.chart_month} để an sao.`;
      return "Giờ địa phương có thay đổi do giờ mùa hè hoặc điều chỉnh đồng hồ. Hãy kiểm tra giờ sinh gốc và múi giờ nơi sinh.";
    })));
    const originals = node("details");
    originals.append(node("summary", "Thông báo gốc của bộ tính"), list(data.warnings));
    notes.append(originals);
    result.prepend(notes);
  }
}

function synchronizeFields() {
  const lunar = fields.calendar.value === "lunar";
  const birthDate = fields.birthDate;
  if (birthDate.type !== (lunar ? "text" : "date")) {
    const previous = birthDate.value;
    birthDate.type = lunar ? "text" : "date";
    birthDate.value = previous;
  }
  birthDate.placeholder = lunar ? "YYYY-MM-DD" : "";
  birthDate.pattern = lunar ? "[0-9]{4}-[0-9]{2}-[0-9]{2}" : "";
  document.querySelector("#leap").hidden = !lunar;
  document.querySelector("#longitude").hidden = !fields.trueSolar.checked;
  fields.longitude.required = fields.trueSolar.checked;
  fields.longitude.disabled = !fields.trueSolar.checked;
}

function setStatus(message, error = false) {
  status.textContent = message;
  status.classList.toggle("error", error);
}

async function requestChart(input, signal) {
  if (!browserEngine) {
    const response = await fetch("/api/chart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
      signal,
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Không thể lập lá số. Kiểm tra thông tin và thử lại.");
    return data;
  }

  const worker = chartWorker ??= new Worker("./chart-worker.js");
  const id = ++requestSequence;
  return new Promise((resolve, reject) => {
    const listeners = new AbortController();
    const finish = () => {
      clearTimeout(timeout);
      listeners.abort();
    };
    const startupFailed = () => {
      worker.terminate();
      chartWorker = undefined;
      finish();
      reject(new Error("Bộ tính chưa tải được. Kiểm tra kết nối Internet rồi bấm Lập lá số để thử lại."));
    };
    const timeout = window.setTimeout(startupFailed, 60000);
    const options = { signal: listeners.signal };
    signal.addEventListener("abort", () => {
      finish();
      reject(signal.reason);
    }, options);
    worker.addEventListener("error", startupFailed, options);
    worker.addEventListener("message", ({ data }) => {
      if (data.id !== id) return;
      finish();
      if (data.error) reject(new Error(data.error));
      else resolve(data.chart);
    }, options);
    worker.postMessage({ id, input });
  });
}

async function calculate(focusTitle = false) {
  activeRequest?.abort();
  const request = new AbortController();
  activeRequest = request;
  submit.disabled = true;
  download.disabled = true;
  setStatus(browserEngine && !chartWorker ? "Đang tải bộ tính để lập lá số trong trình duyệt…" : "Đang lập lá số…");
  const { displayName, ...input } = Object.fromEntries(new FormData(form));
  try {
    const data = await requestChart(
      { ...input, trueSolar: fields.trueSolar.checked, leapMonth: fields.leapMonth.checked },
      request.signal,
    );
    current = data;
    render(data, { name: displayName.trim(), gender: input.gender, timezone: input.timezone.trim() });
    download.disabled = false;
    setStatus("Đã lập lá số.");
    if (focusTitle) title.focus();
  } catch (error) {
    if (request.signal.aborted) return;
    const network = error instanceof TypeError || error instanceof SyntaxError;
    setStatus(network ? "Không kết nối được với app. Kiểm tra cửa sổ chạy app và thử lại." : error.message, true);
  } finally {
    if (activeRequest === request) {
      activeRequest = undefined;
      submit.disabled = false;
    }
  }
}

function reset() {
  activeRequest?.abort();
  activeRequest = undefined;
  current = undefined;
  submit.disabled = false;
  download.disabled = true;
  form.reset();
  synchronizeFields();
  subtitle.textContent = "";
  result.replaceChildren(node("p", "Điền thông tin sinh hoặc dùng hồ sơ mẫu để lập lá số.", "empty"));
  setStatus("");
}

function loadSample(focusTitle) {
  reset();
  sample = true;
  fields.displayName.value = "Minh Anh (hồ sơ mẫu)";
  fields.gender.value = "female";
  fields.birthDate.value = "1990-05-15";
  fields.birthTime.value = "14:30";
  fields.queryYear.value = "2026";
  mode.textContent = "Đang dùng dữ liệu minh họa.";
  return calculate(focusTitle);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  calculate(true);
});
form.addEventListener("input", () => {
  synchronizeFields();
  if (sample) {
    sample = false;
    if (fields.displayName.value === "Minh Anh (hồ sơ mẫu)") fields.displayName.value = "";
  }
  if (mode.textContent) mode.textContent = "Các trường chưa sửa vẫn giữ dữ liệu mẫu. Chọn Xóa thông tin để nhập từ đầu.";
  activeRequest?.abort();
  activeRequest = undefined;
  submit.disabled = false;
  download.disabled = true;
  setStatus(current ? "Thông tin đã thay đổi. Bấm Lập lá số để cập nhật kết quả." : "");
});
document.querySelector("#sample").addEventListener("click", () => loadSample(true));
document.querySelector("#clear").addEventListener("click", () => {
  reset();
  sample = false;
  mode.textContent = "";
  fields.displayName.focus();
});
function openLinkedGuide() {
  const guide = document.getElementById(location.hash.slice(1));
  if (guide?.matches(".reading-guide")) guide.open = true;
}
document.querySelectorAll(".top-nav a").forEach((link) => link.addEventListener("click", () => {
  document.getElementById(link.hash.slice(1)).open = true;
}));
window.addEventListener("hashchange", openLinkedGuide);
openLinkedGuide();
download.addEventListener("click", () => {
  if (!current) return;
  const url = URL.createObjectURL(new Blob([JSON.stringify(current, null, 2)], { type: "application/json" }));
  const link = node("a");
  link.href = url;
  link.download = "la-so-tu-vi.json";
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
});

loadSample(false);
