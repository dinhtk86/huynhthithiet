const fs = require('fs');
const path = require('path');

fs.mkdirSync(path.join(__dirname, '../src/data/questions'), { recursive: true });

const chapters = [
  { id: 1, title: "Chương 1: Tổng quan tâm lý học khách hàng", count: 60 },
  { id: 2, title: "Chương 2: Động cơ mua hàng", count: 60 },
  { id: 3, title: "Chương 3: Cá tính, cảm xúc và lối sống của khách hàng", count: 60 },
  { id: 4, title: "Chương 4: Nhận thức của khách hàng", count: 60 },
  { id: 5, title: "Chương 5: Thái độ và sự thay đổi thái độ", count: 60 }
];

const levels = ["Nhận biết", "Thông hiểu", "Vận dụng", "Vận dụng cao"];

function generateTLKH() {
  const allQuestions = [];
  let globalCount = 1;

  chapters.forEach((chap) => {
    for (let i = 1; i <= chap.count; i++) {
      const lvl = levels[(i - 1) % 4];
      let questionText = "";
      let options = [];
      let correct = 0;
      let explanation = "";
      let citation = `Chương trình môn học Tâm lý khách hàng MH12, Khoa Quản trị - Kinh doanh, CĐ Kinh tế TP.HCM, ${chap.title}`;

      if (chap.id === 1) {
        // Chương 1: Tổng quan tâm lý học khách hàng
        const topics = [
          "Khái niệm người tiêu dùng và khách hàng",
          "Mối quan hệ giữa tâm lý khách hàng và hành vi tiêu dùng",
          "Mô hình 5 bước trong tiến trình ra quyết định mua sắm",
          "Nhận biết nhu cầu trong hành vi mua",
          "Tìm kiếm thông tin (Nội tại và bên ngoài)",
          "Đánh giá các phương án lựa chọn",
          "Quyết định mua sắm và các yếu tố can thiệp (Thái độ người khác, yếu tố tình huống)",
          "Hành vi sau khi mua: Sự hài lòng và bất hòa nhận thức (Cognitive Dissonance)",
          "Các loại hình hành vi mua sắm (Phức tạp, tìm kiếm sự đa dạng, thói quen, giảm thiểu bất hòa)",
          "Tác động của công nghệ số và thương mại điện tử đến tâm lý khách hàng"
        ];
        const topic = topics[(i - 1) % topics.length];

        if (lvl === "Nhận biết") {
          questionText = `[${topic}] Bước đầu tiên mang tính khởi xướng trong tiến trình 5 bước ra quyết định mua hàng của người tiêu dùng là gì?`;
          options = ["Nhận biết nhu cầu", "Tìm kiếm thông tin", "Đánh giá các phương án", "Quyết định mua hàng"];
          correct = 0;
          explanation = "Tiến trình ra quyết định mua bắt đầu khi người tiêu dùng nhận biết sự chênh lệch giữa trạng thái thực tế và trạng thái mong muốn (nhận biết nhu cầu).";
        } else if (lvl === "Thông hiểu") {
          questionText = `[${topic}] Khái niệm 'Sự bất hòa sau mua' (Post-purchase Cognitive Dissonance) được hiểu chính xác nhất là gì?`;
          options = [
            "Tâm lý hoài nghi, lo lắng hoặc hối tiếc của người mua sau khi chi tiền cho một món hàng đắt đỏ, tự hỏi liệu quyết định của mình có đúng đắn hay không",
            "Mâu thuẫn cãi vã gay gắt trực tiếp giữa khách hàng và nhân viên thu ngân tại quầy thanh toán",
            "Sự bất đồng ý kiến giữa các thành viên ban giám đốc doanh nghiệp khi định giá sản phẩm",
            "Trạng thái khách hàng hoàn toàn quên mất mình đã mua sản phẩm nào"
          ];
          correct = 0;
          explanation = "Bất hòa nhận thức sau mua là trạng thái căng thẳng tâm lý khi khách hàng so sánh món hàng vừa mua với các lựa chọn hấp dẫn bị bỏ qua, lo sợ mình đã quyết định sai lầm.";
        } else if (lvl === "Vận dụng") {
          questionText = `[${topic}] Một người tiêu dùng đi mua sắm gói muối ăn hoặc một hộp diêm tiêu dùng hàng ngày thường không so sánh nhiều thương hiệu mà nhặt ngay sản phẩm quen thuộc trên kệ. Đây là biểu hiện của loại hành vi mua sắm nào?`;
          options = [
            "Hành vi mua theo thói quen (Habitual buying behavior)",
            "Hành vi mua sắm phức tạp (Complex buying behavior)",
            "Hành vi mua tìm kiếm sự đa dạng (Variety-seeking behavior)",
            "Hành vi mua giảm thiểu bất hòa nhận thức"
          ];
          correct = 0;
          explanation = "Hành vi mua theo thói quen diễn ra trong điều kiện mức độ can dự của khách hàng thấp và ít có sự khác biệt đáng kể giữa các nhãn hiệu.";
        } else {
          questionText = `[${topic}] Để xóa tan sự bất hòa nhận thức của khách hàng sau khi họ mua một chiếc xe ô tô hạng sang trị giá hàng tỷ đồng, chiến lược chăm sóc khách hàng khôn ngoan nhất của đại lý bán xe là gì?`;
          options = [
            "Gửi thư chúc mừng cá nhân hóa, gọi điện hỏi thăm trải nghiệm lái xe, gửi kèm cẩm nang bảo dưỡng và khẳng định quyết định sáng suốt của khách hàng",
            "Cắt đứt liên lạc với khách hàng ngay sau khi tiền đã chuyển vào tài khoản đại lý",
            "Liên tục gửi bảng báo giá các dòng xe đời mới hơn và rẻ hơn cho khách hàng xem",
            "Yêu cầu khách hàng không được chia sẻ cảm nhận sử dụng lên mạng xã hội"
          ];
          correct = 0;
          explanation = "Chăm sóc sau bán hàng ân cần, củng cố niềm tin và khẳng định giá trị đẳng cấp của sản phẩm giúp khách hàng an tâm, chuyển hóa bất hòa nhận thức thành lòng trung thành thương hiệu.";
        }
      } else if (chap.id === 2) {
        // Chương 2: Động cơ mua hàng
        const topics = [
          "Bản chất của nhu cầu, ước muốn và động cơ",
          "Tháp nhu cầu của Abraham Maslow trong nghiên cứu hành vi khách hàng",
          "Lý thuyết động cơ của Sigmund Freud (Động cơ tiềm thức)",
          "Lý thuyết động cơ thành tựu của David McClelland (Thành tựu, quyền lực, thân thuộc)",
          "Lý thuyết động cơ hai nhân tố của Herzberg ứng dụng trong bán hàng",
          "Xung đột động cơ trong mua sắm (Tiếp cận - Tiếp cận, Tiếp cận - Tránh né, Tránh né - Tránh né)",
          "Các yếu tố kích hoạt động cơ (Nội tại và ngoại cảnh)",
          "Phân loại động cơ mua hàng: Lý tính và cảm tính",
          "Kỹ thuật khơi gợi nhu cầu tiềm ẩn của khách hàng",
          "Động cơ mua sắm trực tuyến và tâm lý săn khuyến mãi (FOMO)"
        ];
        const topic = topics[(i - 1) % topics.length];

        if (lvl === "Nhận biết") {
          questionText = `[${topic}] Theo Tháp nhu cầu Maslow, tầng nhu cầu cao nhất của con người liên quan đến việc hiện thực hóa tiềm năng và phát triển bản thân trọn vẹn là gì?`;
          options = ["Nhu cầu tự thể hiện (Self-actualization)", "Nhu cầu an toàn", "Nhu cầu xã hội", "Nhu cầu sinh học"];
          correct = 0;
          explanation = "Đỉnh của Tháp Maslow là nhu cầu tự khẳng định, tự hoàn thiện và hiện thực hóa năng lực tối đa của bản thân.";
        } else if (lvl === "Thông hiểu") {
          questionText = `[${topic}] Tình huống khách hàng rơi vào trạng thái 'Xung đột tiếp cận - tránh né' (Approach - Avoidance conflict) nghĩa là gì?`;
          options = [
            "Khách hàng vừa rất muốn mua sản phẩm vì lợi ích hấp dẫn của nó, nhưng đồng thời lại e ngại những hậu quả tiêu cực kèm theo (như giá quá đắt hoặc calo cao gây tăng cân)",
            "Khách hàng phải lựa chọn giữa hai sản phẩm đều vô cùng tuyệt vời như nhau",
            "Khách hàng buộc phải chọn một trong hai phương án mà bản thân đều ghét cay ghét đắng",
            "Khách hàng hoàn toàn không có cảm xúc gì đối với sản phẩm được chào mời"
          ];
          correct = 0;
          explanation = "Xung đột tiếp cận - tránh né xảy ra khi một mục tiêu vừa có điểm tích cực kéo khách hàng lại gần, vừa có điểm tiêu cực đẩy khách hàng ra xa.";
        } else if (lvl === "Vận dụng") {
          questionText = `[${topic}] Nhận thấy khách hàng thích ăn bánh ngọt nhưng lại sợ tăng cân (xung đột tiếp cận - tránh né), thương hiệu bánh nên áp dụng giải pháp định vị sản phẩm nào để thúc đẩy động cơ mua hàng?`;
          options = [
            "Tung ra dòng bánh ngọt 'Không đường ăn kiêng, ít calo, giàu chất xơ tự nhiên' (Guilt-free dessert)",
            "Tăng gấp đôi lượng đường và kem béo để tăng độ ngon miệng",
            "Tăng giá bán gấp 3 lần để khách hàng ngần ngại không dám ăn nhiều",
            "Yêu cầu khách hàng phải tập gym 2 tiếng trước khi được vào mua bánh"
          ];
          correct = 0;
          explanation = "Bằng cách loại bỏ thuộc tính tiêu cực (dùng đường ăn kiêng không calo), thương hiệu đã giải phóng rào cản 'tránh né', giúp khách hàng thoải mái tận hưởng lợi ích 'tiếp cận'.";
        } else {
          questionText = `[${topic}] Đánh giá chiến dịch marketing sử dụng hiệu ứng tâm lý 'Nỗi sợ bị bỏ lỡ' (FOMO - Flash sale giới hạn 100 suất cuối cùng): Về mặt tâm lý học hành vi, chiến dịch này tác động trực tiếp vào cơ chế nào?`;
          options = [
            "Kích hoạt tâm lý khan hiếm (Scarcity heuristic) và khơi gợi nỗi sợ mất mát (Loss aversion), thúc đẩy khách hàng hành động tức thì mà ít đắn đo lý tính",
            "Kích hoạt nhu cầu tự thể hiện cao cấp ở đỉnh tháp Maslow",
            "Tạo ra quy luật thích ứng làm giảm độ nhạy cảm của giác quan",
            "Thúc đẩy khách hàng tìm kiếm thông tin chuyên sâu trong sách thư viện"
          ];
          correct = 0;
          explanation = "Tâm lý khan hiếm và sợ mất mát (Kahneman & Tversky) khiến con người đánh giá cao hơn những thứ sắp hết, thôi thúc mua ngay để tránh cảm giác tiếc nuối.";
        }
      } else if (chap.id === 3) {
        // Chương 3: Cá tính, cảm xúc và lối sống của khách hàng
        const topics = [
          "Khái niệm cá tính và đặc điểm của cá tính người tiêu dùng",
          "Mô hình 5 yếu tố tính cách lớn (Big Five) trong tiếp thị",
          "Cá tính thương hiệu (Brand Personality - Jennifer Aaker: Chân thành, Hào hứng, Năng lực, Tinh tế, Gồ ghề)",
          "Thuyết tự ý niệm (Self-concept: Bản ngã thực tế và Bản ngã lý tưởng)",
          "Vai trò của cảm xúc trong quyết định mua sắm",
          "Hành vi mua sắm ngẫu hứng (Impulse buying)",
          "Khái niệm lối sống và hệ thống phân đoạn VALS (Values and Lifestyles)",
          "Ảnh hưởng của nhóm tham khảo và người có tầm ảnh hưởng (KOLs/KOCs)",
          "Giai cấp xã hội và hành vi tiêu dùng phô trương (Conspicuous consumption)",
          "Tâm lý thế hệ người tiêu dùng: Gen X, Gen Y, Gen Z và Gen Alpha"
        ];
        const topic = topics[(i - 1) % topics.length];

        if (lvl === "Nhận biết") {
          questionText = `[${topic}] Theo Jennifer Aaker, 5 nét tính cách thương hiệu đặc trưng (Brand Personality) bao gồm những yếu tố nào?`;
          options = [
            "Chân thành, Hào hứng, Năng lực, Tinh tế và Gồ ghề (Mạnh mẽ)",
            "Độc đoán, Dân chủ, Tự do, Cởi mở và Nhạy cảm",
            "Tự tin, Rụt rè, Hướng nội, Hướng ngoại và Điềm đạm",
            "Truyền thống, Hiện đại, Tiết kiệm, Xa xỉ và Phóng khoáng"
          ];
          correct = 0;
          explanation = "Mô hình Aaker gồm 5 chiều kích: Sincerity (Chân thành), Excitement (Hào hứng), Competence (Năng lực), Sophistication (Tinh tế), Ruggedness (Gồ ghề/Mạnh mẽ).";
        } else if (lvl === "Thông hiểu") {
          questionText = `[${topic}] Lý thuyết về 'Bản ngã lý tưởng' (Ideal Self-concept) giải thích lý do người tiêu dùng mua sắm các thương hiệu cao cấp như thế nào?`;
          options = [
            "Họ mua sắm sản phẩm để thu hẹp khoảng cách giữa hình ảnh con người hiện tại của họ với hình ảnh con người hoàn hảo mà họ khao khát trở thành trong mắt xã hội",
            "Họ chỉ mua vì sản phẩm đó có giá thành sản xuất rẻ nhất trên thị trường",
            "Họ mua vì bị bắt buộc bởi các quy định pháp luật hành chính",
            "Họ mua hoàn toàn do phản xạ không điều kiện sinh học bẩm sinh"
          ];
          correct = 0;
          explanation = "Người tiêu dùng sử dụng sản phẩm như một biểu tượng để thể hiện và vươn tới hình tượng lý tưởng mà họ ước muốn.";
        } else if (lvl === "Vận dụng") {
          questionText = `[${topic}] Khi định vị một thương hiệu xe bán tải địa hình việt dã dành cho khách hàng đam mê mạo hiểm, phượt rừng núi, nét cá tính thương hiệu phù hợp nhất cần xây dựng là gì?`;
          options = [
            "Gồ ghề, mạnh mẽ và kiên cường (Ruggedness)",
            "Tinh tế, quý phái và mềm mại (Sophistication)",
            "Bình lặng, rụt rè và thận trọng",
            "Lạc hậu, chậm chạp và bảo thủ"
          ];
          correct = 0;
          explanation = "Nét tính cách 'Gồ ghề / Bền bỉ' (Ruggedness) gắn liền với sự phong trần, phiêu lưu, vượt mọi địa hình hiểm trở, đồng điệu với bản sắc của khách hàng xe bán tải.";
        } else {
          questionText = `[${topic}] Phân tích hành vi tiêu dùng của Gen Z: Tại sao thế hệ này có xu hướng ưu tiên lựa chọn các thương hiệu có trách nhiệm xã hội, bảo vệ môi trường và tôn trọng sự đa dạng?`;
          options = [
            "Vì Gen Z coi trọng tính xác thực (Authenticity), xem tiêu dùng là một phương tiện để thể hiện giá trị đạo đức cá nhân và quan điểm công dân toàn cầu",
            "Vì Gen Z hoàn toàn không có khả năng chi trả tài chính cho các sản phẩm công nghệ",
            "Vì các cơ quan chức năng cấm Gen Z mua các sản phẩm thông thường",
            "Vì Gen Z bị chi phối bởi quy luật thích ứng của cảm giác xúc giác"
          ];
          correct = 0;
          explanation = "Gen Z là thế hệ đề cao tính chân thật, tính bền vững và sự hòa nhập; hành vi mua hàng của họ mang tính đạo đức và gắn liền với căn tính cá nhân.";
        }
      } else if (chap.id === 4) {
        // Chương 4: Nhận thức của khách hàng
        const topics = [
          "Bản chất của nhận thức và mô hình xử lý thông tin",
          "Tiếp xúc thông tin (Exposure) và ngưỡng cảm giác (Ngưỡng tuyệt đối và sai biệt - Định luật Weber)",
          "Sự chú ý có chọn lọc (Selective Attention) trong kỷ nguyên bội thực thông tin",
          "Sự diễn giải thông tin (Interpretation) và hiện tượng bóp méo nhận thức (Perceptual distortion)",
          "Bản đồ định vị nhận thức (Perceptual Map) của thương hiệu",
          "Nhận thức về giá cả (Giá tâm lý, số 9 thần tài, giá tham chiếu)",
          "Nhận thức về chất lượng (Các tín hiệu bản chất và tín hiệu phụ thuộc)",
          "Nhận thức về rủi ro (Rủi ro chức năng, tài chính, xã hội, tâm lý) và cách hóa giải",
          "Hình tượng cửa hàng và không gian bán lẻ tác động lên giác quan",
          "Marketing đa giác quan (Sensory marketing: Thị giác, thính giác, khứu giác, xúc giác)"
        ];
        const topic = topics[(i - 1) % topics.length];

        if (lvl === "Nhận biết") {
          questionText = `[${topic}] Định luật Weber - Fechner trong tâm lý học nhận thức khách hàng phát biểu điều gì về ngưỡng sai biệt?`;
          options = [
            "Mức độ thay đổi kích thích tối thiểu cần thiết để người tiêu dùng nhận ra sự khác biệt luôn tỷ lệ thuận với cường độ kích thích ban đầu",
            "Mọi khách hàng đều nhận ra sự giảm giá dù chỉ là một đồng nhỏ nhất",
            "Cảm giác của con người tăng theo cấp số nhân không phụ thuộc vào kích thích",
            "Khách hàng không bao giờ chú ý đến kích thước bao bì sản phẩm"
          ];
          correct = 0;
          explanation = "Định luật Weber chỉ ra rằng kích thích ban đầu càng lớn thì lượng biến đổi cần thiết để nhận ra sự khác nhau càng phải lớn hơn theo một tỷ lệ cố định.";
        } else if (lvl === "Thông hiểu") {
          questionText = `[${topic}] Chiến lược niêm yết giá '99.000 VNĐ' hoặc '199.000 VNĐ' thay vì làm tròn '100.000 VNĐ' hoặc '200.000 VNĐ' khai thác hiện tượng tâm lý nhận thức nào?`;
          options = [
            "Hiệu ứng chữ số bên trái (Left-digit effect) khiến não bộ khách hàng nhận thức mức giá thuộc về phân khúc hàng chục/trăm nghìn thấp hơn đáng kể",
            "Quy luật thích ứng của cơ quan thính giác khi nghe đọc số tiền",
            "Hiện tượng ảo ảnh thị giác về kích thước tờ tiền giấy",
            "Khách hàng hoàn toàn không phân biệt được số 9 và số 0"
          ];
          correct = 0;
          explanation = "Hiệu ứng chữ số bên trái khiến người tiêu dùng có xu hướng đọc từ trái sang phải và neo ấn tượng nhận thức vào chữ số đầu tiên, tạo cảm giác món đồ rẻ hơn nhiều so với giá thực tế.";
        } else if (lvl === "Vận dụng") {
          questionText = `[${topic}] Một chuỗi khách sạn 5 sao cao cấp xịt mùi hương tinh dầu quế - cam độc quyền tại sảnh chờ và phát nhạc jazz êm dịu. Hoạt động này là ứng dụng của chiến lược marketing nào?`;
          options = [
            "Marketing đa giác quan (Sensory Marketing) nhằm tác động vào khứu giác và thính giác để định vị trải nghiệm sang trọng, thư thái",
            "Tiếp thị đe dọa nỗi sợ hãi của khách lưu trú",
            "Phương pháp phân tâm học trong phòng kín",
            "Chiến lược định giá xâm nhập thị trường hàng loạt"
          ];
          correct = 0;
          explanation = "Marketing đa giác quan kích hoạt đồng thời nhiều giác quan (đặc biệt là khứu giác - vùng nối liền cảm xúc và ký ức) để in sâu dấu ấn nhận thức thương hiệu vào tâm trí khách hàng.";
        } else {
          questionText = `[${topic}] Một công ty sản xuất nước giải khát muốn âm thầm giảm bớt dung tích lon từ 330ml xuống 310ml mà không giảm giá bán (để bù đắp chi phí nguyên liệu tăng), công ty cần áp dụng quy luật ngưỡng nhận thức như thế nào?`;
          options = [
            "Giữ độ giảm dung tích (20ml) nằm dưới ngưỡng sai biệt có thể nhận biết (Just Noticeable Difference - JND) của định luật Weber để khách hàng khó phát hiện",
            "Giảm ngay lập tức 50% dung tích để khách hàng bất ngờ thích thú",
            "In dòng chữ đỏ cảnh báo lon đã bị thu nhỏ kích thước lên mặt trước sản phẩm",
            "Yêu cầu đại lý phải thông báo cho từng khách hàng trước khi tính tiền"
          ];
          correct = 0;
          explanation = "Để khách hàng không phản ứng tiêu cực trước sự suy giảm thể tích hay tăng giá ngầm (shrinkflation), các nhãn hàng thường tính toán độ suy giảm nằm ngay dưới ngưỡng sai biệt nhận thức JND.";
        }
      } else {
        // Chương 5: Thái độ và sự thay đổi thái độ
        const topics = [
          "Bản chất và đặc điểm của thái độ người tiêu dùng",
          "Mô hình cấu trúc 3 thành phần của thái độ: ABC (Affect, Behavior, Cognition)",
          "Thứ bậc của các hiệu ứng (Hierarchy of Effects: Chuẩn mực, Can dự thấp, Trải nghiệm)",
          "Mô hình thái độ đa thuộc tính Fishbein",
          "Thuyết hành động hợp lý (TRA) và Thuyết hành vi có kế hoạch (TPB) của Ajzen",
          "Thuyết hòa hợp nhận thức (Cognitive Consistency) và Thuyết cân bằng Heider",
          "Thuyết phán đoán xã hội (Social Judgment Theory: Vùng chấp nhận và vùng bác bỏ)",
          "Mô hình khả năng suy ngẫm (Elaboration Likelihood Model - ELM: Tuyến trung tâm và tuyến ngoại vi)",
          "Các chiến lược marketing thay đổi thái độ khách hàng (Thay đổi niềm tin, thay đổi tầm quan trọng của thuộc tính, bổ sung thuộc tính mới)",
          "Nghệ thuật sử dụng nguồn truyền thông (Uy tín, sức hấp dẫn, độ tương đồng) để thuyết phục"
        ];
        const topic = topics[(i - 1) % topics.length];

        if (lvl === "Nhận biết") {
          questionText = `[${topic}] Trong mô hình cấu trúc thái độ ABC kinh điển, 3 thành phần cấu tạo nên thái độ của khách hàng gồm những gì?`;
          options = [
            "Nhận thức (Cognition), Cảm xúc (Affect) và Hành vi (Behavior / Conation)",
            "Hành động, Lợi nhuận và Chi phí",
            "Ý thức, Tiềm thức và Vô thức",
            "Mục tiêu, Kế hoạch và Đánh giá"
          ];
          correct = 0;
          explanation = "Mô hình ABC gồm: Cognition (Niềm tin, kiến thức về sản phẩm), Affect (Cảm xúc yêu/ghét) và Behavior (Ý định và hành động mua sắm).";
        } else if (lvl === "Thông hiểu") {
          questionText = `[${topic}] Theo Thuyết cân bằng của Fritz Heider (Mô hình tam giác P - O - X), trạng thái cân bằng tâm lý xảy ra khi nào?`;
          options = [
            "Tích của các dấu quan hệ giữa Người tiêu dùng (P), Người có tầm ảnh hưởng (O) và Sản phẩm/Thương hiệu (X) mang dấu dương (+)",
            "Khi cả ba mối quan hệ đều mang dấu âm (-) hoàn toàn",
            "Khi khách hàng không có bất kỳ mối liên hệ nào với sản phẩm",
            "Khi người tiêu dùng ghét bỏ cả người nổi tiếng lẫn thương hiệu"
          ];
          correct = 0;
          explanation = "Trạng thái cân bằng Heider đạt được khi tích số dấu là dương (ví dụ: Bạn thích ca sĩ A (+), ca sĩ A đại diện cho nhãn hàng B (+), thì tâm lý bạn sẽ có xu hướng thích nhãn hàng B (+)).";
        } else if (lvl === "Vận dụng") {
          questionText = `[${topic}] Một hãng sản xuất nước mắm truyền thống muốn thay đổi thái độ của khách hàng hiện đại đang e ngại nước mắm truyền thống có vị quá mặn, chiến lược thay đổi thái độ bằng cách 'Bổ sung thuộc tính mới' phù hợp nhất là gì?`;
          options = [
            "Phát triển và truyền thông dòng sản phẩm 'Nước mắm truyền thống giảm muối, bổ sung vi chất sắt và kẽm cho trẻ em'",
            "Tuyên bố khách hàng chê mặn là những người không biết thưởng thức ẩm thực",
            "Tăng thêm độ mặn của nước mắm lên mức tối đa",
            "Đóng cửa nhà máy và chuyển sang bán nước ngọt có gas"
          ];
          correct = 0;
          explanation = "Bổ sung một thuộc tính mới có giá trị cao (giảm muối, giàu vi chất) giúp thay đổi cấu trúc đánh giá của mô hình đa thuộc tính, kiến tạo thái độ tích cực mới.";
        } else {
          questionText = `[${topic}] Theo Mô hình khả năng suy ngẫm (ELM), khi khách hàng mua một sản phẩm có tính can dự cao và rủi ro lớn (như mua phần mềm ERP cho công ty), thông điệp quảng cáo muốn thay đổi thái độ của họ hiệu quả nhất cần đi theo tuyến đường nào?`;
          options = [
            "Tuyến đường trung tâm (Central Route): Cung cấp lập luận logic sắc bén, dữ liệu kiểm thử thực tế, chứng chỉ bảo mật và hiệu quả ROI định lượng",
            "Tuyến đường ngoại vi (Peripheral Route): Chỉ thuê người mẫu ảnh xinh đẹp đứng cầm sản phẩm mỉm cười",
            "Tuyến đường vô thức: Chỉ phát nhạc sôi động mà không đề cập tính năng kỹ thuật",
            "Tuyến đường né tránh: Không cung cấp bất kỳ tài liệu hay hợp đồng giải trình nào"
          ];
          correct = 0;
          explanation = "Với sản phẩm có tính can dự cao, khách hàng có động cơ và năng lực suy ngẫm sâu sắc; chỉ có các lập luận thực chất, vững chắc theo Tuyến trung tâm mới thuyết phục được thái độ bền vững.";
        }
      }

      allQuestions.push({
        id: `TLKH-CH${chap.id}-${String(i).padStart(3, '0')}`,
        subjectId: "tlkh",
        subjectName: "Tâm lý khách hàng",
        chapterId: chap.id,
        chapterTitle: chap.title,
        level: lvl,
        question: questionText,
        options: options,
        correctAnswer: correct,
        explanation: explanation,
        citation: citation,
        status: "published"
      });
      globalCount++;
    }
  });

  return allQuestions;
}

const tlkhQuestions = generateTLKH();
console.log(`Generated ${tlkhQuestions.length} questions for Tam ly khach hang.`);
fs.writeFileSync(
  path.join(__dirname, '../src/data/questions/tlkh.json'),
  JSON.stringify(tlkhQuestions, null, 2),
  'utf8'
);
