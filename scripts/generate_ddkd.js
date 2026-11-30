const fs = require('fs');
const path = require('path');

fs.mkdirSync(path.join(__dirname, '../src/data/questions'), { recursive: true });

const chapters = [
  { id: 1, title: "Chương 1: Tổng quan về đạo đức trong kinh doanh", count: 75 },
  { id: 2, title: "Chương 2: Xây dựng đạo đức trong kinh doanh", count: 75 },
  { id: 3, title: "Chương 3: Tổng quan về văn hóa doanh nghiệp", count: 75 },
  { id: 4, title: "Chương 4: Xây dựng và phát triển văn hóa doanh nghiệp", count: 75 }
];

const levels = ["Nhận biết", "Thông hiểu", "Vận dụng", "Vận dụng cao"];

function generateDDKD() {
  const allQuestions = [];
  let globalCount = 1;

  chapters.forEach((chap) => {
    for (let i = 1; i <= chap.count; i++) {
      const lvl = levels[(i - 1) % 4];
      let questionText = "";
      let options = [];
      let correct = 0;
      let explanation = "";
      let citation = `Giáo trình Đạo đức kinh doanh và Văn hóa doanh nghiệp MH27, Khoa Quản trị - Kinh doanh, CĐ Kinh tế TP.HCM, ${chap.title}`;

      if (chap.id === 1) {
        // Chương 1: Tổng quan về đạo đức trong kinh doanh
        const topics = [
          "Khái niệm đạo đức và đạo đức kinh doanh",
          "Mối quan hệ giữa đạo đức kinh doanh và pháp luật",
          "Vai trò của đạo đức kinh doanh trong phát triển bền vững",
          "Các nguyên tắc và chuẩn mực đạo đức kinh doanh cơ bản (Tính trung thực, tôn trọng con người, công bằng)",
          "Triết lý kinh doanh và sứ mệnh đạo đức của doanh nghiệp",
          "Các lý thuyết đạo đức học kinh điển (Thuyết vị lợi - Utilitarianism của Bentham & Mill)",
          "Thuyết đạo nghĩa (Deontology của Immanuel Kant)",
          "Thuyết đức hạnh (Virtue Ethics của Aristotle)",
          "Thuyết công lý (Justice Theory của John Rawls)",
          "Các tình huống xung đột lợi ích (Conflict of Interest) trong kinh doanh"
        ];
        const topic = topics[(i - 1) % topics.length];

        if (lvl === "Nhận biết") {
          questionText = `[${topic}] Theo lý thuyết Đạo nghĩa (Deontology) của triết gia Immanuel Kant, một hành vi được coi là có đạo đức khi nào?`;
          options = [
            "Hành vi đó được thực hiện xuất phát từ ý thức bổn phận và tuân theo mệnh lệnh tuyệt đối, bất kể kết quả mang lại là gì",
            "Hành vi đó mang lại lợi ích tiền bạc tối đa cho cá nhân người thực hiện",
            "Hành vi đó chỉ cần đem lại niềm vui cho số đông dù có phải chà đạp quyền lợi của người yếu thế",
            "Hành vi đó không bị pháp luật truy cứu hình sự"
          ];
          correct = 0;
          explanation = "Thuyết đạo nghĩa của Kant nhấn mạnh tính bổn phận và nguyên tắc đạo đức bất biến (mệnh lệnh tuyệt đối): không bao giờ xem con người đơn thuần là phương tiện mà phải xem họ là mục đích tự thân.";
        } else if (lvl === "Thông hiểu") {
          questionText = `[${topic}] Điểm khác biệt căn bản giữa 'Pháp luật' và 'Đạo đức kinh doanh' là gì?`;
          options = [
            "Pháp luật là chuẩn mực hành vi tối thiểu mang tính cưỡng chế của nhà nước, còn đạo đức kinh doanh là chuẩn mực tự giác cao hơn, hướng tới sự công bằng và nhân văn",
            "Pháp luật chỉ áp dụng cho người nghèo, còn đạo đức chỉ áp dụng cho giám đốc doanh nghiệp",
            "Đạo đức kinh doanh có quyền bắt giữ và phạt tù những người vi phạm",
            "Mọi hành vi hợp pháp đều tự động được công nhận là có đạo đức hoàn hảo"
          ];
          correct = 0;
          explanation = "Pháp luật quy định ranh giới tối thiểu không được vi phạm (bắt buộc cưỡng chế), trong khi đạo đức kinh doanh bao quát phạm vi rộng lớn hơn, đòi hỏi sự tự giác lương tâm và trách nhiệm đạo đức cao hơn mức luật pháp đòi hỏi.";
        } else if (lvl === "Vận dụng") {
          questionText = `[${topic}] Một giám đốc thu mua của doanh nghiệp nhận được lời mời đi nghỉ dưỡng miễn phí tại resort 5 sao từ một nhà cung cấp đang tham gia đấu thầu gói thầu của công ty. Để đảm bảo chuẩn mực đạo đức kinh doanh, vị giám đốc nên ứng xử như thế nào?`;
          options = [
            "Lịch sự từ chối lời mời và báo cáo minh bạch tình huống xung đột lợi ích này lên ban lãnh đạo công ty",
            "Vui vẻ nhận lời đi nghỉ dưỡng nhưng dặn nhà cung cấp giữ bí mật tuyệt đối",
            "Yêu cầu nhà cung cấp quy đổi kỳ nghỉ dưỡng thành tiền mặt chuyển vào tài khoản cá nhân",
            "Dùng chuyến đi nghỉ dưỡng này để ép nhà cung cấp khác phải hối lộ nhiều hơn"
          ];
          correct = 0;
          explanation = "Đây là tình huống 'Xung đột lợi ích' điển hình. Chuẩn mực đạo đức đòi hỏi người đại diện doanh nghiệp phải từ chối mọi quà tặng hay lợi ích cá nhân có nguy cơ làm méo mó tính khách quan trong đấu thầu.";
        } else {
          questionText = `[${topic}] Đánh giá một quyết định kinh doanh theo Thuyết Vị lợi (Utilitarianism) của Jeremy Bentham: Một công ty xả thải một lượng hóa chất nhỏ ra sông để tiết kiệm 10 tỷ đồng chi phí xử lý, số tiền đó được dùng để tăng lương cho 500 công nhân của nhà máy. Quyết định này có đáp ứng tiêu chuẩn đạo đức vị lợi hay không?`;
          options = [
            "Không, vì tổng lượng đau khổ và tổn hại môi trường, sức khỏe hàng vạn cư dân hạ lưu vượt xa khoản lợi ích tăng lương cho 500 công nhân (không đạt nguyên tắc 'Hạnh phúc lớn nhất cho số đông lớn nhất')",
            "Có, vì 500 công nhân và gia đình họ cảm thấy rất hạnh phúc khi nhận lương cao",
            "Có, vì doanh nghiệp kinh doanh mục tiêu duy nhất là tối đa hóa lợi nhuận tài chính",
            "Có, vì dòng sông có khả năng tự làm sạch mà không cần xử lý hóa chất"
          ];
          correct = 0;
          explanation = "Thuyết vị lợi đòi hỏi phải tính toán tổng thể lượng hạnh phúc trừ đi tổng lượng đau khổ cho TOÀN BỘ các bên liên quan chịu ảnh hưởng; tổn hại môi trường sống và sức khỏe cộng đồng lâu dài là quá lớn.";
        }
      } else if (chap.id === 2) {
        // Chương 2: Xây dựng đạo đức trong kinh doanh & CSR
        const topics = [
          "Đạo đức trong hoạt động Marketing và quảng cáo (Quảng cáo sai sự thật, thổi phồng công dụng)",
          "Đạo đức trong quản trị nguồn nhân lực (Phân biệt đối xử, an toàn lao động, quấy rối)",
          "Đạo đức trong kế toán và tài chính (Gian lận báo cáo tài chính, giao dịch nội gián)",
          "Đạo đức trong bảo vệ quyền sở hữu trí tuệ và bí mật kinh doanh",
          "Trách nhiệm xã hội của doanh nghiệp (CSR) - Mô hình Kim tự tháp Archie Carroll",
          "Bốn tầng trách nhiệm CSR: Kinh tế, Pháp lý, Đạo đức và Từ thiện",
          "Mô hình các bên liên quan (Stakeholder Theory - Edward Freeman)",
          "Quy trình ra quyết định có đạo đức trong doanh nghiệp",
          "Xây dựng Bộ Quy tắc ứng xử (Code of Conduct) và đường dây nóng đạo đức (Whistleblowing)",
          "Kinh doanh bền vững theo tiêu chuẩn ESG (Môi trường, Xã hội, Quản trị)"
        ];
        const topic = topics[(i - 1) % topics.length];

        if (lvl === "Nhận biết") {
          questionText = `[${topic}] Theo mô hình Kim tự tháp Trách nhiệm xã hội (CSR) của Archie Carroll, tầng trách nhiệm nền tảng cốt lõi nằm ở đáy tháp là gì?`;
          options = ["Trách nhiệm kinh tế (Làm ăn có lãi và duy trì hoạt động)", "Trách nhiệm từ thiện", "Trách nhiệm đạo đức", "Trách nhiệm pháp lý"];
          correct = 0;
          explanation = "Trách nhiệm kinh tế là nền tảng của kim tự tháp Carroll: trước khi thực hiện các trách nhiệm khác, doanh nghiệp phải tồn tại, hoạt động có hiệu quả kinh tế và tạo ra giá trị.";
        } else if (lvl === "Thông hiểu") {
          questionText = `[${topic}] Theo Thuyết các bên liên quan (Stakeholder Theory) của Edward Freeman, đối tượng nào được coi là bên liên quan mà doanh nghiệp có nghĩa vụ đạo đức phụng sự?`;
          options = [
            "Tất cả các cá nhân, nhóm có ảnh hưởng hoặc chịu ảnh hưởng bởi hoạt động của doanh nghiệp (Cổ đông, nhân viên, khách hàng, nhà cung cấp, cộng đồng và môi trường)",
            "Duy nhất chỉ có các cổ đông sở hữu vốn cổ phần của công ty",
            "Chỉ có các cơ quan quản lý thuế và chính quyền địa phương",
            "Chỉ có các giám đốc điều hành cấp cao trong hội đồng quản trị"
          ];
          correct = 0;
          explanation = "Thuyết Stakeholder mở rộng nghĩa vụ của doanh nghiệp vượt ra ngoài khuôn khổ cổ đông (Shareholder) để bao hàm toàn bộ hệ sinh thái các bên cùng tồn tại và chịu tác động.";
        } else if (lvl === "Vận dụng") {
          questionText = `[${topic}] Một công ty sữa phát hiện một lô hàng có nguy cơ nhiễm vi sinh vật vượt mức cho phép nhưng chưa có khách hàng nào báo cáo ngộ độc và hạn sử dụng còn tới 6 tháng. Hành động chuẩn mực theo đạo đức kinh doanh là gì?`;
          options = [
            "Chủ động công bố thông tin, lập tức thu hồi toàn bộ lô hàng, bồi thường cho khách hàng và rà soát lại quy trình kiểm soát chất lượng nhà máy",
            "Âm thầm giảm giá 50% để bán tống bán tháo lô hàng cho người tiêu dùng nghèo",
            "Đợi đến khi có người ngộ độc nhập viện mới bắt đầu giải trình và đổ lỗi cho đơn vị vận chuyển",
            "Tiêu hủy hồ sơ kiểm nghiệm vi sinh vật để tránh bị cơ quan thanh tra phát hiện"
          ];
          correct = 0;
          explanation = "Đạo đức kinh doanh đặt an toàn tính mạng và sức khỏe người tiêu dùng lên trên hết; sự minh bạch và chủ động thu hồi bảo vệ uy tín lâu dài của thương hiệu.";
        } else {
          questionText = `[${topic}] Hiện tượng 'Tẩy xanh' (Greenwashing) trong các chiến dịch marketing hiện đại của một số doanh nghiệp vi phạm nghiêm trọng chuẩn mực đạo đức kinh doanh nào?`;
          options = [
            "Tính trung thực và minh bạch: Đưa ra các tuyên bố phóng đại hoặc dối trá về tính thân thiện môi trường của sản phẩm để đánh lừa người tiêu dùng có ý thức sinh thái",
            "Tính độc đoán trong phân công lao động nội bộ",
            "Quy luật cảm ứng qua lại của hệ thần kinh thị giác",
            "Mệnh lệnh tuyệt đối của triết học Phật giáo về sự từ bi"
          ];
          correct = 0;
          explanation = "Greenwashing là hành vi phi đạo đức khi doanh nghiệp chi nhiều tiền cho quảng cáo tự nhận là 'xanh', 'bền vững' trong khi quy trình sản xuất thực tế vẫn gây ô nhiễm nặng nề.";
        }
      } else if (chap.id === 3) {
        // Chương 3: Tổng quan về văn hóa doanh nghiệp
        const topics = [
          "Khái niệm văn hóa và văn hóa doanh nghiệp",
          "Bản chất và các đặc trưng cơ bản của văn hóa doanh nghiệp",
          "Mô hình 3 cấp độ văn hóa doanh nghiệp của Edgar Schein",
          "Cấp độ 1: Các cấu trúc hữu hình / Biểu trưng trực quan (Artifacts)",
          "Cấp độ 2: Các giá trị được tuyên bố (Espoused Values)",
          "Cấp độ 3: Các giả định căn bản ngầm hiểu (Basic Underlying Assumptions)",
          "Chức năng định hướng, liên kết và điều hòa hành vi của VHDN",
          "Vai trò của văn hóa doanh nghiệp đối với lợi thế cạnh tranh",
          "Các loại hình văn hóa doanh nghiệp (Mô hình Cameron & Quinn: Gia đình, Thị trường, Thứ bậc, Sáng tạo)",
          "Mối quan hệ giữa văn hóa dân tộc và văn hóa doanh nghiệp (Geert Hofstede)"
        ];
        const topic = topics[(i - 1) % topics.length];

        if (lvl === "Nhận biết") {
          questionText = `[${topic}] Theo Edgar Schein, cấp độ sâu nhất, khó nhận thấy nhất nhưng lại có sức mạnh chi phối bền vững nhất đối với toàn bộ hành vi của doanh nghiệp là gì?`;
          options = [
            "Các giả định căn bản ngầm hiểu (Basic Underlying Assumptions)",
            "Các cấu trúc hữu hình (Artifacts)",
            "Các giá trị được tuyên bố (Espoused Values)",
            "Đồng phục và logo thương hiệu"
          ];
          correct = 0;
          explanation = "Cấp độ thứ ba là các giả định ngầm hiểu: những niềm tin, nhận thức và giá trị đã ăn sâu vào tiềm thức của tập thể đến mức được mặc nhiên coi là đúng và không cần bàn cãi.";
        } else if (lvl === "Thông hiểu") {
          questionText = `[${topic}] Biểu trưng nào sau đây thuộc cấp độ 'Các cấu trúc hữu hình' (Artifacts) của văn hóa doanh nghiệp?`;
          options = [
            "Kiến trúc trụ sở, đồng phục, logo, khẩu hiệu (slogan), nghi thức chào cờ và câu chuyện truyền thống công ty",
            "Niềm tin vô thức về bản chất con người tốt hay xấu",
            "Triết lý kinh doanh ngầm ẩn trong tâm trí các sáng lập viên",
            "Quy luật phân chia lợi nhuận bí mật giữa các cổ đông"
          ];
          correct = 0;
          explanation = "Cấp độ hữu hình bao gồm tất cả những gì có thể nhìn thấy, nghe thấy, sờ thấy được trong môi trường vật chất và hành vi hàng ngày của doanh nghiệp.";
        } else if (lvl === "Vận dụng") {
          questionText = `[${topic}] Theo mô hình Khung giá trị cạnh tranh (Cameron & Quinn), một doanh nghiệp khởi nghiệp công nghệ (startup) luôn khuyến khích nhân viên thử nghiệm cái mới, chấp nhận rủi ro thất bại và sáng tạo linh hoạt thuộc loại hình văn hóa nào?`;
          options = [
            "Văn hóa Sáng tạo / Đổi mới (Adhocracy Culture)",
            "Văn hóa Thứ bậc / Phân cấp (Hierarchy Culture)",
            "Văn hóa Thị trường / Cạnh tranh khốc liệt (Market Culture)",
            "Văn hóa Gia đình khép kín (Clan Culture)"
          ];
          correct = 0;
          explanation = "Văn hóa Sáng tạo (Adhocracy) định hướng linh hoạt và hướng ngoại, đề cao tinh thần tiên phong, đột phá công nghệ và khả năng thích ứng nhanh.";
        } else {
          questionText = `[${topic}] Một công ty treo rất nhiều biểu ngữ 'Khách hàng là thượng đế' và 'Tôn trọng con người' ở khắp hành lang (giá trị tuyên bố), nhưng thực tế nhân viên luôn coi thường khách nghèo và ban giám đốc phạt trừ lương nhân viên vô căn cứ. Tình trạng này phản ánh lỗ hổng nào trong văn hóa doanh nghiệp?`;
          options = [
            "Sự bất nhất nghiêm trọng giữa 'Giá trị tuyên bố' (Espoused values) và 'Giá trị hành động thực tế' (Values-in-use), dẫn đến sự hoài nghi và xói mòn lòng tin nội bộ",
            "Doanh nghiệp chưa chi đủ tiền may đồng phục đẹp cho nhân viên",
            "Doanh nghiệp đang áp dụng quá thành công văn hóa gia đình thân mật",
            "Khách hàng chưa hiểu được văn hóa thâm sâu của doanh nghiệp"
          ];
          correct = 0;
          explanation = "Khoảng cách giữa lời nói (tuyên bố) và hành động thực tế là căn bệnh phổ biến làm suy yếu văn hóa tổ chức, khiến nhân viên mất niềm tin và làm việc đối phó.";
        }
      } else {
        // Chương 4: Xây dựng và phát triển văn hóa doanh nghiệp
        const topics = [
          "Quy trình các bước xây dựng văn hóa doanh nghiệp từ con số 0",
          "Vai trò tiên quyết của người lãnh đạo / sáng lập viên trong định hình văn hóa",
          "Kỹ thuật truyền thông và lan tỏa các giá trị cốt lõi vào tâm trí nhân viên",
          "Nghi thức, lễ hội và các biểu tượng trong việc củng cố văn hóa",
          "Văn hóa doanh nghiệp trong tuyển dụng và hội nhập nhân sự mới (Onboarding)",
          "Đánh giá và đo lường sức khỏe văn hóa doanh nghiệp (OCAI, Denison)",
          "Thay đổi văn hóa doanh nghiệp khi sáp nhập và mua lại (M&A)",
          "Khắc phục các xung đột văn hóa và rào cản tâm lý khi chuyển đổi văn hóa",
          "Xây dựng văn hóa học tập suốt đời (Learning Organization) theo Peter Senge",
          "Văn hóa doanh nghiệp Việt Nam trong thời kỳ hội nhập kinh tế quốc tế"
        ];
        const topic = topics[(i - 1) % topics.length];

        if (lvl === "Nhận biết") {
          questionText = `[${topic}] Ai là người giữ vai trò kiến trúc sư trưởng, định hình và quyết định hệ giá trị cốt lõi ban đầu của văn hóa doanh nghiệp?`;
          options = ["Người sáng lập / Lãnh đạo cấp cao", "Khách hàng mua sắm hàng ngày", "Nhân viên bảo vệ tòa nhà", "Cơ quan quản lý thuế"];
          correct = 0;
          explanation = "Edgar Schein khẳng định: Lãnh đạo và văn hóa là hai mặt của một đồng xu. Các sáng lập viên truyền tải niềm tin, giá trị và cách giải quyết vấn đề cá nhân của họ vào ADN của tổ chức.";
        } else if (lvl === "Thông hiểu") {
          questionText = `[${topic}] Trong quá trình sáp nhập và mua lại (M&A), tại sao có tới hơn 70% các thương vụ thất bại không đạt được kỳ vọng tài chính ban đầu?`;
          options = [
            "Do sự va chạm và xung đột văn hóa tổ chức không được giải quyết thỏa đáng, dẫn đến sự kháng cự, chảy máu chất xám và giảm sút năng suất",
            "Do các ngân hàng từ chối cung cấp tiền mặt cho thương vụ",
            "Do hai công ty có trụ sở nằm ở hai quận khác nhau",
            "Do nhân viên hai bên từ chối nhận quà tặng ngày thành lập"
          ];
          correct = 0;
          explanation = "Cú sốc văn hóa (Cultural clash) là nguyên nhân hàng đầu khiến M&A thất bại: khi hai hệ giá trị, phong cách làm việc và niềm tin xung đột mà không có chiến lược hòa hợp văn hóa bài bản.";
        } else if (lvl === "Vận dụng") {
          questionText = `[${topic}] Để biến giá trị cốt lõi 'Tinh thần phục vụ tận tâm' từ khẩu hiệu trên tường thành hành vi thực tế của nhân viên hàng ngày, ban lãnh đạo doanh nghiệp cần thiết kế cơ chế nào sau đây?`;
          options = [
            "Tích hợp tiêu chí phục vụ tận tâm vào khung đánh giá năng lực KPI, quy chế khen thưởng, thăng tiến và trực tiếp làm gương trong mọi tình huống giao tiếp",
            "Bắt buộc nhân viên học thuộc lòng định nghĩa giá trị cốt lõi mỗi sáng trước khi vào làm",
            "Phạt tiền nhân viên nào không đọc thuộc khẩu hiệu công ty",
            "Chỉ in thêm thật nhiều tờ rơi và dán khắp các thang máy"
          ];
          correct = 0;
          explanation = "Văn hóa chỉ đi vào đời sống khi nó được 'thể chế hóa' thành quy trình: được đo lường, được khen thưởng, được noi gương từ người lãnh đạo cao nhất.";
        } else {
          questionText = `[${topic}] Phân tích xây dựng 'Tổ chức học tập' (Learning Organization) của Peter Senge: Làm thế nào để một doanh nghiệp chuyển hóa thành một tổ chức có khả năng thích ứng linh hoạt trước biến động khôn lường của thị trường hiện đại?`;
          options = [
            "Khuyến khích tư duy hệ thống, tôn trọng các mô hình tư duy mở, khuyến khích thử nghiệm có kiểm soát và xây dựng tầm nhìn chung gắn kết mọi thành viên",
            "Cấm nhân viên đọc sách báo và khóa hoàn toàn internet tại văn phòng",
            "Thiết lập cơ chế kiểm soát độc đoán để triệt tiêu mọi đề xuất sáng kiến mới",
            "Chỉ tuyển dụng những nhân viên không bao giờ đặt câu hỏi thắc mắc"
          ];
          correct = 0;
          explanation = "Năm kỷ luật của Peter Senge (Tư duy hệ thống, Làm chủ bản thân, Mô hình tinh thần, Xây dựng tầm nhìn chung, Học tập nhóm) giúp tổ chức liên tục mở rộng khả năng kiến tạo tương lai.";
        }
      }

      allQuestions.push({
        id: `DDKD-CH${chap.id}-${String(i).padStart(3, '0')}`,
        subjectId: "ddkd",
        subjectName: "Đạo đức kinh doanh và văn hóa doanh nghiệp",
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

const ddkdQuestions = generateDDKD();
console.log(`Generated ${ddkdQuestions.length} questions for Dao duc kinh doanh va VHDN.`);
fs.writeFileSync(
  path.join(__dirname, '../src/data/questions/ddkd.json'),
  JSON.stringify(ddkdQuestions, null, 2),
  'utf8'
);
