// Giáo trình điện tử: Tâm lý học đại cương (Mã: 010100120601)
// Bám sát 100% Kế hoạch giảng dạy số 010100120601 - KHGD 2024-2026

export const tlhdcTextbook = {
  courseId: 'tlhdc',
  courseName: 'Tâm lý học đại cương',
  courseCode: '010100120601',
  credits: 3,
  hours: '45 tiết (15 LT - 28 TH/BT - 2 Kiểm tra)',
  department: 'Khoa Quản trị - Kinh doanh',
  instructor: 'ThS. Huỳnh Thị Thiệt',
  introduction: `Tâm lý học đại cương là học phần khoa học nền tảng, cung cấp các tri thức cơ bản về bản chất hiện tượng tâm lý, cơ chế hoạt động của não bộ, quá trình nhận thức, đời sống cảm xúc, ý chí và sự hình thành phát triển nhân cách con người. Học phần giữ vai trò bản lề giúp người học chuyên ngành Quản trị kinh doanh thấu hiểu hành vi con người trong môi trường lao động, kinh doanh và xã hội.`,
  objectives: {
    knowledge: [
      'A1. Trình bày được bản chất phản ánh tâm lý, tính chủ thể và bản chất xã hội - lịch sử của tâm lý người.',
      'A2. Phân tích được cơ sở tự nhiên (hệ thần kinh, phản xạ) và cơ sở xã hội (hoạt động, giao tiếp) của tâm lý.',
      'A3. Trình bày được quy luật của hoạt động nhận thức (cảm giác, tri giác, trí nhớ, tư duy, tưởng tượng, ngôn ngữ).',
      'A4. Phân tích được các quy luật đời sống tình cảm, phẩm chất ý chí và hành động ý chí.',
      'A5. Giải thích được cấu trúc nhân cách, 4 kiểu khí chất và các con đường hình thành nhân cách.'
    ],
    skills: [
      'B1. Vận dụng các quy luật tâm lý để giải thích hành vi, cảm xúc của bản thân và đồng nghiệp.',
      'B2. Nhận diện các kiểu khí chất và đặc điểm tâm lý cá nhân để phân công, phối hợp làm việc nhóm hiệu quả.',
      'B3. Rèn luyện tư duy phản biện, kỹ năng ghi nhớ và phương pháp giải quyết vấn đề sáng tạo trong công việc.'
    ],
    responsibility: [
      'C1. Có thái độ tôn trọng sự khác biệt cá nhân và chuẩn mực đạo đức nghề nghiệp.',
      'C2. Chủ động tự học, rèn luyện phẩm chất ý chí và khả năng tự kiểm soát cảm xúc cá nhân.'
    ]
  },
  chapters: [
    {
      id: 1,
      title: 'Chương 1: NHỮNG VẤN ĐỀ CHUNG VỀ TÂM LÝ HỌC',
      summary: 'Chương 1 trang bị bức tranh tổng quan về lịch sử hình thành tâm lý học, bản chất phản ánh hiện thực khách quan thông qua chủ thể, hệ thống phân loại các hiện tượng tâm lý (quá trình, trạng thái, thuộc tính) và các phương pháp nghiên cứu khoa học cơ bản.',
      keyTerms: [
        { term: 'Tâm lý', definition: 'Sự phản ánh hiện thực khách quan vào não người thông qua lăng kính chủ quan của chủ thể.' },
        { term: 'Tính chủ thể', definition: 'Cùng một tác động khách quan nhưng mỗi cá nhân tạo ra hình ảnh tâm lý mang sắc thái riêng biệt tùy theo vốn sống, nhu cầu và tình cảm.' },
        { term: 'Quá trình tâm lý', definition: 'Hiện tượng tâm lý diễn ra trong thời gian ngắn, có mở đầu, diễn biến và kết thúc xác định.' }
      ],
      mindmapSvg: `<svg viewBox="0 0 800 240" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="ch1Grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#32105F"/>
            <stop offset="100%" stop-color="#6633A6"/>
          </linearGradient>
        </defs>
        <rect width="800" height="240" rx="16" fill="#F1EAFE"/>
        <rect x="20" y="85" width="200" height="70" rx="12" fill="url(#ch1Grad)"/>
        <text x="120" y="125" fill="#FFFFFF" font-size="15" font-weight="bold" text-anchor="middle">TÂM LÝ HỌC</text>
        <path d="M220 120 L300 50 M220 120 L300 120 M220 120 L300 190" stroke="#8B5CF6" stroke-width="2.5" fill="none"/>
        <rect x="300" y="25" width="220" height="50" rx="10" fill="#FFFFFF" stroke="#C4A7F5" stroke-width="1.5"/>
        <text x="410" y="55" fill="#32105F" font-size="13" font-weight="bold" text-anchor="middle">1.1. Bản chất phản ánh</text>
        <rect x="300" y="95" width="220" height="50" rx="10" fill="#FFFFFF" stroke="#C4A7F5" stroke-width="1.5"/>
        <text x="410" y="125" fill="#32105F" font-size="13" font-weight="bold" text-anchor="middle">1.2. Hiện tượng tâm lý</text>
        <rect x="300" y="165" width="220" height="50" rx="10" fill="#FFFFFF" stroke="#C4A7F5" stroke-width="1.5"/>
        <text x="410" y="195" fill="#32105F" font-size="13" font-weight="bold" text-anchor="middle">1.3. Phương pháp nghiên cứu</text>
        <path d="M520 50 L580 50 M520 120 L580 120 M520 190 L580 190" stroke="#8B5CF6" stroke-width="2" stroke-dasharray="4 4"/>
        <text x="590" y="55" fill="#6633A6" font-size="12">Tính chủ thể và Xã hội</text>
        <text x="590" y="125" fill="#6633A6" font-size="12">Quá trình - Trạng thái - Thuộc tính</text>
        <text x="590" y="195" fill="#6633A6" font-size="12">Quan sát, Thực nghiệm, Test</text>
      </svg>`,
      sections: [
        {
          id: '1.1',
          title: '1.1. Tâm lý học',
          content: `Tâm lý học (Psychology) là ngành khoa học nghiên cứu về các quy luật nảy sinh, hình thành, vận hành và phát triển của các hiện tượng tâm lý trong hoạt động đa dạng của con người. Về mặt lịch sử, thuật ngữ này bắt nguồn từ hai từ tiếng Hy Lạp: "Psyche" (tâm hồn, linh hồn) và "Logos" (học thuyết, khoa học).

Theo chủ nghĩa duy vật biện chứng:
- Tâm lý không phải là sản phẩm siêu nhiên thần bí, cũng không phải là vật chất do não tiết ra như gan tiết mật (chủ nghĩa duy vật tầm thường).
- Bản chất tâm lý người là sự phản ánh hiện thực khách quan vào não bộ con người thông qua lăng kính chủ quan của chủ thể.
- Phản ánh tâm lý là hình thức phản ánh đặc biệt tinh vi nhất: tạo ra hình ảnh tinh thần (hình ảnh tâm lý) mang tính năng động, sáng tạo và có tính chủ thể sâu sắc.`,
          examples: 'Cùng chứng kiến một cơn mưa rào mùa hạ tại TP.HCM, người nông dân cảm thấy hân hoan vì có nước tưới cây trồng, nhưng người đang di chuyển trên đường phố ngập nước lại cảm thấy phiền toái và lo âu. Hiện tượng này minh chứng cho tính chủ thể trong phản ánh tâm lý.',
          caseStudy: 'Trong quản trị doanh nghiệp, khi ban giám đốc công bố chính sách làm việc linh hoạt kết hợp (Hybrid Working), các nhân sự trẻ nhiệt tình ủng hộ vì tiết kiệm thời gian đi lại, trong khi một số quản lý kỳ cựu lo ngại giảm tính gắn kết tập thể. Nhà quản lý cần thấu hiểu tính chủ thể để truyền thông chính sách thấu cảm.'
        },
        {
          id: '1.2',
          title: '1.2. Những hiện tượng tâm lý người',
          content: `Hiện tượng tâm lý con người vô cùng phong phú và đa dạng, được khoa học phân chia thành ba nhóm lớn dựa trên tính ổn định và thời gian tồn tại:

1. Quá trình tâm lý (Psychological Processes):
- Những hiện tượng tâm lý có mở đầu, diễn biến và kết thúc rõ ràng trong khoảng thời gian tương đối ngắn.
- Bao gồm: Quá trình nhận thức (cảm giác, tri giác, trí nhớ, tư duy, tưởng tượng), quá trình cảm xúc và quá trình hành động ý chí.

2. Trạng thái tâm lý (Psychological States):
- Những hiện tượng tâm lý diễn ra song hành và làm nền tảng chi phối tốc độ, cường độ của các quá trình tâm lý khác.
- Ví dụ: Trạng thái tập trung chú ý, trạng thái lơ đãng, tâm trạng vui tươi, trạng thái phân vân, do dự hoặc căng thẳng (stress).

3. Thuộc tính tâm lý (Psychological Attributes/Traits):
- Những hiện tượng tâm lý ổn định, bền vững, được hình thành và củng cố qua thời gian dài, trở thành nét đặc trưng cá nhân.
- Bao gồm: Xu hướng, tính cách, khí chất và năng lực.`,
          examples: 'Khi một nhân viên tiếp nhận nhiệm vụ khẩn cấp từ cấp trên: Quá trình phân tích số liệu là "quá trình nhận thức"; tâm trạng hồi hộp lúc bắt đầu là "trạng thái tâm lý"; tính cẩn trọng, tỉ mỉ khi kiểm tra báo cáo là "thuộc tính tâm lý (tính cách)".',
          caseStudy: 'Tại công ty công nghệ FPT Software, các nhà quản lý dự án được đào tạo để nhận diện trạng thái tâm lý mệt mỏi của kỹ sư phần mềm trong giai đoạn bàn giao sản phẩm (Sprint Release) để điều tiết nhịp độ làm việc, ngăn ngừa hiện tượng kiệt sức nghề nghiệp.'
        },
        {
          id: '1.3',
          title: '1.3. Các phương pháp nghiên cứu tâm lý học',
          content: `Để thu thập dữ liệu khách quan và chính xác về tâm lý con người, khoa học tâm lý sử dụng hệ thống các phương pháp nghiên cứu chặt chẽ:

1. Phương pháp quan sát (Observation):
- Tri giác có mục đích, có kế hoạch hành vi, nét mặt, cử chỉ của đối tượng trong điều kiện tự nhiên mà không can thiệp làm thay đổi hoàn cảnh.
- Yêu cầu: Giữ tính tự nhiên, ghi chép khách quan, có thể sử dụng thiết bị ghi hình hỗ trợ.

2. Phương pháp thực nghiệm (Experiment):
- Nhà nghiên cứu chủ động tác động vào đối tượng và môi trường nhằm tạo ra hoặc làm biến đổi các hiện tượng tâm lý cần nghiên cứu.
- Gồm: Thực nghiệm tự nhiên (tiến hành trong môi trường học tập, làm việc thực tế) và thực nghiệm trong phòng thí nghiệm (kiểm soát nghiêm ngặt biến số bằng máy móc đo lường).

3. Phương pháp đàm thoại / Phỏng vấn (Interview):
- Trao đổi trực tiếp giữa nhà nghiên cứu và người được nghiên cứu qua hệ thống câu hỏi định hướng nhằm thu thập ý kiến, động cơ và thái độ.

4. Phương pháp điều tra bằng bảng hỏi (Survey / Questionnaire):
- Sử dụng phiếu khảo sát gồm câu hỏi đóng hoặc mở để thu thập dữ liệu diện rộng từ số lượng lớn người tham gia.

5. Phương pháp trắc nghiệm tâm lý (Test):
- Sử dụng các bài tập chuẩn hóa đã qua kiểm định độ tin cậy và độ hiệu lực để đo lường các thuộc tính tâm lý như IQ, EQ, loại hình nhân cách MBTI, DISC.`,
          examples: 'Tập đoàn bán lẻ Thế Giới Di Động sử dụng phương pháp quan sát camera hành vi tại cửa hàng kết hợp phỏng vấn sâu khách hàng rời đi để đo lường mức độ hài lòng về thái độ phục vụ của nhân viên.',
          caseStudy: 'Nhóm nghiên cứu nhân sự áp dụng trắc nghiệm MBTI và Big Five kết hợp phỏng vấn tình huống thực tế để tuyển chọn giám đốc điều hành chi nhánh, đảm bảo ứng viên có độ ổn định cảm xúc và khả năng chịu áp lực cao.'
        }
      ],
      reviewQuestions: [
        '1. Trình bày và chứng minh bản chất xã hội - lịch sử của hiện tượng tâm lý người qua các ví dụ thực tế.',
        '2. Phân tích sự khác biệt cơ bản giữa "Quá trình tâm lý", "Trạng thái tâm lý" và "Thuộc tính tâm lý".',
        '3. So sánh ưu điểm và hạn chế của phương pháp quan sát so với phương pháp thực nghiệm trong nghiên cứu hành vi nhân viên.'
      ],
      practicalExercise: 'Hãy thiết kế một bảng kế hoạch quan sát hành vi giao tiếp của nhân viên chăm sóc khách hàng trong một ca làm việc 4 giờ, chỉ rõ các chỉ số hành vi cần ghi nhận và phương thức đánh giá.'
    },
    {
      id: 2,
      title: 'Chương 2: CƠ SỞ TỰ NHIÊN VÀ CƠ SỞ XÃ HỘI CỦA TÂM LÝ',
      summary: 'Chương 2 phân tích cơ sở giải phẫu sinh lý thần kinh của tâm lý (não bộ, quy luật hoạt động thần kinh cấp cao, phản xạ có điều kiện I.P. Pavlov) và cơ sở xã hội (vai trò quyết định của hoạt động và giao tiếp loài người).',
      keyTerms: [
        { term: 'Phản xạ có điều kiện', definition: 'Phản xạ tự tạo trong đời sống cá thể, hình thành trên vỏ não qua quá trình học tập, rèn luyện và thích ứng linh hoạt.' },
        { term: 'Hoạt động', definition: 'Mối quan hệ tác động qua lại giữa con người và thế giới xung quanh nhằm cải tạo thế giới và hoàn thiện chính bản thân con người.' },
        { term: 'Giao tiếp', definition: 'Sự tiếp xúc tâm lý giữa người với người nhằm trao đổi thông tin, cảm xúc và thiết lập quan hệ phối hợp hành động.' }
      ],
      mindmapSvg: `<svg viewBox="0 0 800 240" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="240" rx="16" fill="#F1EAFE"/>
        <rect x="280" y="20" width="240" height="50" rx="12" fill="#32105F"/>
        <text x="400" y="52" fill="#FFFFFF" font-size="15" font-weight="bold" text-anchor="middle">CƠ SỞ CỦA TÂM LÝ</text>
        <path d="M400 70 L250 110 M400 70 L550 110" stroke="#8B5CF6" stroke-width="2.5"/>
        <rect x="130" y="110" width="240" height="100" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="250" y="135" fill="#32105F" font-size="14" font-weight="bold" text-anchor="middle">2.1. CƠ SỞ TỰ NHIÊN</text>
        <text x="250" y="160" fill="#6633A6" font-size="12" text-anchor="middle">• Não bộ và Hệ thần kinh</text>
        <text x="250" y="180" fill="#6633A6" font-size="12" text-anchor="middle">• Phản xạ có điều kiện (Pavlov)</text>
        <text x="250" y="200" fill="#6633A6" font-size="12" text-anchor="middle">• Định hình động lực</text>
        <rect x="430" y="110" width="240" height="100" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="550" y="135" fill="#32105F" font-size="14" font-weight="bold" text-anchor="middle">2.2. CƠ SỞ XÃ HỘI</text>
        <text x="550" y="160" fill="#6633A6" font-size="12" text-anchor="middle">• Hoạt động lao động</text>
        <text x="550" y="180" fill="#6633A6" font-size="12" text-anchor="middle">• Giao tiếp xã hội</text>
        <text x="550" y="200" fill="#6633A6" font-size="12" text-anchor="middle">• Nền văn hóa lịch sử</text>
      </svg>`,
      sections: [
        {
          id: '2.1',
          title: '2.1. Cơ sở tự nhiên của tâm lý',
          content: `Tâm lý là chức năng của não bộ. Não bộ là cơ quan vật chất trực tiếp tổ chức và điều khiển các hiện tượng tâm lý:
- Cấu trúc hệ thần kinh gồm hệ thần kinh trung ương (não bộ và tủy sống) và hệ thần kinh ngoại vi. Vỏ bán cầu đại não với khoảng 14 - 16 tỷ tế bào thần kinh (neuron) là tầng phát triển cao nhất, nơi diễn ra các hoạt động nhận thức và điều khiển hành vi có ý thức.
- Cơ chế sinh lý học theo học thuyết I.P. Pavlov: Mọi hiện tượng tâm lý đều vận hành theo cơ chế phản xạ.
  + Phản xạ không điều kiện: Mang tính bẩm sinh, di truyền, bền vững, giúp cơ thể thích nghi với điều kiện sống ổn định (ví dụ: chớp mắt khi có dị vật, co tay khi bị bỏng).
  + Phản xạ có điều kiện: Mang tính cá thể, hình thành trong đời sống qua quá trình rèn luyện và học tập, giúp cơ thể thích ứng linh hoạt với môi trường luôn biến đổi.
- Quy luật hoạt động thần kinh cấp cao: Quy luật chuyển từ hưng phấn sang ức chế, quy luật lan tỏa và tập trung, quy luật cảm ứng qua lại giữa các vùng não.
- Định hình động lực (Động hình): Hệ thống các phản xạ có điều kiện được lặp lại cố định theo trình tự thời gian, tạo nên cơ sở sinh lý cho các kỹ xảo và thói quen làm việc vững chắc.`,
          examples: 'Một nhân viên quầy giao dịch ngân hàng nghe tiếng "bíp" số thứ tự lập tức ngẩng đầu mỉm cười chào khách hàng mà không cần đắn đo suy nghĩ. Đây là một định hình động lực đã được tôi luyện thành phản xạ nghề nghiệp tự động.',
          caseStudy: 'Các tập đoàn hàng không huấn luyện phi công trên buồng lái mô phỏng hàng trăm giờ để tạo phản xạ có điều kiện tức thì xử lý sự cố khẩn cấp (như hỏng động cơ), loại bỏ độ trễ của sự hoảng loạn tâm lý bộc phát.'
        },
        {
          id: '2.2',
          title: '2.2. Cơ sở xã hội của tâm lý',
          content: `Nếu não bộ là cơ sở vật chất tự nhiên thì đời sống xã hội là cội nguồn quyết định nội dung và bản chất của tâm lý con người:

1. Hoạt động của con người:
- Hoạt động là quá trình con người tác động vào giới tự nhiên và xã hội để tạo ra sản phẩm phục vụ nhu cầu sinh tồn và phát triển.
- Cấu trúc vĩ mô của hoạt động theo A.N. Leontiev:
  + Cấp độ hoạt động tương ứng với Động cơ.
  + Cấp độ hành động tương ứng với Mục đích.
  + Cấp độ thao tác tương ứng với Điều kiện và phương tiện.
- Hai quá trình cơ bản trong hoạt động: "Khách thể hóa" (xuất tâm - con người bộc lộ năng lực, phẩm chất vào sản phẩm) và "Chủ thể hóa" (nhập tâm - con người lĩnh hội tri thức, kỹ năng từ sản phẩm vào tâm lý mình).

2. Giao tiếp của con người:
- Giao tiếp là hoạt động trao đổi thông tin, nhận thức và rung cảm giữa các chủ thể.
- Giao tiếp giúp cá nhân tiếp thu kinh nghiệm xã hội - lịch sử, hình thành tự ý thức và nhân cách.
- Bằng chứng lịch sử từ những "trẻ em hoang dã" (như Amala và Kamala ở Ấn Độ lớn lên cùng bầy sói) chứng minh rằng: Dù có bộ não người hoàn chỉnh về mặt sinh học nhưng nếu bị tước đoạt môi trường giao tiếp và hoạt động xã hội loài người, cá thể không bao giờ phát triển được tâm lý, ngôn ngữ và ý thức người.`,
          examples: 'Một đứa trẻ sinh ra trong gia đình kinh doanh, hàng ngày tiếp xúc với cha mẹ đàm phán, tính toán sổ sách sẽ sớm hình thành sự nhạy bén thương trường hơn so với trẻ em lớn lên trong môi trường thuần túy nông nghiệp.',
          caseStudy: 'Tại tập đoàn bán lẻ Vincom Retail, chương trình đào tạo "Nhập tâm văn hóa phục vụ" yêu cầu toàn bộ nhân viên mới tham gia trực tiếp vào các hoạt động mô phỏng giao tiếp khách hàng để biến quy tắc ứng xử thành năng lực tâm lý cá nhân.'
        }
      ],
      reviewQuestions: [
        '1. Phân biệt bản chất và vai trò của phản xạ không điều kiện và phản xạ có điều kiện trong đời sống con người.',
        '2. Phân tích cấu trúc vĩ mô của hoạt động theo A.N. Leontiev và ý nghĩa của nó trong quản lý quy trình công việc.',
        '3. Tại sao nói giao tiếp và hoạt động là hai con đường quyết định hình thành tâm lý người?'
      ],
      practicalExercise: 'Hãy phân tích một hoạt động cụ thể của bạn (ví dụ: học một chứng chỉ kỹ năng mềm) theo 3 cấp độ: Hoạt động - Hành động - Thao tác, đồng thời chỉ ra động cơ và mục đích tương ứng.'
    },
    {
      id: 3,
      title: 'Chương 3: SỰ HÌNH THÀNH VÀ PHÁT TRIỂN TÂM LÝ, Ý THỨC',
      summary: 'Chương 3 phân tích tiến trình tiến hóa tâm lý trong lịch sử sinh giới, vai trò của lao động và ngôn ngữ đối với sự xuất hiện của ý thức, cấu trúc của ý thức và hiện tượng vô thức trong hành vi con người.',
      keyTerms: [
        { term: 'Ý thức', definition: 'Hình thức phản ánh tâm lý cao nhất chỉ có ở con người, phản ánh thế giới khách quan có mục đích, có kế hoạch và tự điều khiển hành vi.' },
        { term: 'Tự ý thức', definition: 'Mức độ phát triển của ý thức khi con người biến chính bản thân mình thành đối tượng nhận thức, tự đánh giá và tự điều chỉnh.' },
        { term: 'Vô thức', definition: 'Hiện tượng tâm lý diễn ra ngoài tầm kiểm soát của ý thức, bao gồm bản năng, trực giác, thói quen và các ức chế bị dồn nén.' }
      ],
      mindmapSvg: `<svg viewBox="0 0 800 240" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="240" rx="16" fill="#F1EAFE"/>
        <rect x="30" y="30" width="220" height="180" rx="12" fill="#FFFFFF" stroke="#C4A7F5" stroke-width="2"/>
        <text x="140" y="60" fill="#32105F" font-size="14" font-weight="bold" text-anchor="middle">CÁC GIAI ĐOẠN TIẾN HÓA</text>
        <text x="140" y="95" fill="#6633A6" font-size="12" text-anchor="middle">1. Thời kỳ cảm ứng</text>
        <text x="140" y="125" fill="#6633A6" font-size="12" text-anchor="middle">2. Thời kỳ tri giác</text>
        <text x="140" y="155" fill="#6633A6" font-size="12" text-anchor="middle">3. Thời kỳ tư duy bằng tay</text>
        <text x="140" y="185" fill="#32105F" font-size="12" font-weight="bold" text-anchor="middle">4. Ý thức con người</text>
        <path d="M250 120 L300 120" stroke="#8B5CF6" stroke-width="3" markerEnd="url(#arrow)"/>
        <rect x="300" y="30" width="220" height="180" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="410" y="60" fill="#32105F" font-size="14" font-weight="bold" text-anchor="middle">CẤU TRÚC Ý THỨC</text>
        <text x="410" y="95" fill="#6633A6" font-size="12" text-anchor="middle">• Mặt nhận thức (Tri thức)</text>
        <text x="410" y="125" fill="#6633A6" font-size="12" text-anchor="middle">• Mặt thái độ (Rung cảm)</text>
        <text x="410" y="155" fill="#6633A6" font-size="12" text-anchor="middle">• Mặt năng động (Ý chí)</text>
        <text x="410" y="185" fill="#32105F" font-size="12" font-weight="bold" text-anchor="middle">• Năng lực Tự ý thức</text>
        <path d="M520 120 L570 120" stroke="#8B5CF6" stroke-width="3"/>
        <rect x="570" y="30" width="200" height="180" rx="12" fill="#FFFFFF" stroke="#C4A7F5" stroke-width="2"/>
        <text x="670" y="60" fill="#32105F" font-size="14" font-weight="bold" text-anchor="middle">HIỆN TƯỢNG VÔ THỨC</text>
        <text x="670" y="95" fill="#6633A6" font-size="12" text-anchor="middle">• Bản năng sinh vật</text>
        <text x="670" y="125" fill="#6633A6" font-size="12" text-anchor="middle">• Giấc mơ và Mộng du</text>
        <text x="670" y="155" fill="#6633A6" font-size="12" text-anchor="middle">• Thói quen tự động</text>
        <text x="670" y="185" fill="#6633A6" font-size="12" text-anchor="middle">• Lỡ lời (Freudian slip)</text>
      </svg>`,
      sections: [
        {
          id: '3.1',
          title: '3.1. Sự hình thành và phát triển tâm lý',
          content: `Lịch sử tiến hóa tâm lý trong giới sinh vật trải qua 4 thời kỳ cơ bản gắn liền với sự hoàn thiện của hệ thần kinh:
1. Thời kỳ cảm ứng (Tính chịu kích thích): Xuất hiện ở động vật nguyên sinh chưa có hệ thần kinh hoặc có hệ thần kinh dạng lưới, chỉ phản ứng lại các kích thích có ý nghĩa sinh học trực tiếp.
2. Thời kỳ tri giác: Xuất hiện ở động vật có hệ thần kinh mấu hạch và dạng chuỗi (côn trùng, cá, chim), phản ánh sự vật trọn vẹn theo tổ hợp các thuộc tính.
3. Thời kỳ tư duy bằng tay (Tư duy cụ thể): Xuất hiện ở vượn người bậc cao, biết sử dụng công cụ có sẵn trong tự nhiên để giải quyết nhiệm vụ cụ thể trước mắt.
4. Thời kỳ ý thức: Bước nhảy vọt về chất chỉ xuất hiện ở loài người nhờ lao động sáng tạo và ngôn ngữ.

Sự hình thành tâm lý trong đời sống cá thể: Diễn ra liên tục từ lúc chào đời qua các giai đoạn tuổi: sơ sinh, ấu nhi, tuổi nhà trẻ, mẫu giáo, nhi đồng, tuổi thiếu niên (khủng hoảng dậy thì), tuổi thanh niên và tuổi trưởng thành.`,
          examples: 'Khỉ đột biết xếp các thùng gỗ chồng lên nhau để với tới buồng chuối trên cao (tư duy bằng tay), nhưng không bao giờ biết chế tạo ra một chiếc hộp gỗ mới từ cành cây (lao động sáng tạo của con người).',
          caseStudy: 'Nghiên cứu tâm lý lứa tuổi tại Viettel Telecom cho thấy khách hàng Gen Z và Gen Alpha có tư duy trực quan công nghệ từ rất sớm do tiếp xúc thiết bị thông minh ngay giai đoạn ấu nhi, đòi hỏi giao diện số phải tối giản và trực quan tuyệt đối.'
        },
        {
          id: '3.2',
          title: '3.2. Sự hình thành và phát triển ý thức',
          content: `Ý thức là nấc thang phát triển rực rỡ nhất của tâm lý người:
- Hai động lực quyết định:
  + Lao động: Giúp con người chế tạo công cụ, hình thành mục đích trước khi hành động, biến đổi tự nhiên để thỏa mãn nhu cầu.
  + Ngôn ngữ: Phương tiện vỏ vật chất của tư duy, giúp cố định hóa và truyền đạt kinh nghiệm từ thế hệ này sang thế hệ khác.

- Cấu trúc hoàn chỉnh của ý thức:
  1. Mặt nhận thức: Khả năng tích lũy tri thức, phản ánh bản chất của thế giới khách quan.
  2. Mặt thái độ: Thể hiện cảm xúc, rung động và sự đánh giá giá trị đối với thế giới và bản thân.
  3. Mặt năng động (Ý chí): Khả năng đề ra mục đích, lựa chọn phương thức và điều khiển hành vi vượt qua trở ngại.

- Tự ý thức: Đỉnh cao của ý thức, khi chủ thể tự nhận thức về cơ thể, tính cách, năng lực của mình; tự đánh giá điểm mạnh - điểm yếu và có kế hoạch tự hoàn thiện.

- Vô thức và hiện tượng tiềm thức: Những hiện tượng tâm lý nằm ngoài vùng chiếu sáng của ý thức nhưng vẫn chi phối hành vi (như thói quen, linh cảm trực giác, hiện tượng lỡ lời theo phân tâm học của Sigmund Freud).`,
          examples: 'Một người đứng trước quyết định nhận việc mới: Ý thức cân nhắc mức lương và cơ hội thăng tiến (nhận thức), cảm thấy hào hứng phấn khởi (thái độ), quyết tâm nộp đơn từ chức chỗ cũ (ý chí).',
          caseStudy: 'Chương trình phát triển lãnh đạo tại Tập đoàn Masan sử dụng phương pháp "Phản tư cá nhân" (Reflective Practice) để đánh thức năng lực tự ý thức của các trưởng phòng, giúp họ nhận diện thiên kiến nhận thức cá nhân trước khi ra quyết định lớn.'
        }
      ],
      reviewQuestions: [
        '1. Phân tích vai trò quyết định của lao động và ngôn ngữ đối với sự xuất hiện của ý thức con người.',
        '2. Tự ý thức là gì? Hãy nêu biểu hiện của tự ý thức trong quá trình định hướng nghề nghiệp của sinh viên.',
        '3. Trình bày mối quan hệ giữa ý thức và vô thức trong hoạt động hàng ngày của con người.'
      ],
      practicalExercise: 'Thực hiện bài tập tự phân tích SWOT bản thân (Điểm mạnh, Điểm yếu, Cơ hội, Thách thức) và lập kế hoạch tự giáo dục hoàn thiện bản thân trong 6 tháng tới.'
    },
    {
      id: 4,
      title: 'Chương 4: HOẠT ĐỘNG NHẬN THỨC',
      summary: 'Chương 4 là chương trọng tâm nghiên cứu hoạt động nhận thức của con người từ nhận thức cảm tính (cảm giác, tri giác) đến trí nhớ, nhận thức lý tính (tư duy, tưởng tượng) và vai trò của ngôn ngữ trong nhận thức.',
      keyTerms: [
        { term: 'Cảm giác', definition: 'Quá trình nhận thức phản ánh từng thuộc tính riêng lẻ bề ngoài của sự vật hiện tượng khi tác động trực tiếp vào giác quan.' },
        { term: 'Tri giác', definition: 'Quá trình nhận thức phản ánh sự vật hiện tượng một cách trọn vẹn theo một cấu trúc hoàn chỉnh.' },
        { term: 'Tư duy', definition: 'Quá trình nhận thức lý tính gián tiếp, trừu tượng và khái quát, phản ánh bản chất và những mối liên hệ có tính quy luật của hiện thực.' }
      ],
      mindmapSvg: `<svg viewBox="0 0 800 240" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="240" rx="16" fill="#F1EAFE"/>
        <rect x="20" y="20" width="160" height="200" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="100" y="50" fill="#32105F" font-size="13" font-weight="bold" text-anchor="middle">4.1. CẢM TÍNH</text>
        <text x="100" y="85" fill="#6633A6" font-size="11" text-anchor="middle">• Cảm giác (Ngưỡng, thích ứng)</text>
        <text x="100" y="125" fill="#6633A6" font-size="11" text-anchor="middle">• Tri giác (Trọn vẹn, lựa chọn)</text>
        <text x="100" y="165" fill="#6633A6" font-size="11" text-anchor="middle">• Ảo ảnh thị giác</text>
        <path d="M180 120 L210 120" stroke="#8B5CF6" stroke-width="2"/>
        <rect x="210" y="20" width="160" height="200" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="290" y="50" fill="#32105F" font-size="13" font-weight="bold" text-anchor="middle">4.2. TRÍ NHỚ</text>
        <text x="290" y="85" fill="#6633A6" font-size="11" text-anchor="middle">• Ghi nhớ (Có/Không chủ định)</text>
        <text x="290" y="125" fill="#6633A6" font-size="11" text-anchor="middle">• Gìn giữ và Tái hiện</text>
        <text x="290" y="165" fill="#6633A6" font-size="11" text-anchor="middle">• Quy luật quên (Ebbinghaus)</text>
        <path d="M370 120 L400 120" stroke="#8B5CF6" stroke-width="2"/>
        <rect x="400" y="20" width="180" height="200" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="490" y="50" fill="#32105F" font-size="13" font-weight="bold" text-anchor="middle">4.3. LÝ TÍNH</text>
        <text x="490" y="85" fill="#6633A6" font-size="11" text-anchor="middle">• Tư duy (Trừu tượng, khái quát)</text>
        <text x="490" y="125" fill="#6633A6" font-size="11" text-anchor="middle">• Thao tác tư duy</text>
        <text x="490" y="165" fill="#6633A6" font-size="11" text-anchor="middle">• Tưởng tượng sáng tạo</text>
        <path d="M580 120 L610 120" stroke="#8B5CF6" stroke-width="2"/>
        <rect x="610" y="20" width="170" height="200" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="695" y="50" fill="#32105F" font-size="13" font-weight="bold" text-anchor="middle">4.4. NGÔN NGỮ</text>
        <text x="695" y="85" fill="#6633A6" font-size="11" text-anchor="middle">• Vỏ vật chất của tư duy</text>
        <text x="695" y="125" fill="#6633A6" font-size="11" text-anchor="middle">• Chức năng chỉ nghĩa</text>
        <text x="695" y="165" fill="#6633A6" font-size="11" text-anchor="middle">• Công cụ giao tiếp và tư duy</text>
      </svg>`,
      sections: [
        {
          id: '4.1',
          title: '4.1. Nhận thức cảm tính',
          content: `Nhận thức cảm tính là giai đoạn đầu tiên của hoạt động nhận thức, phản ánh những thuộc tính bề ngoài của sự vật hiện tượng tác động trực tiếp vào các giác quan:

1. Cảm giác (Sensation):
- Bản chất: Phản ánh từng thuộc tính riêng lẻ của sự vật (màu sắc, âm thanh, mùi vị, nhiệt độ).
- Các quy luật của cảm giác:
  + Quy luật ngưỡng cảm giác: Ngưỡng tuyệt đối (cường độ tối thiểu để gây ra cảm giác) và ngưỡng sai biệt (độ biến đổi tối thiểu giữa hai kích thích - Định luật Weber).
  + Quy luật thích ứng: Độ nhạy cảm thay đổi phù hợp với cường độ kích thích (ví dụ: thích ứng sáng - tối của mắt).
  + Quy luật tác động qua lại: Sự kích thích giác quan này làm thay đổi độ nhạy cảm của giác quan khác.

2. Tri giác (Perception):
- Bản chất: Phản ánh trọn vẹn sự vật theo một cấu trúc hoàn chỉnh dựa trên kinh nghiệm quá khứ.
- Các quy luật của tri giác: Tính đối tượng, tính trọn vẹn, tính lựa chọn, tính có ý nghĩa, tính ổn định và hiện tượng ảo giác (ảo ảnh tri giác).`,
          examples: 'Khi bước vào cửa hàng cà phê Trung Nguyên Legend: Cảm nhận mùi thơm của hạt cà phê rang xay là "cảm giác khứu giác"; nhưng nhận ra ngay đây là ly cà phê phin số 1 thơm lừng là "tri giác".',
          caseStudy: 'Các nhà thiết kế bao bì nước mắm truyền thống áp dụng quy luật ngưỡng sai biệt Weber: khi cần thu nhỏ thể tích chai để bù đắp chi phí nguyên liệu, họ giảm dung tích nằm ngay dưới ngưỡng nhận biết sai biệt để khách hàng không phản ứng tiêu cực.'
        },
        {
          id: '4.2',
          title: '4.2. Trí nhớ',
          content: `Trí nhớ là quá trình tâm lý ghi nhận, gìn giữ và tái hiện những kinh nghiệm đã qua trong não bộ:
- Các quá trình cơ bản của trí nhớ:
  1. Ghi nhớ: Ghi nhận thông tin vào vỏ não (gồm ghi nhớ không chủ định và có chủ định; ghi nhớ máy móc và ghi nhớ ý nghĩa).
  2. Gìn giữ (Lưu trữ): Củng cố các dấu vết thần kinh trên vỏ não (gồm trí nhớ ngắn hạn và trí nhớ dài hạn).
  3. Tái hiện: Đưa thông tin đã lưu giữ trở lại ý thức (gồm nhận lại, nhớ lại và hồi tưởng).
  4. Quên: Không tái hiện được hoặc tái hiện sai lệch.
- Đường cong quên lãng Hermann Ebbinghaus: Tốc độ quên diễn ra nhanh nhất trong 24 giờ đầu tiên sau khi tiếp nhận thông tin (quên tới hơn 60%), sau đó tốc độ quên giảm dần. Do đó, việc ôn tập củng cố trong 24 giờ đầu có ý nghĩa sống còn để chuyển trí nhớ tạm thời sang trí nhớ vĩnh viễn.`,
          examples: 'Sinh viên sau giờ nghe giảng trên lớp nếu xem lại đề cương trong buổi tối cùng ngày sẽ ghi nhớ được 80% kiến thức, nhưng nếu để sau 1 tuần mới xem lại thì hầu như phải học lại từ đầu.',
          caseStudy: 'Ứng dụng học tập ngoại ngữ Duolingo sử dụng thuật toán lặp lại ngắt quãng (Spaced Repetition System - SRS) dựa trên đường cong Ebbinghaus để nhắc nhở người dùng ôn luyện từ vựng đúng thời điểm trước khi dấu vết thần kinh bị xóa nhòa.'
        },
        {
          id: '4.3',
          title: '4.3. Nhận thức lý tính',
          content: `Nhận thức lý tính là mức độ nhận thức cao hơn, gián tiếp phản ánh bản chất bên trong và các mối liên hệ có tính quy luật của sự vật hiện tượng:

1. Tư duy (Thinking):
- Đặc điểm của tư duy: Tính có vấn đề (chỉ nảy sinh khi gặp hoàn cảnh có vấn đề), tính gián tiếp (dựa trên công cụ, ngôn ngữ và kinh nghiệm), tính trừu tượng và khái quát, liên hệ chặt chẽ với nhận thức cảm tính và ngôn ngữ.
- Các thao tác tư duy cơ bản: Phân tích, tổng hợp, so sánh, trừu tượng hóa và khái quát hóa.

2. Tưởng tượng (Imagination):
- Quá trình tâm lý tạo ra những hình ảnh mới dựa trên những biểu tượng đã có trong trí nhớ.
- Các cách sáng tạo hình ảnh mới: Thay đổi kích thước/số lượng, nhấn mạnh thuộc tính, chắp ghép (kết hợp các bộ phận khác nhau), liên hợp (hòa nhập các yếu tố), điển hình hóa (sáng tạo hình tượng đại diện cho một tầng lớp).`,
          examples: 'Isaac Newton nhìn quả táo rơi (cảm tính), tư duy trừu tượng hóa để tìm ra Định luật vạn vật hấp dẫn (tư duy lý tính). Các kỹ sư thiết kế mẫu xe điện thông minh VinFast VF9 kết hợp đường nét máy bay chiến đấu với công nghệ pin xe hơi (tưởng tượng chắp ghép và liên hợp).',
          caseStudy: 'Khi doanh nghiệp đối mặt với khủng hoảng truyền thông mạng xã hội, giám đốc PR phải sử dụng tư duy phân tích nguyên nhân gốc rễ (Root Cause Analysis - 5 Whys) thay vì chỉ phán đoán cảm tính theo dư luận.'
        },
        {
          id: '4.4',
          title: '4.4. Ngôn ngữ và hoạt động nhận thức',
          content: `Ngôn ngữ là hệ thống ký hiệu từ ngữ làm công cụ giao tiếp và phương tiện tư duy của con người:
- Mối quan hệ mật thiết giữa ngôn ngữ và nhận thức:
  + Ngôn ngữ là cái vỏ vật chất của tư duy; không có ngôn ngữ thì tư duy không thể tồn tại và truyền đạt.
  + Nhờ ngôn ngữ, con người thực hiện được các thao tác trừu tượng hóa và khái quát hóa ở cấp độ cao (hệ thống tín hiệu thứ hai theo Pavlov).
- Các chức năng cơ bản của ngôn ngữ:
  1. Chức năng chỉ nghĩa (định danh sự vật hiện tượng).
  2. Chức năng khái quát hóa (tổng hợp các thuộc tính chung).
  3. Chức năng thông báo (truyền đạt thông tin và tình cảm).
  4. Chức năng điều khiển và điều chỉnh hành vi của bản thân và người khác.`,
          examples: 'Một bản kế hoạch chiến lược kinh doanh 5 năm chỉ có thể được hiện thực hóa và phân công đồng bộ khi được văn bản hóa bằng ngôn từ chuẩn xác, rõ ràng.',
          caseStudy: 'Các nhà lãnh đạo xuất chúng như Steve Jobs hay Bác Hồ luôn sử dụng ngôn ngữ khúc chiết, giàu hình ảnh biểu cảm để truyền cảm hứng và định hướng tư duy hành động cho hàng triệu người.'
        }
      ],
      reviewQuestions: [
        '1. Phân tích các quy luật cơ bản của cảm giác và ứng dụng của chúng trong thiết kế giao diện sản phẩm số.',
        '2. Giải thích cơ chế của đường cong quên lãng Ebbinghaus và đề xuất phương pháp học tập khoa học cho sinh viên.',
        '3. Trình bày các thao tác tư duy và vai trò của ngôn ngữ đối với tư duy trừu tượng.'
      ],
      practicalExercise: 'Hãy phân tích một tình huống giải quyết vấn đề gần đây của bạn trong học tập hoặc công việc: Chỉ rõ các thao tác tư duy (phân tích, so sánh, khái quát hóa) mà bạn đã vận dụng.'
    },
    {
      id: 5,
      title: 'Chương 5: TÌNH CẢM VÀ Ý CHÍ',
      summary: 'Chương 5 nghiên cứu đời sống tình cảm con người, các quy luật tình cảm (lây lan, thích ứng, di chuyển, pha trộn) và phẩm chất ý chí, hành động ý chí cùng sự hình thành kỹ xảo, thói quen.',
      keyTerms: [
        { term: 'Tình cảm', definition: 'Thái độ thể hiện sự rung cảm ổn định của con người đối với hiện thực khách quan, phản ánh mối quan hệ giữa hiện thực với nhu cầu của cá nhân.' },
        { term: 'Ý chí', definition: 'Năng lực tâm lý cho phép con người xác định mục đích, vượt qua trở ngại và nỗ lực thực hiện hành động đến cùng.' },
        { term: 'Kỹ xảo', definition: 'Hành động tự động hóa được hình thành do luyện tập có ý thức nhiều lần.' }
      ],
      mindmapSvg: `<svg viewBox="0 0 800 240" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="240" rx="16" fill="#F1EAFE"/>
        <rect x="50" y="20" width="320" height="200" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="210" y="50" fill="#32105F" font-size="14" font-weight="bold" text-anchor="middle">5.1. ĐỜI SỐNG TÌNH CẢM</text>
        <text x="210" y="80" fill="#6633A6" font-size="11" text-anchor="middle">• Phân biệt Xúc cảm và Tình cảm</text>
        <text x="210" y="110" fill="#6633A6" font-size="11" text-anchor="middle">• Quy luật lây lan tình cảm</text>
        <text x="210" y="140" fill="#6633A6" font-size="11" text-anchor="middle">• Quy luật thích ứng và Di chuyển</text>
        <text x="210" y="170" fill="#6633A6" font-size="11" text-anchor="middle">• Quy luật tương phản và Pha trộn</text>
        <text x="210" y="200" fill="#32105F" font-size="11" font-weight="bold" text-anchor="middle">Ứng dụng: Quản trị cảm xúc EQ</text>
        <path d="M370 120 L430 120" stroke="#8B5CF6" stroke-width="3"/>
        <rect x="430" y="20" width="320" height="200" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="590" y="50" fill="#32105F" font-size="14" font-weight="bold" text-anchor="middle">5.2 - 5.4. Ý CHÍ và HÀNH ĐỘNG</text>
        <text x="590" y="80" fill="#6633A6" font-size="11" text-anchor="middle">• Phẩm chất: Tính mục đích, độc lập</text>
        <text x="590" y="110" fill="#6633A6" font-size="11" text-anchor="middle">• Tính quyết đoán, kiên trì, tự chủ</text>
        <text x="590" y="140" fill="#6633A6" font-size="11" text-anchor="middle">• Cấu trúc hành động ý chí 3 giai đoạn</text>
        <text x="590" y="170" fill="#6633A6" font-size="11" text-anchor="middle">• Hành động tự động hóa: Kỹ xảo và Thói quen</text>
        <text x="590" y="200" fill="#32105F" font-size="11" font-weight="bold" text-anchor="middle">Rèn luyện: Kỷ luật tự thân</text>
      </svg>`,
      sections: [
        {
          id: '5.1',
          title: '5.1. Tình cảm',
          content: `Tình cảm là thái độ cảm xúc ổn định của con người đối với hiện thực, phản ánh mối quan hệ giữa hiện thực với nhu cầu và giá trị cá nhân:
- Phân biệt xúc cảm và tình cảm:
  + Xúc cảm (Emotion): Diễn ra nhất thời, tình huống, có tính sinh học thể chất, bộc lộ rõ rệt ra bên ngoài.
  + Tình cảm (Feeling/Sentiment): Ổn định, bền vững, được khái quát hóa cao, mang tính xã hội - lịch sử sâu sắc.
- Các quy luật cơ bản của tình cảm:
  1. Quy luật thích ứng: Cảm xúc lặp đi lặp lại nhiều lần với cường độ không đổi sẽ giảm dần độ nhạy cảm (hiện tượng "quen tai", "chai sạn cảm xúc").
  2. Quy luật lây lan: Cảm xúc, tình cảm có thể truyền từ cá nhân này sang cá nhân khác trong tập thể (tâm lý lây lan đám đông).
  3. Quy luật di chuyển: Tình cảm có thể chuyển từ một đối tượng này sang đối tượng khác ("Giận cá chém thớt", "Yêu nhau yêu cả đường đi").
  4. Quy luật tương phản: Tác động qua lại giữa các cảm xúc đối lập làm tăng cảm giác rung động (sau cơn đau khổ tột cùng, niềm vui nhỏ cũng đem lại hạnh phúc khôn tả).
  5. Quy luật pha trộn: Sự kết hợp giữa hai cảm xúc đối cực cùng tồn tại (ví dụ: ghen tuông = yêu thương + hoài nghi/tự ái).`,
          examples: 'Một quản lý bước vào phòng làm việc với nụ cười rạng rỡ và lời khen ngợi chân thành lập tức làm tan biến bầu không khí ủ rũ của cả phòng ban (quy luật lây lan tình cảm).',
          caseStudy: 'Hãng hàng không Vietnam Airlines huấn luyện tiếp viên hàng không quản trị cảm xúc theo chuẩn "Dịch vụ từ trái tim", biến cảm xúc tình huống thành tình cảm nghề nghiệp bền vững với hành khách.'
        },
        {
          id: '5.2',
          title: '5.2. Ý chí',
          content: `Ý chí là mặt năng động của ý thức, thể hiện khả năng con người tự xác định mục đích và nỗ lực vượt qua khó khăn để thực hiện mục đích:
- Ý chí phản ánh sức mạnh nội tâm của nhân cách, giúp con người tự làm chủ bản thân trước cám dỗ và gian khổ.
- Các phẩm chất ý chí cơ bản:
  1. Tính mục đích: Khả năng xác định rõ ràng mục tiêu cuộc sống và công việc, hướng mọi hành động vào mục tiêu đó.
  2. Tính độc lập: Khả năng tự đưa ra quyết định dựa trên niềm tin và sự suy xét đúng đắn, không a dua dao động.
  3. Tính quyết đoán: Khả năng đưa ra quyết định kịp thời, dứt khoát trong tình thế khó khăn mà không do dự kéo dài.
  4. Tính kiên trì: Khả năng duy trì nỗ lực vượt qua trở ngại lâu dài cho đến khi đạt được mục tiêu cuối cùng.
  5. Tính tự chủ: Khả năng kiềm chế cảm xúc bốc đồng, kiểm soát lời nói và hành vi cá nhân trong các tình huống căng thẳng.`,
          examples: 'Một vận động viên thể thao rèn luyện liên tục 4 năm trong điều kiện khắc nghiệt để đạt huy chương vàng Olympic là minh chứng rực rỡ cho phẩm chất kiên trì và tự chủ của ý chí.',
          caseStudy: 'Các nhà sáng lập startup công nghệ Việt Nam phải tôi luyện tính kiên trì và tính quyết đoán để vượt qua giai đoạn "thung lũng chết" tài chính trong 2 năm đầu khởi nghiệp.'
        },
        {
          id: '5.3',
          title: '5.3. Hành động ý chí',
          content: `Hành động ý chí là hành động có ý thức hướng đích, đòi hỏi nỗ lực khắc phục trở ngại để đạt mục đích:
- Ba giai đoạn của hành động ý chí:
  1. Giai đoạn chuẩn bị: Nhận thức mục đích, hình thành động cơ, đấu tranh động cơ (lựa chọn phương án tối ưu) và ra quyết định hành động.
  2. Giai đoạn thực hiện: Triển khai quyết định vào thực tế, gồm hành động bên ngoài và hành động kìm nén bên trong (vượt qua trở ngại chủ quan và khách quan).
  3. Giai đoạn đánh giá kết quả: So sánh kết quả thực tế với mục đích đã định, rút ra bài học kinh nghiệm để tự giáo dục.`,
          examples: 'Quyết định bỏ thuốc lá đòi hỏi trải qua giai đoạn đấu tranh động cơ khốc liệt giữa cơn thèm nicotine và ý thức bảo vệ sức khỏe, sau đó là chuỗi hành động kiềm chế hàng ngày.',
          caseStudy: 'Tại ngân hàng Vietcombank, quy trình phê duyệt hạn mức tín dụng được chuẩn hóa thành hành động ý chí chặt chẽ: thẩm định hồ sơ, cân nhắc rủi ro, đấu tranh động cơ phòng chống hối lộ và ký duyệt chịu trách nhiệm cá nhân.'
        },
        {
          id: '5.4',
          title: '5.4. Hành động tự động hóa',
          content: `Hành động tự động hóa là hành động vốn có ý thức nhưng qua quá trình lặp lại nhiều lần đã trở nên thuần thục, ít tiêu tốn sự kiểm soát của ý thức:
- Hai loại hành động tự động hóa:
  1. Kỹ xảo (Skill): Hình thành do luyện tập có ý thức, mang tính kỹ thuật, phụ thuộc vào mục đích và phương tiện (ví dụ: gõ bàn phím 10 ngón, lái xe ô tô).
  2. Thói quen (Habit): Nhu cầu hành động ăn sâu vào nếp sống, mang tính nhu cầu tâm lý, gắn liền với tình cảm (ví dụ: thói quen đọc sách trước khi ngủ, thói quen đúng giờ).
- Các quy luật hình thành kỹ xảo:
  + Quy luật tiến bộ không đồng đều: Ban đầu tiến bộ nhanh, sau đó chậm lại và đạt giai đoạn ổn định.
  + Quy luật đỉnh điểm: Mỗi cá nhân có ngưỡng giới hạn tối đa của một kỹ xảo.
  + Quy luật can thiệp kỹ xảo: Kỹ xảo cũ có thể hỗ trợ (chuyển giao) hoặc cản trở (giao thoa) việc hình thành kỹ xảo mới.`,
          examples: 'Người đánh máy tính 10 ngón thuần thục có thể vừa trò chuyện với đồng nghiệp vừa gõ chính xác văn bản mà không cần nhìn bàn phím (kỹ xảo).',
          caseStudy: 'Toyota áp dụng quy tắc 5S và tiêu chuẩn Kaizen để biến thói quen giữ gìn nơi làm việc sạch sẽ, ngăn nắp thành bản năng tự động hóa của từng công nhân sản xuất.'
        }
      ],
      reviewQuestions: [
        '1. Trình bày và phân tích 5 quy luật của tình cảm. Hãy nêu ví dụ minh họa cho quy luật lây lan trong doanh nghiệp.',
        '2. Phân tích các phẩm chất ý chí cơ bản và tầm quan trọng của tính kiên trì trong kỷ nguyên công nghệ.',
        '3. Phân biệt sự khác nhau giữa "Kỹ xảo" và "Thói quen". Làm thế nào để hình thành một thói quen tích cực?'
      ],
      practicalExercise: 'Hãy thiết lập kế hoạch rèn luyện một kỹ xảo hoặc thói quen tích cực (ví dụ: thói quen lập kế hoạch ngày theo phương pháp Eisenhower) trong vòng 21 ngày liên tục.'
    },
    {
      id: 6,
      title: 'Chương 6: NHÂN CÁCH VÀ SỰ HÌNH THÀNH NHÂN CÁCH',
      summary: 'Chương 6 tổng kết nhân cách con người với 4 thuộc tính cơ bản (xu hướng, tính cách, khí chất, năng lực), phân tích cơ sở thần kinh của 4 kiểu khí chất và vai trò của các yếu tố chi phối sự hình thành nhân cách.',
      keyTerms: [
        { term: 'Nhân cách', definition: 'Tổ hợp các thuộc tính tâm lý ổn định của cá nhân, quy định giá trị xã hội và hành vi của người đó trong cộng đồng.' },
        { term: 'Khí chất', definition: 'Thuộc tính tâm lý quy định tốc độ, cường độ và nhịp độ của các hoạt động tâm lý, dựa trên cơ sở sinh học thần kinh.' },
        { term: 'Năng lực', definition: 'Tổ hợp các thuộc tính tâm lý đáp ứng yêu cầu của một hoạt động nhất định và đảm bảo cho hoạt động đó đạt kết quả cao.' }
      ],
      mindmapSvg: `<svg viewBox="0 0 800 240" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="240" rx="16" fill="#F1EAFE"/>
        <rect x="30" y="20" width="350" height="200" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="205" y="48" fill="#32105F" font-size="13" font-weight="bold" text-anchor="middle">CẤU TRÚC NHÂN CÁCH (4 THUỘC TÍNH)</text>
        <text x="205" y="80" fill="#6633A6" font-size="11" text-anchor="middle">1. Xu hướng (Nhu cầu, lý tưởng, niềm tin)</text>
        <text x="205" y="110" fill="#6633A6" font-size="11" text-anchor="middle">2. Tính cách (Hệ thống thái độ và hành vi)</text>
        <text x="205" y="140" fill="#6633A6" font-size="11" text-anchor="middle">3. Khí chất (Hăng hái, bình thản, nóng, ưu tư)</text>
        <text x="205" y="170" fill="#6633A6" font-size="11" text-anchor="middle">4. Năng lực (Năng khiếu, tài năng, thiên tài)</text>
        <text x="205" y="200" fill="#32105F" font-size="11" font-weight="bold" text-anchor="middle">Thống nhất hữu cơ giữa Đức và Tài</text>
        <path d="M380 120 L420 120" stroke="#8B5CF6" stroke-width="3"/>
        <rect x="420" y="20" width="350" height="200" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="595" y="48" fill="#32105F" font-size="13" font-weight="bold" text-anchor="middle">YẾU TỐ HÌNH THÀNH NHÂN CÁCH</text>
        <text x="595" y="80" fill="#6633A6" font-size="11" text-anchor="middle">• Bẩm sinh - Di truyền: Tiền đề vật chất</text>
        <text x="595" y="110" fill="#6633A6" font-size="11" text-anchor="middle">• Môi trường tự nhiên và xã hội: Điều kiện tồn tại</text>
        <text x="595" y="140" fill="#32105F" font-size="11" font-weight="bold" text-anchor="middle">• Giáo dục: Giữ vai trò CHỦ ĐẠO</text>
        <text x="595" y="170" fill="#32105F" font-size="11" font-weight="bold" text-anchor="middle">• Hoạt động và Giao tiếp: Giữ vai trò QUYẾT ĐỊNH</text>
        <text x="595" y="200" fill="#6633A6" font-size="11" text-anchor="middle">Sự tự rèn luyện của chính chủ thể</text>
      </svg>`,
      sections: [
        {
          id: '6.1',
          title: '6.1. Nhân cách',
          content: `Nhân cách là sự tổng hòa các phẩm chất xã hội của một con người cụ thể, thể hiện qua hành vi đạo đức và hiệu quả đóng góp cho xã hội:
- Cấu trúc 4 thuộc tính cơ bản của nhân cách:
  1. Xu hướng nhân cách: Hệ thống các động lực định hướng hoạt động, gồm nhu cầu, hứng thú, lý tưởng sống, thế giới quan và niềm tin.
  2. Tính cách: Hệ thống thái độ ổn định của cá nhân đối với hiện thực (thái độ với công việc, với mọi người, với bản thân) và phương thức hành vi tương ứng.
  3. Khí chất: Thuộc tính tâm lý biểu hiện cường độ, tốc độ của các hoạt động tâm thần. Bốn kiểu khí chất cổ điển theo I.P. Pavlov:
     - Khí chất Hăng hái (Sanguine - Hệ thần kinh mạnh, cân bằng, linh hoạt): Nhanh nhẹn, cởi mở, hòa đồng, giàu sáng kiến nhưng dễ phân tán nếu công việc đơn điệu.
     - Khí chất Bình thản (Phlegmatic - Hệ thần kinh mạnh, cân bằng, không linh hoạt): Điềm đạm, cẩn trọng, kiên định, chịu được áp lực kéo dài nhưng thích nghi chậm.
     - Khí chất Nóng nảy (Choleric - Hệ thần kinh mạnh, không cân bằng, hưng phấn chiếm ưu thế): Nhiệt huyết, dám nghĩ dám làm, quyết liệt nhưng dễ nóng vội, cáu gắt.
     - Khí chất Ưu tư (Melancholic - Hệ thần kinh yếu): Nhạy cảm, chu đáo, tinh tế, giàu lòng thấu cảm nhưng dễ tự ti, yếu đuối trước sóng gió lớn.
  4. Năng lực: Thuộc tính quy định khả năng tiếp thu tri thức và thực hiện thành công một hoạt động. Các mức độ: Năng khiếu, Tài năng và Thiên tài.`,
          examples: 'Trong một đội dự án kinh doanh: Người khí chất Nóng nảy đóng vai trò tiên phong khai phá thị trường; người khí chất Hăng hái đảm nhiệm truyền thông PR; người khí chất Bình thản quản trị tài chính kế toán; người khí chất Ưu tư phụ trách chăm sóc khách hàng nhạy cảm.',
          caseStudy: 'Google áp dụng mô hình phân bổ nhân tài đa dạng tính cách và khí chất trong dự án Aristotle, chứng minh rằng các nhóm làm việc đạt hiệu suất cao nhất khi có sự tin tưởng và an toàn tâm lý (Psychological Safety) tôn trọng mọi cá tính.'
        },
        {
          id: '6.2',
          title: '6.2. Sự hình thành và phát triển nhân cách',
          content: `Sự hình thành và phát triển nhân cách là một quá trình phức tạp chịu sự tác động tương hỗ của 4 yếu tố:

1. Yếu tố Bẩm sinh - Di truyền:
- Cung cấp tiền đề vật chất và tư chất giải phẫu sinh học (cấu tạo não, giác quan, kiểu hệ thần kinh).
- Di truyền không quyết định nội dung xã hội của nhân cách, nhưng tạo điều kiện thuận lợi hoặc khó khăn cho sự phát triển.

2. Yếu tố Môi trường (Tự nhiên và Xã hội):
- Môi trường xã hội (gia đình, nhà trường, bạn bè, tổ chức) cung cấp các chuẩn mực văn hóa và điều kiện sống.

3. Yếu tố Giáo dục (Giữ vai trò CHỦ ĐẠO):
- Giáo dục định hướng mục tiêu hình thành nhân cách theo yêu cầu xã hội.
- Giáo dục tổ chức, dẫn dắt quá trình lĩnh hội tri thức và bù đắp các khiếm khuyết thể chất.
- Giáo dục đón đầu sự phát triển theo vùng phát triển gần nhất (Lev Vygotsky).

4. Hoạt động và Giao tiếp của cá nhân (Giữ vai trò QUYẾT ĐỊNH TRỰC TIẾP):
- Cá nhân không phải là vật chứa thụ động tiếp nhận giáo dục.
- Nhân cách là sản phẩm của chính chủ thể thông qua hoạt động thực tiễn và giao tiếp. Chỉ thông qua nỗ lực tự hoạt động, tự giáo dục thì các giá trị bên ngoài mới chuyển hóa thành phẩm chất bên trong.`,
          examples: 'Một người sinh ra có tư chất thính giác nhạy bén (di truyền) nếu được học tập trong nhạc viện (giáo dục) và ngày đêm khổ luyện đàn piano (hoạt động cá nhân) sẽ trở thành nghệ sĩ tài ba.',
          caseStudy: 'Chương trình phát triển tài năng trẻ tại Viettel áp dụng nguyên lý: Tổ chức giáo dục bài bản (vai trò chủ đạo) và giao việc khó, dự án áp lực cao để nhân sự tự rèn luyện vượt ngưỡng (vai trò quyết định của hoạt động thực tiễn).'
        }
      ],
      reviewQuestions: [
        '1. Trình bày cấu trúc 4 thuộc tính của nhân cách. Phân tích đặc điểm sinh lý và biểu hiện hành vi của 4 kiểu khí chất.',
        '2. Chứng minh vai trò chủ đạo của giáo dục và vai trò quyết định của hoạt động cá nhân đối với sự phát triển nhân cách.',
        '3. Một nhà quản trị nên ứng dụng kiến thức về khí chất như thế nào trong tuyển dụng và bố trí nhân sự?'
      ],
      practicalExercise: 'Hãy làm bài trắc nghiệm khí chất Eysenck (EPI), xác định kiểu khí chất của bản thân và viết bản tự nhận xét về những điểm mạnh cần phát huy và hạn chế cần khắc phục.'
    }
  ],
  references: [
    'Nguyễn Quang Uẩn (Chủ biên). (2020). Giáo trình Tâm lý học đại cương. NXB Đại học Quốc gia Hà Nội.',
    'Trần Trọng Thủy. (2018). Các phương pháp nghiên cứu tâm lý học. NXB Giáo dục Việt Nam.',
    'Leontiev, A. N. (2019). Hoạt động, ý thức, nhân cách (Bản dịch tiếng Việt). NXB Chính trị Quốc gia Sự thật.',
    'Pavlov, I. P. (2018). Các bài giảng về hoạt động của các bán cầu đại não. NXB Y học.',
    'Vygotsky, L. S. (2021). Mind in Society: The Development of Higher Psychological Processes. Harvard University Press. https://doi.org/10.2307/j.ctvjf9vz4',
    'Schultz, D. P. và Schultz, S. E. (2022). A History of Modern Psychology (11th ed.). Cengage Learning.'
  ]
};
