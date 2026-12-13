const form = document.querySelector("#birth-form");
const fields = form.elements;
const birthControls = form.querySelector("#birth-controls");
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
// Original explanatory writing; this layer reads the chart but never changes it.
const principalReading = {
  紫微: ["khả năng đứng ra sắp xếp công việc chung và chịu trách nhiệm về quyết định", "Chủ động điều phối có ích, nhưng ôm hết việc dễ khiến người khác ít có cơ hội góp ý."],
  天机: ["sự nhanh nhạy khi cân nhắc nhiều phương án và điều chỉnh theo hoàn cảnh", "Nhiều phương án có thể làm chậm quyết định; thử đặt tiêu chí và thời điểm chốt."],
  太阳: ["xu hướng chủ động chia sẻ thông tin và đứng ra khi tập thể cần một đầu mối", "Sẵn sàng giúp người khác không đồng nghĩa với việc phải nhận mọi lời nhờ."],
  武曲: ["lối làm việc thực tế, coi trọng kỷ luật và kết quả có thể kiểm tra", "Số liệu giúp nhìn rõ kết quả, nhưng không thay được việc lắng nghe hoàn cảnh cụ thể."],
  天同: ["cách tạo thiện cảm và giữ nhịp hợp tác nhẹ nhàng", "Mong giữ hòa khí có thể khiến chuyện khó bị trì hoãn; nói sớm và cụ thể thường có ích hơn."],
  廉贞: ["sự chú ý đến quy tắc, giới hạn và cách phân định trách nhiệm", "Khi cần giữ nguyên tắc, vẫn nên phân biệt đâu là giới hạn thật sự, đâu chỉ là thói quen."],
  天府: ["khả năng giữ nếp, tổ chức và dành phần dự phòng cho việc dài hơi", "Giữ được nền ổn định là một lợi thế, miễn là không vì thế mà bỏ qua dấu hiệu cần đổi cách làm."],
  太阴: ["cách quan sát kỹ, chuẩn bị kín đáo và tích lũy từng bước", "Chuẩn bị quá lâu có thể trì hoãn bước thử đầu tiên; chọn một việc nhỏ để kiểm chứng."],
  贪狼: ["sự tò mò, tài bắt nhịp với người mới và hứng thú thử nhiều hướng", "Có nhiều lựa chọn thì càng cần biết hướng nào thật sự đáng theo đến cùng."],
  巨门: ["khả năng nhận ra điểm chưa rõ và bày tỏ một cách hiểu khác", "Điểm mạnh về lời nói hữu ích nhất khi biết hỏi lại trước khi phản biện."],
  天相: ["cách cân nhắc nhu cầu của nhiều bên để việc hợp tác có thể tiếp tục", "Việc tìm đồng thuận sẽ dễ hơn nếu nói rõ điều nào còn có thể nhượng bộ."],
  天梁: ["xu hướng dìu dắt người khác và giữ nguyên tắc khi gặp việc khó", "Góp ý có ích hơn khi người nghe được tự chọn cách thực hiện, thay vì chỉ nhận lời chỉ dẫn."],
  七杀: ["khả năng chọn ưu tiên và quyết định khi một việc không thể chờ lâu", "Quyết nhanh vẫn cần một mốc nhìn lại để điều chỉnh nếu giả định ban đầu không đúng."],
  破军: ["xu hướng tìm ra phần không còn hiệu quả và dám thử một cách làm khác", "Thay đổi từng phần có thể giữ được những gì đang tốt mà vẫn tạo chỗ cho cách làm mới."],
};
const pairedReading = [
  ["紫微", "天相", "cách đứng ra điều phối trong khi vẫn cân nhắc nhu cầu của từng bên", "Không phải lúc nào mọi người cũng đồng ý; hãy nói rõ tiêu chí dùng để chốt một phương án."],
  ["太阳", "太阴", "hai cách bổ trợ cho nhau: chủ động chia sẻ và âm thầm quan sát, chuẩn bị", "Hãy tách việc nào cần nói rõ ngay và việc nào nên nghe thêm trước khi kết luận."],
  ["太阳", "天梁", "xu hướng chia sẻ điều mình biết và đứng ra bảo vệ một nguyên tắc chung", "Trước khi góp ý, nên xác định người kia cần được hỗ trợ hay chỉ cần có người lắng nghe."],
  ["天同", "巨门", "sự giằng co giữa mong giữ hòa khí và nhu cầu nói cho rõ điều còn vướng", "Nên nói sớm về một việc cụ thể, thay vì chờ mọi bức xúc dồn lại."],
  ["武曲", "天相", "cách làm có tiêu chí rõ ràng nhưng vẫn chú ý người khác cần gì để phối hợp", "Nếu có bất đồng, thống nhất thước đo trước rồi hãy so sánh kết quả."],
  ["廉贞", "天府", "sự chú ý đến ranh giới đi cùng khả năng duy trì một nếp ổn định", "Khi hoàn cảnh đổi khác, kiểm tra lại quy tắc nào còn hữu ích trước khi cố giữ nguyên."],
  ["紫微", "天府", "khả năng vừa quán xuyến việc chung, vừa giữ cho công việc có nề nếp", "Nên cân bằng giữa đứng ra quyết định và trao quyền cho người có kinh nghiệm trực tiếp."],
  ["天机", "巨门", "lối nhìn vấn đề qua nhiều giả thuyết rồi kiểm tra bằng trao đổi và phản biện", "Khi ý kiến khác nhau, thử nói rõ căn cứ và phần chưa chắc thay vì kéo dài tranh luận."],
  ["天机", "天梁", "cách cân nhắc giải pháp mới nhưng vẫn đặt nguyên tắc và hậu quả dài hạn lên bàn", "Đặt giới hạn thời gian cho việc cân nhắc để tránh chậm bước thử có thể đảo ngược."],
  ["武曲", "天府", "khả năng biến nguyên tắc thành nếp làm việc và theo dõi nguồn lực đều đặn", "Giữ kỷ luật bằng một vài chỉ dấu hữu ích, đừng để việc đo lường chiếm hết thời gian thực hiện."],
  ["武曲", "贪狼", "sự kéo qua kéo lại giữa muốn thử hướng mới và muốn nhìn thấy kết quả rõ ràng", "Thử ở quy mô nhỏ và đặt tiêu chí đánh giá trước khi mở rộng."],
  ["廉贞", "贪狼", "sự linh hoạt trong giao tiếp đi cùng nhu cầu xác định ranh giới", "Khi một mối quan hệ kiêm nhiều vai trò, nên nói rõ việc nào là tình cảm, việc nào là cam kết."],
  ["紫微", "破军", "khả năng đứng ra tổ chức khi những cách làm cũ cần được thay mới", "Nên phân biệt phần cần làm lại với phần vẫn đang vận hành tốt."],
  ["太阳", "巨门", "xu hướng dùng lời nói để làm rõ vấn đề và giúp nhiều người cùng hiểu", "Trước khi lên tiếng thay người khác, hãy kiểm tra xem mình đã hiểu đúng ý họ chưa."],
];
const palaceApplications = {
  命宫: "Hãy nhìn lại cách bạn phản ứng khi phải chọn giữa một phương án quen thuộc và một cách làm mới.",
  兄弟: "Trong quan hệ anh chị em, hãy để ý vai trò mỗi người thường nhận khi gia đình có việc chung.",
  夫妻: "Trong đời sống đôi lứa, có thể đối chiếu qua cách hai người bàn việc thực tế hoặc xử lý khi kỳ vọng không giống nhau.",
  子女: "Khi đồng hành với người trẻ, hãy nhìn cách mình lắng nghe rồi trao quyền theo mức họ đã sẵn sàng.",
  财帛: "Trong quản lý tiền bạc, hãy đối chiếu với cách bạn phân biệt khoản cần dùng ngay và phần muốn dành cho mục tiêu dài hơn.",
  疾厄: "Trong sinh hoạt, hãy quan sát cách bạn chia việc, nghỉ ngơi và nhận ra mình đang chịu quá tải. Lá số không dùng để chẩn đoán bệnh.",
  迁移: "Ở môi trường mới, có thể nhìn vào việc gì giúp bạn bắt nhịp: hỏi người đã quen chỗ đó, quan sát trước hay chủ động nhận một phần việc.",
  交友: "Với bạn bè hoặc cộng sự, thử nhìn lại cách các bên chia trách nhiệm khi có một việc cần làm chung.",
  官禄: "Trong công việc, hãy so với loại nhiệm vụ mình từng làm tốt và điều kiện cụ thể đã giúp mình phát huy.",
  田宅: "Hãy đối chiếu với cách bạn chọn và sắp xếp chỗ ở để sinh hoạt hằng ngày ổn định hơn.",
  福德: "Hãy nhìn lại hoạt động nào thực sự giúp bạn lấy lại sức sau lúc bận, thay vì chỉ giúp quên việc trong chốc lát.",
  父母: "Trong quan hệ với người đi trước, có thể nhìn lại lúc nào bạn dễ tiếp nhận góp ý và lúc nào cần nói rõ quan điểm của mình.",
};
const contextStars = {
  左辅: "sự hỗ trợ", 右弼: "sự hỗ trợ", 天魁: "sự hỗ trợ", 天钺: "sự hỗ trợ",
  文昌: "cách diễn đạt", 文曲: "cách diễn đạt",
  擎羊: "va chạm", 陀罗: "độ chậm hoặc vướng mắc", 火星: "phản ứng vội", 铃星: "phản ứng vội",
  地空: "tính bất định", 地劫: "tính bất định", 天马: "sự dịch chuyển",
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

function labeledParagraph(label, copy) {
  const paragraph = node("p");
  paragraph.append(node("strong", label), " ", copy);
  return paragraph;
}

function interpretation(selected, chart) {
  const major = selected.major_stars.filter(({ name }) => Object.hasOwn(principalReading, name));
  const [first, second, opposite] = relatedPalaces(selected, chart);
  const [topic] = readingTopics[selected.name];
  const subject = topic.toLocaleLowerCase("vi");

  if (!selected.major_stars.length) {
    const reference = opposite.major_stars.filter(({ name }) => Object.hasOwn(principalReading, name));
    const anchor = reference.map(({ name }) => stars[name]).join(" và ");
    return {
      opening: `Cung ${palace(selected.name)} vô chính diệu: cung này không có chính tinh tọa thủ.`,
      example: anchor
        ? `Khi đọc về ${subject}, có thể xem ${anchor} ở đối cung ${palace(opposite.name)} làm gợi ý, rồi đọc cùng tam hợp ${palace(first.name)} và ${palace(second.name)}. ${palaceApplications[selected.name]}`
        : `Đối chiếu cung ${palace(opposite.name)} ở phía đối diện và tam hợp ${palace(first.name)} và ${palace(second.name)} trước khi chọn điểm nhấn.`,
      caution: "Sao ở đối cung chỉ là tham chiếu, không phải sao tọa thủ của cung này. Vô chính diệu không tự nó có nghĩa tốt hay xấu.",
    };
  }

  if (!major.length) return {
    opening: `Lá số có chính tinh ở cung ${palace(selected.name)}, nhưng chưa có diễn giải đã biên soạn cho nhóm sao này.`,
    example: palaceApplications[selected.name],
    caution: "Nên đối chiếu mục Dữ liệu trên lá số thay vì suy diễn từ một sao chưa có diễn giải.",
  };

  const names = major.map(({ name }) => name);
  const pair = names.length === 2 && pairedReading.find(([a, b]) => names.includes(a) && names.includes(b));
  const focus = pair ? pair[2] : major.map(({ name }) => principalReading[name][0]).join("; đồng thời gợi ");
  const caution = pair ? pair[3] : principalReading[major[0].name][1];

  const minor = [...new Set(selected.minor_stars.map(({ name }) => name).concat(selected.adjective_stars))]
    .filter((name) => Object.hasOwn(contextStars, name));
  const themes = new Map();
  for (const name of minor) {
    const theme = contextStars[name];
    if (!themes.has(theme)) themes.set(theme, []);
    themes.get(theme).push(name);
  }
  const context = Array.from(themes).slice(0, 2).map(([theme, group]) =>
    `${group.map((name) => stars[name]).join(" và ")} gợi đọc thêm về ${theme}`).join("; ");
  const difficult = major.filter(({ brightness: value }) => value === "不得地" || value === "落陷");
  const qualifier = difficult.length ? ` ${difficult.map(starLine).join(", ")} là trạng thái cần đọc cùng các yếu tố khác, không đủ để kết luận bất lợi.` : "";

  return {
    opening: `Theo cách đọc Tử Vi, ${names.map((name) => stars[name]).join(" và ")} ở cung ${palace(selected.name)} gợi ${focus}.`,
    example: palaceApplications[selected.name],
    caution: caution + qualifier,
    context: context && `Ở cùng cung, ${context}. Đây là phần bổ sung cho chính tinh, không phải kết luận riêng.`,
  };
}

function renderReading({ chart, horoscope }) {
  const reading = node("div", "", "reading");
  reading.id = "plain-result";
  const overview = block("Bắt đầu từ Mệnh và Thân", "reading-intro");
  const self = chart.palaces.find(({ name }) => name === "命宫");
  const body = chart.palaces.find(({ is_shen_gong }) => is_shen_gong);
  overview.append(
    node("p", interpretation(self, chart).opening),
    node("p", !body ? "Lá số này chưa có dữ liệu vị trí Thân để diễn giải." : body === self
      ? "Thân đồng cung Mệnh; có thể lấy phần đọc Mệnh làm điểm bắt đầu cho cả hai."
      : `Thân cư ${palace(body.name)}. Đọc thêm chủ đề ${readingTopics[body.name][0].toLocaleLowerCase("vi")} để xem các nét ở Mệnh có thể thể hiện trong lĩnh vực nào.`),
    node("p", "Đây là cách đọc theo truyền thống, dùng để tham khảo và tự đối chiếu, không phải dự đoán chắc chắn."),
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
    timeReading.append(node("p", `Mệnh lưu niên ở cung ${palace(horoscope.yearly.ming_on_natal_palace)} của lá số gốc. Có thể ưu tiên xem chủ đề ${yearTopic} trong năm âm lịch này. Đây là trọng tâm để đọc, không phải mốc chắc chắn xảy ra một việc.`));
    reading.append(timeReading);
  }

  const topics = block("Giải nghĩa từng cung", "reading-topics");
  topics.append(node("p", "Mỗi cung mở đầu bằng ý chính, rồi đến ví dụ đời thường, điều nên cân nhắc và dữ liệu làm căn cứ."));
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
    const minor = [...new Set(selected.minor_stars.map(({ name }) => name).concat(selected.adjective_stars))]
      .map((name) => stars[name]).filter(Boolean);
    evidence.append(node("summary", "Dữ liệu trên lá số"), list([
      `Chính tinh · ${selected.major_stars.map(starLine).filter(Boolean).join(", ") || (selected.major_stars.length ? "Xem tên sao ở lá số kỹ thuật" : "Vô chính diệu")}`,
      ...(minor.length ? [`Phụ tinh · ${minor.join(", ")}`] : []),
      `Cung đọc cùng · ${palace(first.name)}, ${palace(second.name)} (tam hợp) và ${palace(opposite.name)} (đối cung)`,
    ]));
    const textReading = interpretation(selected, chart);
    content.append(labeledParagraph("Ý chính.", textReading.opening), labeledParagraph("Trong đời sống.", textReading.example));
    if (textReading.context) content.append(labeledParagraph("Đọc cùng.", textReading.context));
    content.append(labeledParagraph("Điều nên cân nhắc.", textReading.caution));
    if (hints.length) content.append(node("p", "Tứ hóa theo từng lớp"), list(hints));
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

// Keep the static controls disabled until the local event handlers are installed.
if (birthControls) birthControls.disabled = false;
loadSample(false);
