// Giáo trình điện tử: Tâm lý khách hàng (Mã: MH12)
// Bám sát 100% Chương trình môn học MH12, Khoa Quản trị - Kinh doanh, CĐ Kinh tế TP.HCM

export const tlkhTextbook = {
  courseId: 'tlkh',
  courseName: 'Tâm lý khách hàng',
  courseCode: 'MH12',
  credits: 2,
  hours: '45 giờ chuẩn / 55 tiết (15 LT - 38 TH/BT - 2 Kiểm tra)',
  department: 'Khoa Quản trị - Kinh doanh',
  instructor: 'ThS. Huỳnh Thị Thiệt',
  introduction: `Tâm lý khách hàng là môn học chuyên môn cốt lõi của ngành Marketing và Quản trị kinh doanh. Môn học trang bị hệ thống tri thức chuyên sâu về hành vi tiêu dùng, quá trình ra quyết định mua sắm, các nhân tố tâm lý chi phối động cơ, cá tính, cảm xúc, nhận thức và thái độ của khách hàng, từ đó giúp người học xây dựng các chiến lược tiếp thị, định vị thương hiệu và chăm sóc khách hàng xuất sắc.`,
  objectives: {
    knowledge: [
      'A1. Trình bày được các khái niệm, thuật ngữ chuyên môn, kiến thức cơ bản về tâm lý khách hàng.',
      'A2. Phân tích được tầm quan trọng của nghiên cứu tâm lý khách hàng.',
      'A3. Xác định được các yếu tố ảnh hưởng tâm lý khách hàng và mối liên hệ với việc xây dựng chiến lược marketing.',
      'A4. Trình bày được bản chất của động cơ mua hàng và các lý thuyết về động cơ mua hàng.',
      'A5. Giải thích được tính cách là gì và hiểu biết thêm một số lý thuyết về cá tính, tính cách.',
      'A6. Trình bày được bản chất của nhận thức và các đặc điểm chính của nhận thức.',
      'A7. Giải thích được sự liên quan của nhận thức đối với chiến lược Marketing.',
      'A8. Giải thích được các phương pháp ứng dụng để thay đổi thái độ.'
    ],
    skills: [
      'B1. Xác định được yếu tố tâm lý khách hàng trong tình huống cụ thể.',
      'B2. Xác định được động cơ mua hàng trong thực tiễn doanh nghiệp.',
      'B3. Xác định được cá tính của khách hàng trong thực tiễn doanh nghiệp.',
      'B4. Áp dụng được phương pháp thay đổi thái độ của khách hàng.',
      'B5. Vận dụng nghiên cứu trên mô tả một số chiến lược marketing mà doanh nghiệp đang sử dụng nhằm tác động tâm lý nhóm khách hàng mục tiêu.'
    ],
    responsibility: [
      'C1. Tuân thủ quy trình làm việc và kỷ luật nơi làm việc.',
      'C2. Rèn luyện tính cẩn thận, tỉ mỉ trong thu thập dữ liệu khách hàng.',
      'C3. Tuân thủ đạo đức nghề nghiệp marketing, không lừa dối người tiêu dùng.'
    ]
  },
  chapters: [
    {
      id: 1,
      title: 'Chương 1: Tổng quan tâm lý học khách hàng',
      summary: 'Chương 1 làm rõ các khái niệm căn bản về khách hàng và tâm lý khách hàng, phân tích tầm quan trọng sống còn của việc thấu hiểu tâm lý người mua trong kỷ nguyên số, đồng thời giới thiệu các công cụ, kỹ thuật nghiên cứu thị trường tiên tiến.',
      keyTerms: [
        { term: 'Khách hàng', definition: 'Cá nhân hoặc tổ chức có nhu cầu, có khả năng thanh toán và thực hiện hành vi mua sắm hàng hóa/dịch vụ trên thị trường.' },
        { term: 'Tâm lý khách hàng', definition: 'Toàn bộ các hiện tượng tinh thần (nhận thức, cảm xúc, động cơ, thái độ) nảy sinh trong quá trình tiếp xúc, lựa chọn, mua và tiêu dùng sản phẩm.' }
      ],
      mindmapSvg: `<svg viewBox="0 0 800 240" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="240" rx="16" fill="#F1EAFE"/>
        <rect x="30" y="25" width="220" height="190" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="140" y="55" fill="#32105F" font-size="13" font-weight="bold" text-anchor="middle">1.1 và 1.2. KHÁI NIỆM</text>
        <text x="140" y="90" fill="#6633A6" font-size="11" text-anchor="middle">• 1.1. Khách hàng (B2C và B2B)</text>
        <text x="140" y="125" fill="#6633A6" font-size="11" text-anchor="middle">• Người tiêu dùng cuối cùng</text>
        <text x="140" y="155" fill="#6633A6" font-size="11" text-anchor="middle">• 1.2. Tâm lý khách hàng</text>
        <text x="140" y="185" fill="#6633A6" font-size="11" text-anchor="middle">• Lăng kính chủ quan của người mua</text>
        <path d="M250 120 L300 120" stroke="#8B5CF6" stroke-width="3"/>
        <rect x="300" y="25" width="230" height="190" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="415" y="55" fill="#32105F" font-size="13" font-weight="bold" text-anchor="middle">1.3. TẦM QUAN TRỌNG</text>
        <text x="415" y="90" fill="#6633A6" font-size="11" text-anchor="middle">• Tối ưu hóa chiến lược Marketing 4P</text>
        <text x="415" y="120" fill="#6633A6" font-size="11" text-anchor="middle">• Định vị thương hiệu trúng đích</text>
        <text x="415" y="150" fill="#6633A6" font-size="11" text-anchor="middle">• Nâng cao trải nghiệm khách hàng (CX)</text>
        <text x="415" y="180" fill="#6633A6" font-size="11" text-anchor="middle">• Xây dựng lòng trung thành (LTV)</text>
        <path d="M530 120 L570 120" stroke="#8B5CF6" stroke-width="3"/>
        <rect x="570" y="25" width="200" height="190" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="670" y="55" fill="#32105F" font-size="13" font-weight="bold" text-anchor="middle">1.4. CÔNG CỤ NGHIÊN CỨU</text>
        <text x="670" y="90" fill="#6633A6" font-size="11" text-anchor="middle">• Phỏng vấn nhóm tập trung (FGD)</text>
        <text x="670" y="120" fill="#6633A6" font-size="11" text-anchor="middle">• Quan sát hành vi tại điểm bán</text>
        <text x="670" y="150" fill="#6633A6" font-size="11" text-anchor="middle">• Bản đồ hành trình (Customer Journey)</text>
        <text x="670" y="180" fill="#6633A6" font-size="11" text-anchor="middle">• Phân tích dữ liệu lớn (Big Data)</text>
      </svg>`,
      sections: [
        {
          id: '1.1',
          title: '1.1. Khách hàng',
          content: `Khách hàng (Customer) là đối tượng tiếp nhận sản phẩm, dịch vụ của doanh nghiệp thông qua quan hệ giao dịch thương mại:
- Phân biệt giữa "Khách hàng" (Customer) và "Người tiêu dùng" (Consumer):
  + Khách hàng: Người chi tiền thực hiện hành vi mua sắm hàng hóa (có thể mua cho mình hoặc mua cho người khác).
  + Người tiêu dùng: Người trực tiếp sử dụng, thụ hưởng giá trị sử dụng của sản phẩm (ví dụ: cha mẹ mua sữa bột cho con nhỏ; cha mẹ là khách hàng, em bé là người tiêu dùng).
- Hai nhóm khách hàng chính trên thị trường:
  1. Khách hàng cá nhân (Thị trường B2C): Mua để phục vụ nhu cầu sinh hoạt cá nhân hoặc gia đình, chịu tác động mạnh bởi cảm xúc, thương hiệu và ý kiến người thân.
  2. Khách hàng tổ chức / doanh nghiệp (Thị trường B2B): Mua phục vụ sản xuất hoặc bán buôn, quyết định mang tính lý tính cao, tuân thủ quy trình đấu thầu và hội đồng mua sắm.`,
          examples: 'Một người phụ nữ đến cửa hàng PNJ mua chiếc lắc tay vàng làm quà cưới cho em gái: Chị ấy là khách hàng (người quyết định mua và thanh toán), còn cô em gái là người thụ hưởng trực tiếp sản phẩm.',
          caseStudy: 'Hãng xe điện VinFast nghiên cứu riêng biệt giữa "khách hàng cá nhân mua xe gia đình" (quan tâm tiện nghi, bảo an trẻ em) và "khách hàng doanh nghiệp GSM/Taxi Xanh SM" (quan tâm tổng chi phí sở hữu TCO, độ bền pin và thời gian sạc).'
        },
        {
          id: '1.2',
          title: '1.2. Tâm lý khách hàng',
          content: `Tâm lý khách hàng là phản ánh các hiện tượng tinh thần xuất hiện trước, trong và sau quá trình mua sắm:
- Đặc điểm của tâm lý khách hàng:
  + Tính đa dạng và biến đổi liên tục theo thu nhập, lứa tuổi, xu hướng xã hội.
  + Tính tiềm ẩn: Khách hàng thường không nói ra hết những mong muốn sâu kín của họ.
  + Tính bị tác động: Dễ bị lôi cuốn bởi không gian mua sắm, âm nhạc, lời tư vấn và hiệu ứng tâm lý đám đông.
- Tiến trình 5 bước ra quyết định mua hàng của khách hàng:
  1. Nhận biết nhu cầu (Need recognition).
  2. Tìm kiếm thông tin (Information search).
  3. Đánh giá các phương án thay thế (Evaluation of alternatives).
  4. Quyết định mua sắm (Purchase decision).
  5. Hành vi sau khi mua (Post-purchase behavior): Sự thỏa mãn hoặc bất hòa nhận thức sau mua (Cognitive dissonance).`,
          examples: 'Khách hàng bước vào siêu thị chỉ định mua 1 chai nước ngọt nhưng lại ra về với cả giỏ bánh kẹo do bị tác động bởi cách trưng bày bắt mắt tại đầu kệ (End-cap display) và hương thơm bánh nướng.',
          caseStudy: 'Sàn thương mại điện tử Shopee khai thác tâm lý thích "săn deal hời" bằng các khung giờ Flash Sale (0h - 9h - 12h - 21h), tạo cảm giác cấp bách kích hoạt hành vi mua ngẫu hứng.'
        },
        {
          id: '1.3',
          title: '1.3. Tầm quan trọng nghiên cứu tâm lý học khách hàng',
          content: `Nghiên cứu tâm lý khách hàng là chìa khóa sống còn quyết định sự thành bại của doanh nghiệp trong nền kinh tế thị trường cạnh tranh gay gắt:
- Giúp doanh nghiệp định hình sản phẩm đúng với nhu cầu thực chất (Product-Market Fit).
- Giúp thiết lập chính sách giá tâm lý phù hợp (ví dụ: định giá số 9 thần tài, giá mồi nhử - Decoy pricing).
- Giúp thiết kế thông điệp truyền thông quảng cáo chạm đến "điểm đau" (Pain points) và khát khao của người mua.
- Giúp nâng cao trải nghiệm khách hàng (Customer Experience - CX), biến khách hàng mua một lần thành đại sứ thương hiệu trung thành (Brand Advocate).`,
          examples: 'Nhãn hàng Biti\'s từng bị coi là "nồi đồng cối đá" dành cho người già. Nhờ nghiên cứu sâu tâm lý giới trẻ khao khát đi để trải nghiệm và khẳng định bản thân, Biti\'s đã hồi sinh ngoạn mục với chiến dịch "Đi để trở về" và dòng sản phẩm Biti\'s Hunter.',
          caseStudy: 'Tập đoàn Apple không chỉ bán chiếc điện thoại iPhone mà bán một trải nghiệm đẳng cấp, cảm giác thuộc về nhóm người tiên phong, sáng tạo thông qua việc thấu hiểu tâm lý khao khát khẳng định bản ngã lý tưởng của khách hàng.'
        },
        {
          id: '1.4',
          title: '1.4. Công cụ/kỹ thuật nghiên cứu tâm lý học khách hàng',
          content: `Các phương pháp hiện đại được sử dụng để khám phá "hộp đen ý thức" của khách hàng:
1. Thảo luận nhóm tập trung (Focus Group Discussion - FGD): Mời 6-8 khách hàng mục tiêu thảo luận sâu về sản phẩm dưới sự dẫn dắt của chuyên gia tâm lý.
2. Phỏng vấn sâu (In-depth Interview - IDI): Phỏng vấn 1-1 để khai thác những động cơ thầm kín, lý do tế nhị mà khách hàng ngại nói trước đám đông.
3. Bản đồ hành trình khách hàng (Customer Journey Map - CJM): Trực quan hóa toàn bộ các điểm chạm (Touchpoints) từ lúc khách hàng tìm kiếm, cân nhắc, mua sắm đến khi bảo hành.
4. Nghiên cứu nhân chủng học tiêu dùng (Ethnographic Research): Chuyên viên đến tận nhà, cùng đi chợ và nấu ăn với người tiêu dùng để quan sát hành vi tự nhiên nhất.
5. Công nghệ thần kinh tiếp thị (Neuromarketing): Ứng dụng theo dõi ánh mắt (Eye-tracking), đo sóng não (EEG) và phản ứng da sinh học để đo lường cảm xúc thật của khách hàng trước bao bì và quảng cáo.`,
          examples: 'Hãng bột giặt OMO cử chuyên viên nghiên cứu sống cùng các bà mẹ nông thôn Việt Nam 3 ngày để quan sát cách họ giặt quần áo dính bùn đất, từ đó phát triển công thức giặt xả xoáy bay vết bẩn cứng đầu.',
          caseStudy: 'Chuỗi rạp chiếu phim CGV Việt Nam sử dụng hệ thống máy quét ánh mắt (Eye-tracking) để bố trí lại poster phim bom tấn tại sảnh chờ, tối ưu hóa điểm dừng mắt của khán giả vào khu vực quầy bắp nước.'
        }
      ],
      reviewQuestions: [
        '1. Phân biệt sự khác nhau giữa "Khách hàng" và "Người tiêu dùng". Cho ví dụ minh họa trong thực tế.',
        '2. Trình bày tiến trình 5 bước ra quyết định mua hàng của người tiêu dùng và ý nghĩa của từng bước.',
        '3. Tại sao nghiên cứu tâm lý khách hàng lại có ý nghĩa quyết định đối với sự tồn tại của doanh nghiệp?'
      ],
      practicalExercise: 'Hãy chọn một thương hiệu bán lẻ bạn thường mua sắm (ví dụ: Phúc Long, Highlands Coffee, Uniqlo) và vẽ lại Bản đồ hành trình khách hàng (CJM) gồm 5 giai đoạn: Nhận biết, Tìm kiếm, Trải nghiệm tại quán, Thanh toán và Sau khi mua.'
    },
    {
      id: 2,
      title: 'Chương 2: Động cơ mua hàng',
      summary: 'Chương 2 phân tích bản chất của động cơ tiêu dùng, sự chuyển biến từ nhu cầu sang động cơ và các lý thuyết động cơ kinh điển (Tháp Maslow, Freud, McClelland) ứng dụng trong hoạch định chiến lược marketing.',
      keyTerms: [
        { term: 'Nhu cầu', definition: 'Cảm giác thiếu hụt một thứ gì đó mà con người cảm nhận được và cần được thỏa mãn.' },
        { term: 'Động cơ mua hàng', definition: 'Lực lượng thúc đẩy bên trong, thôi thúc cá nhân hành động mua sắm nhằm thỏa mãn nhu cầu đang bức thiết.' }
      ],
      mindmapSvg: `<svg viewBox="0 0 800 240" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="240" rx="16" fill="#F1EAFE"/>
        <rect x="30" y="30" width="340" height="180" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="200" y="60" fill="#32105F" font-size="14" font-weight="bold" text-anchor="middle">2.1. BẢN CHẤT CỦA ĐỘNG CƠ</text>
        <text x="200" y="95" fill="#6633A6" font-size="12" text-anchor="middle">• Nhu cầu -> Ước muốn -> Động cơ</text>
        <text x="200" y="125" fill="#6633A6" font-size="12" text-anchor="middle">• Động cơ lý tính vs Cảm tính</text>
        <text x="200" y="155" fill="#6633A6" font-size="12" text-anchor="middle">• Động cơ tích cực vs Tiêu cực</text>
        <text x="200" y="185" fill="#6633A6" font-size="12" text-anchor="middle">• Xung đột động cơ (Tiếp cận - Tránh né)</text>
        <path d="M370 120 L430 120" stroke="#8B5CF6" stroke-width="3"/>
        <rect x="430" y="30" width="340" height="180" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="600" y="60" fill="#32105F" font-size="14" font-weight="bold" text-anchor="middle">2.2. LÝ THUYẾT và CHIẾN LƯỢC</text>
        <text x="600" y="95" fill="#6633A6" font-size="12" text-anchor="middle">• Tháp nhu cầu 5 tầng Maslow</text>
        <text x="600" y="125" fill="#6633A6" font-size="12" text-anchor="middle">• Thuyết tiềm thức Sigmund Freud</text>
        <text x="600" y="155" fill="#6633A6" font-size="12" text-anchor="middle">• Thuyết 3 nhu cầu David McClelland</text>
        <text x="600" y="185" fill="#6633A6" font-size="12" text-anchor="middle">• Chiến lược khơi gợi nhu cầu tiềm ẩn</text>
      </svg>`,
      sections: [
        {
          id: '2.1',
          title: '2.1. Bản chất của động cơ',
          content: `Động cơ (Motivation) là sức mạnh thúc đẩy bên trong kích hoạt và định hướng hành vi của người tiêu dùng hướng tới mục tiêu:
- Tiến trình hình thành động cơ: Nhu cầu chưa được thỏa mãn tạo ra trạng thái căng thẳng tâm lý (Tension) -> Cơ thể tìm kiếm mục tiêu giải tỏa -> Hình thành động cơ hành động mua sắm -> Thỏa mãn nhu cầu -> Căng thẳng giảm xuống.
- Phân loại động cơ mua hàng:
  1. Động cơ lý tính (Rational motives): Dựa trên các tiêu chí kinh tế, tính năng, độ bền, sự tiện dụng và giá thành sản phẩm.
  2. Động cơ cảm tính (Emotional motives): Dựa trên cảm xúc cá nhân, niềm kiêu hãnh, địa vị xã hội, sự an tâm và tình yêu thương.
- Các dạng xung đột động cơ thường gặp:
  + Xung đột tiếp cận - tiếp cận: Khách hàng phải chọn một trong hai món đồ đều rất yêu thích.
  + Xung đột tiếp cận - tránh né: Khách hàng thích sản phẩm nhưng sợ hậu quả tiêu cực (thích ăn bánh ngọt nhưng sợ béo phì).
  + Xung đột tránh né - tránh né: Khách hàng buộc phải chọn một trong hai phương án không mong muốn (sửa xe cũ tốn kém hay vay tiền mua xe mới).`,
          examples: 'Khách hàng mua bảo hiểm nhân thọ Manulife không phải vì bản hợp đồng giấy tờ mà vì động cơ cảm tính: mong muốn bảo vệ tương lai an toàn cho con cái khi có rủi ro bất ngờ.',
          caseStudy: 'Các hãng trà sữa giải quyết xung đột "tiếp cận - tránh né" của khách hàng trẻ bằng cách cho phép tùy chọn 30% đường, 0% đường ăn kiêng và sữa hạt không béo, giúp khách hàng thoải mái thưởng thức mà không lo tăng cân.'
        },
        {
          id: '2.2',
          title: '2.2. Lý thuyết động cơ và chiến lược',
          content: `Ba học thuyết động cơ kinh điển được ứng dụng rộng rãi trong hoạch định chiến lược tiếp thị:

1. Thuyết Tháp nhu cầu của Abraham Maslow:
- Tầng 1: Nhu cầu sinh học (Ăn, uống, ngủ, nơi ở) -> Tiếp thị các mặt hàng thiết yếu, lương thực.
- Tầng 2: Nhu cầu an toàn (Bảo vệ sức khỏe, tài sản, việc làm) -> Bảo hiểm, thực phẩm sạch, an ninh gia đình.
- Tầng 3: Nhu cầu xã hội (Gắn kết, tình yêu thương, thuộc về tập thể) -> Mạng xã hội, quà tặng gắn kết bạn bè.
- Tầng 4: Nhu cầu được tôn trọng (Địa vị, danh tiếng, thành đạt) -> Xe sang, thời trang hàng hiệu cao cấp.
- Tầng 5: Nhu cầu tự thể hiện (Phát huy tiềm năng tối đa, sáng tạo) -> Khóa học kỹ năng, du lịch khám phá mạo hiểm.

2. Thuyết động cơ tiềm thức của Sigmund Freud:
- Hành vi tiêu dùng chịu sự chi phối mạnh mẽ của các ham muốn vô thức bị dồn nén. Khách hàng thường hợp lý hóa quyết định mua cảm tính bằng những lý lẽ bề ngoài có vẻ logic.

3. Thuyết 3 nhu cầu của David McClelland:
- Nhu cầu thành tựu (Thích vượt thử thách) -> Tiếp thị sản phẩm rèn luyện thể thao, chinh phục đỉnh cao.
- Nhu cầu quyền lực (Thích chi phối người khác) -> Tiếp thị sản phẩm phiên bản giới hạn (Limited Edition), thẻ VIP đặc quyền.
- Nhu cầu thân thuộc (Thích hòa nhập) -> Tiếp thị các dịch vụ cộng đồng, câu lạc bộ người dùng.`,
          examples: 'Ngân hàng Techcombank tung ra dòng thẻ tín dụng kim loại Techcombank Visa Signature với thiết kế tinh xảo dành cho phân khúc khách hàng thượng lưu nhằm đánh trúng tầng nhu cầu "được tôn trọng và quyền lực".',
          caseStudy: 'Chiến dịch "Share a Coke" (In tên bạn lên lon Coca-Cola) đã kích hoạt đồng thời nhu cầu khẳng định bản thân và nhu cầu xã hội (kết nối bạn bè), tạo nên cơn sốt bán hàng bùng nổ trên toàn cầu.'
        }
      ],
      reviewQuestions: [
        '1. Trình bày tiến trình chuyển hóa từ nhu cầu sang động cơ mua hàng của người tiêu dùng.',
        '2. Phân tích 5 tầng nhu cầu của Maslow và lấy ví dụ về sản phẩm tương ứng với từng tầng.',
        '3. Xung đột tiếp cận - tránh né là gì? Doanh nghiệp có thể áp dụng chiến lược marketing nào để hóa giải xung đột này?'
      ],
      practicalExercise: 'Hãy phân tích động cơ mua một chiếc điện thoại thông minh gần đây của bạn: Động cơ nào là lý tính, động cơ nào là cảm tính và nó thỏa mãn tầng nào trong Tháp Maslow?'
    },
    {
      id: 3,
      title: 'Chương 3: Cá tính, cảm xúc',
      summary: 'Chương 3 đi sâu nghiên cứu cá tính và các trường phái tiếp cận cá tính người tiêu dùng, mối liên hệ giữa cá tính thương hiệu với bản ngã khách hàng, các cung bậc cảm xúc và nghệ thuật Marketing cảm xúc (Emotional Marketing).',
      keyTerms: [
        { term: 'Cá tính người tiêu dùng', definition: 'Tổ hợp các nét đặc trưng tâm lý bên trong ổn định và nhất quán, quy định phương thức phản ứng của khách hàng trước môi trường xung quanh.' },
        { term: 'Cá tính thương hiệu', definition: 'Tập hợp các đặc tính mang tính nhân cách con người được gán cho một thương hiệu cụ thể (mô hình Aaker).' },
        { term: 'Marketing cảm xúc', definition: 'Chiến lược tiếp thị tập trung khơi gợi các rung cảm sâu sắc nhằm xây dựng mối liên kết gắn bó bền chặt giữa khách hàng và thương hiệu.' }
      ],
      mindmapSvg: `<svg viewBox="0 0 800 240" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="240" rx="16" fill="#F1EAFE"/>
        <rect x="20" y="25" width="230" height="190" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="135" y="55" fill="#32105F" font-size="12" font-weight="bold" text-anchor="middle">3.1 - 3.3. CÁ TÍNH TIÊU DÙNG</text>
        <text x="135" y="85" fill="#6633A6" font-size="10" text-anchor="middle">• 3.1. Tiếp cận đa đặc điểm (Big Five)</text>
        <text x="135" y="115" fill="#6633A6" font-size="10" text-anchor="middle">• 3.2. Tiếp cận một đặc điểm</text>
        <text x="135" y="145" fill="#6633A6" font-size="10" text-anchor="middle">• 3.3. Áp dụng cá tính trong nghiệp vụ</text>
        <text x="135" y="175" fill="#32105F" font-size="10" font-weight="bold" text-anchor="middle">• Mô hình 5 cá tính thương hiệu Aaker</text>
        <path d="M250 120 L290 120" stroke="#8B5CF6" stroke-width="3"/>
        <rect x="290" y="25" width="230" height="190" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="405" y="55" fill="#32105F" font-size="12" font-weight="bold" text-anchor="middle">3.4. THỂ LOẠI CẢM XÚC</text>
        <text x="405" y="85" fill="#6633A6" font-size="10" text-anchor="middle">• Cảm xúc tích cực: Hào hứng, tự hào</text>
        <text x="405" y="115" fill="#6633A6" font-size="10" text-anchor="middle">• Cảm xúc ấm áp, hoài niệm (Nostalgia)</text>
        <text x="405" y="145" fill="#6633A6" font-size="10" text-anchor="middle">• Nỗi sợ hãi (Fear appeal)</text>
        <text x="405" y="175" fill="#6633A6" font-size="10" text-anchor="middle">• Tâm lý sợ bỏ lỡ cơ hội (FOMO)</text>
        <path d="M520 120 L560 120" stroke="#8B5CF6" stroke-width="3"/>
        <rect x="560" y="25" width="210" height="190" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="665" y="55" fill="#32105F" font-size="12" font-weight="bold" text-anchor="middle">3.5. MARKETING CẢM XÚC</text>
        <text x="665" y="85" fill="#6633A6" font-size="10" text-anchor="middle">• Quảng cáo chạm vào trái tim</text>
        <text x="665" y="115" fill="#6633A6" font-size="10" text-anchor="middle">• Kể chuyện thương hiệu (Storytelling)</text>
        <text x="665" y="145" fill="#6633A6" font-size="10" text-anchor="middle">• Mua sắm ngẫu hứng (Impulse buying)</text>
        <text x="665" y="175" fill="#32105F" font-size="10" font-weight="bold" text-anchor="middle">• Gắn kết lòng trung thành</text>
      </svg>`,
      sections: [
        {
          id: '3.1',
          title: '3.1. Phương pháp tiếp cận đa đặc điểm',
          content: `Phương pháp này nhìn nhận cá tính được cấu thành từ tổ hợp nhiều nét tính cách khác nhau:
- Mô hình 5 nhân tố tính cách lớn (Big Five Personality Model):
  1. Hướng ngoại (Extraversion): Năng động, thích giao lưu, nhiệt huyết -> Thích sản phẩm mang tính xã hội, thời trang nổi bật.
  2. Dễ chịu / Hòa đồng (Agreeableness): Tận tụy, thấu hiểu, vị tha -> Thích thương hiệu thân thiện, có trách nhiệm xã hội.
  3. Tận tâm / Cẩn trọng (Conscientiousness): Kỷ luật, chu đáo, ngăn nắp -> Quan tâm chất lượng, cam kết bảo hành và chi tiết kỹ thuật.
  4. Ổn định cảm xúc (Emotional Stability / Neuroticism): Khả năng chịu áp lực, điềm tĩnh -> Thích giải pháp an toàn, bảo hiểm, chăm sóc sức khỏe.
  5. Sẵn sàng trải nghiệm (Openness to experience): Sáng tạo, tò mò, thích cái mới -> Khách hàng tiên phong thử nghiệm sản phẩm công nghệ mới.`,
          examples: 'Khách hàng có điểm cao về "Sẵn sàng trải nghiệm" luôn là nhóm người xếp hàng đầu tiên mua kính thực tế ảo Apple Vision Pro ngay ngày mở bán.',
          caseStudy: 'Netflix sử dụng thuật toán phân tích hành vi xem phim kết hợp nét tính cách người dùng để đề xuất các bộ phim phiêu lưu mạo hiểm cho nhóm hướng ngoại và phim tài liệu sâu lắng cho nhóm tận tâm.'
        },
        {
          id: '3.2',
          title: '3.2. Phương pháp tiếp cận một đặc điểm',
          content: `Phương pháp này tập trung đo lường một nét tính cách đặc trưng cụ thể có liên quan trực tiếp đến hành vi mua sắm:
- Tính độc lập nhận thức (Need for Cognition - NFC): Những khách hàng có NFC cao thích đọc kỹ thông tin kỹ thuật, so sánh tính năng; khách hàng có NFC thấp bị cuốn hút bởi hình ảnh bắt mắt và người nổi tiếng.
- Tính chủ nghĩa duy vật (Materialism): Mức độ coi trọng tài sản vật chất như biểu tượng của sự thành công và hạnh phúc.
- Tính tự tôn cá nhân (Self-esteem) và Khuynh hướng thích đổi mới (Innovativeness).`,
          examples: 'Người tiêu dùng có tính chủ nghĩa duy vật cao sẵn sàng chi trả khoản tiền lớn mua đồng hồ Rolex hoặc túi xách Louis Vuitton để khẳng định vị thế trong xã hội.',
          caseStudy: 'Quảng cáo xe máy Yamaha Exciter tập trung đánh vào một nét tính cách đơn lẻ: "Tinh thần dũng mãnh, dẫn đầu xu hướng" của nam thanh niên Việt Nam.'
        },
        {
          id: '3.3',
          title: '3.3. Áp dụng cá tính trong nghiệp vụ',
          content: `Ứng dụng lớn nhất của cá tính trong marketing là xây dựng Cá tính thương hiệu (Brand Personality) theo Jennifer Aaker gồm 5 chiều kích:
1. Chân thành (Sincerity): Thực tế, trung thực, lành mạnh, vui tươi (ví dụ: Vinamilk, Hallmark).
2. Hào hứng (Excitement): Táo bạo, sôi nổi, giàu trí tưởng tượng, cập nhật (ví dụ: Red Bull, Apple).
3. Năng lực (Competence): Đáng tin cậy, thông minh, thành công (ví dụ: IBM, Toyota, Intel).
4. Tinh tế (Sophistication): Cao cấp, quyến rũ, sang trọng (ví dụ: Chanel, Mercedes-Benz).
5. Gồ ghề / Bền bỉ (Ruggedness): Phong trần, mạnh mẽ, ngoài trời (ví dụ: Jeep, Timberland, Biti's Hunter).

Thuyết Tự ý niệm (Self-concept): Khách hàng có xu hướng lựa chọn những thương hiệu có cá tính tương đồng với "Bản ngã thực tế" (họ là ai) hoặc phản chiếu "Bản ngã lý tưởng" (hình tượng họ muốn trở thành).`,
          examples: 'Một doanh nhân trẻ mua xe hơi Mercedes-Benz màu đen lịch lãm để thể hiện nét tính cách "Tinh tế và Thành công" trước các đối tác kinh doanh.',
          caseStudy: 'Chiến dịch Biti\'s Hunter định hình cá tính thương hiệu "Gồ ghề, phóng khoáng và tràn đầy năng lượng", hoàn toàn đồng điệu với thế hệ trẻ đam mê xê dịch và khám phá Việt Nam.'
        },
        {
          id: '3.4',
          title: '3.4. Các thể loại cảm xúc',
          content: `Cảm xúc của khách hàng là những phản ứng tâm sinh lý có cường độ mạnh, xuất hiện tương đối tự phát và gắn liền với các trạng thái đánh giá tích cực hoặc tiêu cực trước sản phẩm, dịch vụ hay thông điệp truyền thông.
- Mô hình phân loại cảm xúc theo khung PAD (Mehrabian và Russell):
  + Pleasure (Sự hài lòng, thích thú): Mức độ cảm thấy vui vẻ, thỏa mãn hay khó chịu khi trải nghiệm sản phẩm.
  + Arousal (Mức độ hưng phấn): Trạng thái năng lượng từ bình thản, thư giãn đến phấn khích, hồi hộp.
  + Dominance (Cảm giác làm chủ): Mức độ khách hàng cảm thấy tự do, tự tin kiểm soát lựa chọn của mình.
- Các thể loại cảm xúc chủ yếu được nghiên cứu trong tâm lý khách hàng:
  + Cảm xúc tích cực hướng tới gắn kết: Vui mừng, hào hứng, tự hào, ấm áp, yêu thương gia đình và lòng tri ân.
  + Cảm xúc hoài niệm (Nostalgia): Gợi nhớ ký ức tuổi thơ và những giá trị truyền thống gần gũi.
  + Cảm xúc lo âu, sợ hãi (Fear appeal): Thường xuất hiện trong quyết định mua bảo hiểm, chăm sóc y tế, an ninh và sản phẩm bảo vệ sức khỏe.
  + Cảm xúc ngạc nhiên, thích thú: Tạo điểm nhấn trí nhớ mạnh mẽ khi khách hàng trải nghiệm tính năng vượt kỳ vọng.`,
          examples: 'Quảng cáo Tết của bánh AFC hay dầu ăn Neptune đánh trúng cảm xúc hoài niệm và tình thân gia đình sum vầy: "Về nhà đón Tết - Gia đình là trên hết", khiến người xem xúc động rơi nước mắt.',
          caseStudy: 'Nhãn hàng Lifebuoy sử dụng khéo léo thông điệp cảnh báo nỗi sợ vi khuẩn lây bệnh cho trẻ nhỏ kết hợp cảm xúc yêu thương của người mẹ để định vị nước rửa tay thành thói quen bảo vệ gia đình.'
        },
        {
          id: '3.5',
          title: '3.5. Cảm xúc và chiến lược Marketing',
          content: `Trong bối cảnh các sản phẩm ngày càng tương đồng về đặc tính kỹ thuật, chiến lược tiếp thị dựa trên cảm xúc (Emotional Marketing) đóng vai trò tạo lợi thế khác biệt bền vững:
- Vai trò của cảm xúc trong hành vi tiêu dùng: Cảm xúc hoạt động như chất xúc tác rút ngắn quá trình cân nhắc lý tính, gia tăng mức độ ghi nhớ quảng cáo và củng cố lòng trung thành với thương hiệu.
- Nghệ thuật kể chuyện thương hiệu (Brand Storytelling): Xây dựng mạch truyện chân thực, trong đó khách hàng là nhân vật trung tâm vượt qua trở ngại cùng sự đồng hành của thương hiệu.
- Thiết kế không gian trải nghiệm tại điểm bán (Store Atmospherics): Phối hợp ánh sáng, âm nhạc, màu sắc và mùi hương để nâng cao mức độ hài lòng (Pleasure) và thúc đẩy hành vi mua sắm ngẫu hứng (Impulse buying).
- Quản trị cảm xúc tiêu cực sau mua: Xây dựng quy trình xử lý khiếu nại nhanh chóng, chân thành để chuyển hóa sự thất vọng thành niềm tin và gắn bó lâu dài (Nghịch lý phục hồi dịch vụ - Service Recovery Paradox).`,
          examples: 'Khách hàng ghé rạp xem phim rủ nhau mua thêm ly nước ngọt và bắp rang bơ khổng lồ vì mùi thơm ngào ngạt của bắp bơ và bầu không khí náo nhiệt kích hoạt cảm xúc mua sắm ngẫu hứng.',
          caseStudy: 'Chiến dịch "Real Beauty" của Dove tôn vinh vẻ đẹp tự nhiên của phụ nữ không phụ thuộc vào chuẩn mực người mẫu đã tạo ra làn sóng đồng cảm toàn cầu, đưa doanh số Dove tăng trưởng gấp đôi.'
        }
      ],
      reviewQuestions: [
        '1. Trình bày mô hình 5 nhân tố tính cách Big Five và ứng dụng phân đoạn khách hàng mục tiêu.',
        '2. Phân tích 5 chiều kích cá tính thương hiệu theo Jennifer Aaker và lấy ví dụ cho từng chiều kích.',
        '3. Làm thế nào để doanh nghiệp vận dụng marketing cảm xúc vào chiến dịch quảng bá dịp Tết tại Việt Nam?'
      ],
      practicalExercise: 'Hãy chọn một thương hiệu Việt Nam (ví dụ: Vinamilk, Trung Nguyên, Biti\'s) và phân tích cá tính thương hiệu của họ theo mô hình Aaker, chỉ rõ cách họ thể hiện cá tính đó qua logo, màu sắc và thông điệp truyền thông.'
    },
    {
      id: 4,
      title: 'Chương 4: Nhận thức',
      summary: 'Chương 4 làm rõ bản chất nhận thức của người tiêu dùng, quá trình 3 giai đoạn xử lý thông tin (tiếp xúc, chú ý, hiểu/diễn giải) và ứng dụng nhận thức thị giác, thính giác, giá tâm lý vào chiến lược tiếp thị.',
      keyTerms: [
        { term: 'Nhận thức của khách hàng', definition: 'Quá trình khách hàng tiếp nhận, tổ chức và diễn giải các kích thích từ môi trường để tạo nên một bức tranh có ý nghĩa về sản phẩm và thương hiệu.' },
        { term: 'Sự chú ý có chọn lọc', definition: 'Cơ chế sàng lọc tâm lý, trong đó khách hàng chỉ tập trung vào một phần nhỏ các thông điệp có liên quan trực tiếp đến nhu cầu của họ.' },
        { term: 'Ngưỡng sai biệt (JND)', definition: 'Mức độ biến đổi nhỏ nhất giữa hai kích thích mà người tiêu dùng có thể nhận biết được.' }
      ],
      mindmapSvg: `<svg viewBox="0 0 800 240" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="240" rx="16" fill="#F1EAFE"/>
        <rect x="25" y="30" width="165" height="180" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="107" y="60" fill="#32105F" font-size="13" font-weight="bold" text-anchor="middle">4.1. TIẾP XÚC</text>
        <text x="107" y="95" fill="#6633A6" font-size="11" text-anchor="middle">• Ngưỡng tuyệt đối</text>
        <text x="107" y="125" fill="#6633A6" font-size="11" text-anchor="middle">• Tiếp xúc chọn lọc</text>
        <text x="107" y="155" fill="#6633A6" font-size="11" text-anchor="middle">• Tiếp xúc chủ động</text>
        <path d="M190 120 L220 120" stroke="#8B5CF6" stroke-width="2.5"/>
        <rect x="220" y="30" width="165" height="180" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="302" y="60" fill="#32105F" font-size="13" font-weight="bold" text-anchor="middle">4.2. SỰ CHÚ Ý</text>
        <text x="302" y="95" fill="#6633A6" font-size="11" text-anchor="middle">• Chú ý có chọn lọc</text>
        <text x="302" y="125" fill="#6633A6" font-size="11" text-anchor="middle">• Yếu tố kích thích</text>
        <text x="302" y="155" fill="#6633A6" font-size="11" text-anchor="middle">• Kích thước, màu sắc</text>
        <path d="M385 120 L415 120" stroke="#8B5CF6" stroke-width="2.5"/>
        <rect x="415" y="30" width="175" height="180" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="502" y="60" fill="#32105F" font-size="13" font-weight="bold" text-anchor="middle">4.3. HIỂU, DIỄN GIẢI</text>
        <text x="502" y="95" fill="#6633A6" font-size="11" text-anchor="middle">• Nguyên lý Gestalt</text>
        <text x="502" y="125" fill="#6633A6" font-size="11" text-anchor="middle">• Bóp méo nhận thức</text>
        <text x="502" y="155" fill="#6633A6" font-size="11" text-anchor="middle">• Định kiến và Ấn tượng</text>
        <path d="M590 120 L620 120" stroke="#8B5CF6" stroke-width="2.5"/>
        <rect x="620" y="30" width="155" height="180" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="697" y="60" fill="#32105F" font-size="13" font-weight="bold" text-anchor="middle">4.4. CHIẾN LƯỢC</text>
        <text x="697" y="95" fill="#6633A6" font-size="11" text-anchor="middle">• Định vị thương hiệu</text>
        <text x="697" y="125" fill="#6633A6" font-size="11" text-anchor="middle">• Giá tâm lý chữ số 9</text>
        <text x="697" y="155" fill="#6633A6" font-size="11" text-anchor="middle">• Marketing đa giác quan</text>
      </svg>`,
      sections: [
        {
          id: '4.1',
          title: '4.1. Tiếp xúc',
          content: `Tiếp xúc (Exposure) là giai đoạn đầu tiên khi một kích thích marketing nằm trong phạm vi tiếp nhận của các giác quan khách hàng:
- Ngưỡng cảm giác tuyệt đối: Cường độ tối thiểu của kích thích để khách hàng nhận biết được (ví dụ: kích thước tối thiểu của chữ trên biển quảng cáo ngoài trời để người đi xe máy nhận ra từ xa 50m).
- Ngưỡng sai biệt (Just Noticeable Difference - JND theo định luật Weber):
  + Khi nhà sản xuất cải tiến sản phẩm (tăng thêm 20% dung tích, tặng thêm quà): Cần độ thay đổi VƯỢT TRÊN ngưỡng JND để khách hàng thấy rõ lợi ích.
  + Khi nhà sản xuất tăng giá nhẹ hoặc cắt giảm thể tích: Cần giữ mức thay đổi NẰM DƯỚI ngưỡng JND để tránh gây phản cảm.
- Hiện tượng tiếp xúc có chọn lọc: Khách hàng chủ động tránh né quảng cáo (bấm nút "Bỏ qua quảng cáo sau 5s", cài tiện ích chặn quảng cáo AdBlock).`,
          examples: 'Biển quảng cáo pano tấm lớn của Samsung tại ngã sáu Phù Đổng (TP.HCM) sử dụng màn hình LED 3D sống động để đảm bảo người đi đường tiếp xúc ngay cả trong điều kiện nắng gắt.',
          caseStudy: 'Các nhãn hàng snack khoai tây Oishi giữ nguyên giá 5.000 đồng suốt nhiều năm nhưng thu nhỏ trọng lượng tịnh từ 45g xuống 42g, áp dụng nguyên lý JND để khách hàng bình dân không bị sốc giá.'
        },
        {
          id: '4.2',
          title: '4.2. Sự chú ý',
          content: `Sự chú ý (Attention) là quá trình não bộ tập trung nguồn lực tinh thần vào một kích thích cụ thể:
- Trong kỷ nguyên bùng nổ thông tin (mỗi người tiếp xúc hơn 5.000 thông điệp quảng cáo mỗi ngày), sự chú ý là tài nguyên khan hiếm nhất.
- Các nhân tố kích thích thu hút sự chú ý:
  + Kích thước: Quảng cáo lớn hơn gây chú ý hơn.
  + Màu sắc: Độ tương phản màu sắc rực rỡ (màu tím hoàng gia kết hợp vàng ánh kim).
  + Vị trí: Vị trí ngang tầm mắt (Eye-level) trên kệ siêu thị bán chạy hơn 35% so với kệ sát đất.
  + Chuyển động và tính mới lạ: Kích thích bất ngờ, phá vỡ khuôn mẫu quen thuộc.`,
          examples: 'Các nhãn hàng tiêu dùng như Coca-Cola, VinFast thường mua các vị trí đầu kệ siêu thị (End-cap) hoặc vị trí gần quầy thu ngân vì đây là vùng chú ý cao nhất của người mua sắm.',
          caseStudy: 'Chiến dịch quảng cáo ngoài trời OOH của Baemin tại Việt Nam với phông chữ BM Daniel độc quyền và câu văn vần điệu dí dỏm ("Quán ngon quận mình", "Em bé Baemin") đã thu hút sự chú ý tuyệt đối của cư dân đô thị.'
        },
        {
          id: '4.3',
          title: '4.3. Hiểu, diễn giải',
          content: `Hiểu và diễn giải (Interpretation) là quá trình gán ý nghĩa cho các kích thích nhận được dựa trên tri thức và kinh nghiệm có sẵn:
- Các nguyên lý tổ chức tri giác Gestalt:
  + Nguyên lý đóng kín (Closure): Não bộ có xu hướng tự động điền khuyết các chi tiết còn thiếu để tạo thành hình ảnh hoàn chỉnh.
  + Nguyên lý hình và nền (Figure and Ground): Tách bạch rõ đối tượng chính và phông nền.
  + Nguyên lý tương đồng và gần gũi.
- Hiện tượng bóp méo nhận thức (Perceptual distortion): Khách hàng diễn giải thông tin theo định kiến sẵn có; hiệu ứng hào quang (Halo effect) khiến họ đánh giá cao mọi sản phẩm của một thương hiệu đã có tiếng tăm.`,
          examples: 'Logo của hãng xe hơi VinFast với chữ "V" cách điệu kép vừa đại diện cho Việt Nam, Vingroup vừa biểu trưng cho chiến thắng (Victory); não bộ người xem lập tức đóng kín và diễn giải ý nghĩa niềm tự hào dân tộc.',
          caseStudy: 'Hiệu ứng hào quang của thương hiệu Apple: Vì khách hàng đã yêu thích chiếc điện thoại iPhone nên khi Apple ra mắt tai nghe AirPods hay đồng hồ Apple Watch, khách hàng mặc nhiên tin rằng chất lượng của chúng cũng hoàn hảo.'
        },
        {
          id: '4.4',
          title: '4.4. Nhận thức và chiến lược marketing',
          content: `Ứng dụng nhận thức trong hoạch định chiến lược kinh doanh:
- Bản đồ định vị nhận thức (Perceptual Mapping): Xác định vị trí của thương hiệu trong tâm trí khách hàng so với đối thủ cạnh tranh trên hai trục thuộc tính (ví dụ: Giá cả vs Chất lượng).
- Chiến lược giá tâm lý (Psychological Pricing):
  + Hiệu ứng số 9 bên trái: Mức giá 199.000 VNĐ tạo cảm giác thuộc phân khúc hơn 100 ngàn chứ không phải 200 ngàn.
  + Giá tham chiếu (Reference price): Đặt sản phẩm cạnh một sản phẩm siêu đắt để sản phẩm mục tiêu trông có vẻ hợp lý.
- Marketing đa giác quan (Sensory Marketing): Tác động đồng thời lên thị giác (màu sắc tím sang trọng), thính giác (âm nhạc thư giãn), khứu giác (hương thơm độc quyền tại showroom), xúc giác và vị giác.`,
          examples: 'Showroom ô tô Mercedes-Benz xịt mùi hương nước hoa độc quyền và phục vụ trà thảo mộc thơm mát giúp khách hàng cảm nhận sâu sắc đẳng cấp xa xỉ của thương hiệu.',
          caseStudy: 'Các chuỗi thời trang Zara, Uniqlo niêm yết toàn bộ giá sản phẩm kết thúc bằng đuôi 99.000 VNĐ hoặc 499.000 VNĐ để tận dụng triệt để hiệu ứng tâm lý nhận thức chữ số bên trái.'
        }
      ],
      reviewQuestions: [
        '1. Trình bày 3 giai đoạn của quá trình nhận thức: Tiếp xúc, Chú ý và Diễn giải.',
        '2. Định luật Weber và ngưỡng sai biệt (JND) được các nhà quản lý giá và bao bì vận dụng như thế nào?',
        '3. Marketing đa giác quan là gì? Hãy nêu ví dụ về một thương hiệu ứng dụng thành công tiếp thị qua khứu giác hoặc thính giác.'
      ],
      practicalExercise: 'Hãy chọn 3 thương hiệu trà sữa hoặc cà phê tại Việt Nam và vẽ một Bản đồ định vị nhận thức (Perceptual Map) dựa trên 2 tiêu chí: Mức giá (Thấp - Cao) và Không gian trải nghiệm (Bình dân - Sang trọng).'
    },
    {
      id: 5,
      title: 'Chương 5: Thái độ, thay đổi thái độ',
      summary: 'Chương 5 nghiên cứu bản chất và cấu trúc 3 thành phần của thái độ (Mô hình ABC), các mô hình thái độ đa thuộc tính Fishbein, các lý thuyết cân bằng tâm lý và hệ thống các chiến lược marketing thay đổi thái độ của khách hàng.',
      keyTerms: [
        { term: 'Thái độ khách hàng', definition: 'Xu hướng đánh giá học được, tương đối bền vững và nhất quán của khách hàng đối với một đối tượng (yêu thích, thiện cảm hoặc ác cảm).' },
        { term: 'Mô hình thái độ ABC', definition: 'Cấu trúc gồm 3 thành phần: Nhận thức (Cognition), Cảm xúc (Affect) và Hành vi (Behavior).' },
        { term: 'Mô hình ELM', definition: 'Mô hình khả năng suy ngẫm, chỉ ra hai tuyến đường thay đổi thái độ: Tuyến trung tâm (lập luận sâu) và Tuyến ngoại vi (hình ảnh, người nổi tiếng).' }
      ],
      mindmapSvg: `<svg viewBox="0 0 800 240" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="240" rx="16" fill="#F1EAFE"/>
        <rect x="25" y="25" width="220" height="190" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="135" y="55" fill="#32105F" font-size="13" font-weight="bold" text-anchor="middle">5.1. THÁI ĐỘ (ABC)</text>
        <text x="135" y="90" fill="#6633A6" font-size="11" text-anchor="middle">• Cognition: Niềm tin, tri thức</text>
        <text x="135" y="120" fill="#6633A6" font-size="11" text-anchor="middle">• Affect: Cảm xúc yêu/ghét</text>
        <text x="135" y="150" fill="#6633A6" font-size="11" text-anchor="middle">• Behavior: Ý định mua sắm</text>
        <text x="135" y="180" fill="#32105F" font-size="11" font-weight="bold" text-anchor="middle">Mô hình đa thuộc tính Fishbein</text>
        <path d="M245 120 L285 120" stroke="#8B5CF6" stroke-width="3"/>
        <rect x="285" y="25" width="235" height="190" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="402" y="55" fill="#32105F" font-size="13" font-weight="bold" text-anchor="middle">5.2. CHIẾN LƯỢC THAY ĐỔI</text>
        <text x="402" y="90" fill="#6633A6" font-size="11" text-anchor="middle">• 1. Thay đổi niềm tin về thuộc tính</text>
        <text x="402" y="120" fill="#6633A6" font-size="11" text-anchor="middle">• 2. Thay đổi tầm quan trọng thuộc tính</text>
        <text x="402" y="150" fill="#6633A6" font-size="11" text-anchor="middle">• 3. Bổ sung thuộc tính mới có giá trị</text>
        <text x="402" y="180" fill="#6633A6" font-size="11" text-anchor="middle">• 4. Thay đổi niềm tin đối thủ</text>
        <path d="M520 120 L560 120" stroke="#8B5CF6" stroke-width="3"/>
        <rect x="560" y="25" width="215" height="190" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="667" y="55" fill="#32105F" font-size="13" font-weight="bold" text-anchor="middle">5.3 và 5.4. YẾU TỐ ẢNH HƯỞNG</text>
        <text x="667" y="90" fill="#6633A6" font-size="11" text-anchor="middle">• Đặc điểm cá nhân và Tình huống</text>
        <text x="667" y="120" fill="#6633A6" font-size="11" text-anchor="middle">• Nguồn truyền thông (KOLs/KOCs)</text>
        <text x="667" y="150" fill="#6633A6" font-size="11" text-anchor="middle">• Tuyến trung tâm vs Ngoại vi (ELM)</text>
        <text x="667" y="180" fill="#32105F" font-size="11" font-weight="bold" text-anchor="middle">Thuyết cân bằng Heider</text>
      </svg>`,
      sections: [
        {
          id: '5.1',
          title: '5.1. Thái độ',
          content: `Thái độ (Attitude) là xu hướng học được định hướng phản ứng tích cực hoặc tiêu cực đối với một thương hiệu:
- Mô hình cấu trúc ba thành phần ABC:
  1. Nhận thức (Cognitive): Những niềm tin, sự hiểu biết và đánh giá lý tính về thuộc tính sản phẩm (ví dụ: tin rằng xe điện bảo vệ môi trường và tiết kiệm tiền xăng).
  2. Cảm xúc (Affective): Những rung cảm yêu thương, thiện cảm hoặc ác cảm đối với nhãn hiệu (ví dụ: cảm thấy tự hào khi lái chiếc xe do Việt Nam sản xuất).
  3. Hành vi (Behavioral): Ý định và hành động thực tế (ví dụ: đặt cọc tiền mua xe, giới thiệu cho bạn bè).
- Ba thứ bậc của hiệu ứng (Hierarchy of Effects):
  + Thứ bậc chuẩn mực (Nhận thức -> Cảm xúc -> Hành vi): Thường gặp ở các sản phẩm can dự cao, đắt tiền.
  + Thứ bậc can dự thấp (Nhận thức -> Hành vi -> Cảm xúc): Thường gặp ở hàng tiêu dùng nhanh (FMCG).
  + Thứ bậc trải nghiệm (Cảm xúc -> Hành vi -> Nhận thức): Thường gặp ở sản phẩm giải trí, thời trang, đồ ăn vặt.`,
          examples: 'Một khách hàng dự định mua máy tính xách tay: Tìm hiểu thông số chip và RAM (Nhận thức) -> Thích thiết kế mỏng nhẹ sang trọng (Cảm xúc) -> Quyết định thanh toán mua hàng (Hành vi).',
          caseStudy: 'Thương hiệu sữa tươi TH true MILK xây dựng thành công thành phần Nhận thức trong tâm trí người tiêu dùng bằng thông điệp "Thật sự thiên nhiên", làm thay đổi thói quen dùng sữa hoàn nguyên pha từ sữa bột của người Việt.'
        },
        {
          id: '5.2',
          title: '5.2. Các chiến lược thay đổi thái độ',
          content: `Dựa trên Mô hình thái độ đa thuộc tính Fishbein, doanh nghiệp có 4 chiến lược marketing kinh điển để chuyển đổi thái độ tiêu cực hoặc thờ ơ của khách hàng thành thái độ yêu thích:
1. Thay đổi niềm tin của khách hàng về thuộc tính sản phẩm: Chứng minh sản phẩm của mình không hề có khuyết điểm như lời đồn (ví dụ: dầu ăn thực vật không chứa cholesterol gây xơ vữa động mạch).
2. Thay đổi tầm quan trọng của thuộc tính: Thuyết phục khách hàng rằng một thuộc tính mà họ từng coi nhẹ thực ra lại vô cùng quan trọng (ví dụ: độ an toàn của túi khí và khung thép xe hơi quan trọng hơn màn hình giải trí).
3. Bổ sung một thuộc tính mới có giá trị cao: Giúp sản phẩm tạo ra lợi thế cạnh tranh độc nhất (ví dụ: nước mắm truyền thống bổ sung vi chất sắt và giảm độ mặn).
4. Thay đổi niềm tin của khách hàng đối với thương hiệu đối thủ: So sánh khách quan để làm bộc lộ điểm yếu của sản phẩm cạnh tranh.`,
          examples: 'Hãng sản xuất bơ thực vật Tường An tổ chức chiến dịch giáo dục dinh dưỡng: chứng minh bơ thực vật làm từ dầu cọ tự nhiên tốt cho tim mạch hơn mỡ động vật, thay đổi hoàn toàn niềm tin ăn uống của người tiêu dùng.',
          caseStudy: 'Thương hiệu xe Volvo định vị toàn cầu bằng cách nâng tầm thuộc tính "An toàn tính mạng" thành tiêu chí số một khi mua xe hơi, biến một thuộc tính kỹ thuật khô khan thành lợi thế cạnh tranh bất khả xâm phạm.'
        },
        {
          id: '5.3',
          title: '5.3. Đặc điểm cá nhân và tính huống ảnh hưởng đến thay đổi thái độ',
          content: `Hiệu quả thay đổi thái độ chịu sự chi phối của các nhân tố chủ quan và hoàn cảnh:
- Mức độ can dự của cá nhân: Khách hàng càng can dự cao vào sản phẩm thì thái độ càng bền vững và khó bị thay đổi bằng các chiêu trò tiếp thị hời hợt.
- Tính giáo điều và mức độ cởi mở: Những người có tư duy mở dễ đón nhận thông điệp đổi mới hơn người bảo thủ.
- Yếu tố tình huống:
  + Tình huống khẩn cấp (như dịch bệnh, khủng hoảng kinh tế) làm thay đổi thái độ người tiêu dùng với tốc độ chóng mặt (ví dụ: từ ngần ngại thanh toán online chuyển sang ủng hộ 100% quét mã QR).
  + Tình huống giao tiếp xã hội và ảnh hưởng của nhóm tham khảo (gia đình, bạn bè).`,
          examples: 'Trước năm 2020, nhiều người lớn tuổi tại TP.HCM e ngại mua hàng trực tuyến vì sợ lộ thông tin thẻ ngân hàng; nhưng sau giai đoạn giãn cách xã hội, họ đã hoàn toàn thay đổi thái độ và trở thành người dùng ứng dụng giao hàng thân thiết.',
          caseStudy: 'MoMo tận dụng tình huống người dân hạn chế dùng tiền mặt để tung ra các chương trình lì xì online dịp Tết, biến ví điện tử thành một phương thức giao dịch văn minh, hiện đại.'
        },
        {
          id: '5.4',
          title: '5.4. Đặc điểm truyền thông ảnh hưởng đến thay đổi thái độ',
          content: `Hiệu quả thuyết phục thay đổi thái độ phụ thuộc vào 3 thành tố truyền thông:
1. Người phát ngôn / Nguồn truyền thông (Source):
- Uy tín và chuyên môn (Credibility): Bác sĩ khuyên dùng kem đánh răng, chuyên gia kinh tế khuyên đầu tư.
- Sức hấp dẫn (Attractiveness) và độ tương đồng với khách hàng mục tiêu: Sử dụng KOLs, KOCs gần gũi.
2. Mô hình khả năng suy ngẫm (Elaboration Likelihood Model - ELM):
- Tuyến đường trung tâm (Central Route): Áp dụng khi khách hàng có động cơ và năng lực suy nghĩ cao -> Cung cấp số liệu kiểm định thực tế, chứng chỉ khoa học, so sánh thông số kỹ thuật.
- Tuyến đường ngoại vi (Peripheral Route): Áp dụng khi khách hàng có sự can dự thấp -> Sử dụng bài hát vui nhộn, hình ảnh người mẫu xinh đẹp, âm thanh bắt tai.
3. Thuyết cân bằng Heider (Mô hình tam giác P - O - X):
- Trạng thái tâm lý con người luôn hướng về sự hài hòa giữa Người tiêu dùng (P), Người có tầm ảnh hưởng (O) và Nhãn hàng (X). Nếu khách hàng yêu quý cầu thủ bóng đá Quang Hải (+), Quang Hải làm đại sứ cho Shopee (+), khách hàng sẽ có xu hướng hình thành thái độ tích cực với Shopee (+).`,
          examples: 'Hãng kem đánh răng Sensodyne mời các nha sĩ mặc áo blouse trắng xuất hiện trong video quảng cáo phân tích cơ chế chống ê buốt răng (tuyến đường trung tâm và nguồn chuyên môn cao).',
          caseStudy: 'Chiến dịch Biti\'s Hunter hợp tác với ca sĩ Sơn Tùng M-TP trong MV "Lạc Trôi" đã vận dụng Thuyết cân bằng Heider và tuyến ngoại vi ngoạn mục, khiến hàng triệu bạn trẻ yêu mến đôi giày xuất hiện trong MV.'
        }
      ],
      reviewQuestions: [
        '1. Trình bày mô hình cấu trúc 3 thành phần của thái độ (ABC) và 3 thứ bậc của hiệu ứng.',
        '2. Phân tích 4 chiến lược marketing thay đổi thái độ khách hàng dựa trên mô hình Fishbein.',
        '3. Trình bày Mô hình khả năng suy ngẫm (ELM) và phân biệt tuyến đường trung tâm với tuyến đường ngoại vi trong thuyết phục.'
      ],
      practicalExercise: 'Hãy chọn một tình huống một nhãn hàng gặp khủng hoảng niềm tin (ví dụ: sự cố sữa nhiễm khuẩn, đồ ăn có dị vật) và xây dựng kế hoạch truyền thông 4 bước nhằm khôi phục thái độ tích cực của khách hàng.'
    }
  ],
  references: [
    'Mothersbaugh, D. L., Hawkins, D. I. và Kleiser, S. B. (2020). Consumer Behavior: Building Marketing Strategy (14th ed.). McGraw-Hill Education.',
    'Bùi Xuân Phong. (2016). Tâm lý khách hàng và nghệ thuật phục vụ 5 sao. NXB Lao Động.',
    'Schiffman, L. G. và Wisenblit, J. (2019). Consumer Behavior (12th ed.). Pearson. https://doi.org/10.1080/0267257X.2019.1624890',
    'Aaker, J. L. (1997). Dimensions of brand personality. Journal of Marketing Research, 34(3), 347-356. https://doi.org/10.1177/002224379703400304',
    'Petty, R. E. và Cacioppo, J. T. (1986). The Elaboration Likelihood Model of persuasion. Advances in Experimental Social Psychology, 19, 123-205. https://doi.org/10.1016/S0065-2601(08)60214-2',
    'Kotler, P. và Armstrong, G. (2021). Principles of Marketing (18th ed.). Pearson.'
  ]
};
