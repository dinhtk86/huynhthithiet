// Giáo trình điện tử: Tâm lý học quản lý (Mã: 0101000776 / MH32)
// Bám sát 100% Giáo trình của Trường CĐ Kinh tế TP.HCM

export const tlhqlTextbook = {
  courseId: 'tlhql',
  courseName: 'Tâm lý học quản lý',
  courseCode: '0101000776',
  credits: 3,
  hours: '45 tiết (Lý thuyết, Thảo luận và Tình huống quản trị)',
  department: 'Khoa Quản trị - Kinh doanh',
  instructor: 'ThS. Huỳnh Thị Thiệt',
  introduction: `Hoạt động quản trị là hoạt động có hướng đích tác động lên đối tượng bị quản trị mà sâu xa đó chính là con người. Giáo trình Tâm lý học quản lý trang bị cho sinh viên khối ngành Kinh tế và Quản trị kinh doanh các tri thức tâm lý nền tảng về tâm lý cá nhân người lao động, các hiện tượng tâm lý tập thể và phẩm chất, năng lực, nghệ thuật lãnh đạo của người quản lý trong thời kỳ hội nhập.`,
  objectives: {
    knowledge: [
      'A1. Trình bày được bản chất, đối tượng, nhiệm vụ và phương pháp nghiên cứu của tâm lý học quản lý.',
      'A2. Phân tích được các hiện tượng tâm lý cá nhân (nhận thức, tình cảm, nhân cách, ý chí, ngôn ngữ) trong hoạt động lao động.',
      'A3. Trình bày được các giai đoạn phát triển của tập thể, hiện tượng tâm lý nhóm, bầu không khí tâm lý và xung đột tổ chức.',
      'A4. Phân tích được uy tín, phong cách lãnh đạo, nghệ thuật giao tiếp và quy trình ra quyết định của nhà quản lý.'
    ],
    skills: [
      'B1. Vận dụng các phương pháp tác động tâm lý (thuyết phục, nêu gương, ám thị) vào điều hành công việc thực tiễn.',
      'B2. Nhận diện và giải quyết xung đột nội bộ, xây dựng bầu không khí tâm lý đoàn kết trong nhóm làm việc.',
      'B3. Rèn luyện kỹ năng truyền đạt, lắng nghe tích cực và nghệ thuật ra quyết định quản lý dân chủ.'
    ],
    responsibility: [
      'C1. Tuân thủ đạo đức của người quản lý, tôn trọng nhân phẩm và quyền lợi của người lao động.',
      'C2. Có tinh thần trách nhiệm, tính công tâm và ý thức tự hoàn thiện uy tín lãnh đạo.'
    ]
  },
  chapters: [
    {
      id: 1,
      title: 'CHƯƠNG 1. TỔNG QUAN VỀ TÂM LÝ HỌC QUẢN LÝ',
      summary: 'Chương 1 giới thiệu bức tranh tổng quan về khái niệm tâm lý, bản chất phản ánh hiện thực, khái niệm tâm lý học quản trị, đối tượng, nhiệm vụ và các phương pháp nghiên cứu khoa học phục vụ quản lý nhân sự hiệu quả.',
      keyTerms: [
        { term: 'Tâm lý học quản trị', definition: 'Ngành khoa học ứng dụng nghiên cứu các hiện tượng và quy luật tâm lý của con người trong các mối quan hệ quản trị nhằm tối ưu hóa hiệu quả hoạt động của tổ chức.' },
        { term: 'Phương pháp tác động tâm lý', definition: 'Hệ thống các cách thức tác động có định hướng của nhà quản lý lên tâm tư, tình cảm, nhận thức của nhân viên nhằm khơi dậy động lực làm việc tích cực.' }
      ],
      mindmapSvg: `<svg viewBox="0 0 800 240" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="240" rx="16" fill="#F1EAFE"/>
        <rect x="30" y="30" width="340" height="180" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="200" y="60" fill="#32105F" font-size="14" font-weight="bold" text-anchor="middle">1.1. TÂM LÝ CON NGƯỜI</text>
        <text x="200" y="95" fill="#6633A6" font-size="12" text-anchor="middle">• 1.1.1. Khái niệm tâm lý</text>
        <text x="200" y="125" fill="#6633A6" font-size="12" text-anchor="middle">• 1.1.2. Đặc điểm hiện tượng tâm lý</text>
        <text x="200" y="155" fill="#6633A6" font-size="12" text-anchor="middle">• 1.1.3. Chức năng định hướng, điều khiển</text>
        <text x="200" y="185" fill="#6633A6" font-size="12" text-anchor="middle">• 1.1.4. Bản chất phản ánh khách quan</text>
        <path d="M370 120 L430 120" stroke="#8B5CF6" stroke-width="3"/>
        <rect x="430" y="30" width="340" height="180" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="600" y="60" fill="#32105F" font-size="14" font-weight="bold" text-anchor="middle">1.2. TÂM LÝ HỌC QUẢN TRỊ</text>
        <text x="600" y="95" fill="#6633A6" font-size="12" text-anchor="middle">• 1.2.1. Khái niệm ngành khoa học</text>
        <text x="600" y="125" fill="#6633A6" font-size="12" text-anchor="middle">• 1.2.2. Vai trò trong quản trị hiện đại</text>
        <text x="600" y="155" fill="#6633A6" font-size="12" text-anchor="middle">• 1.2.3. Đối tượng và 1.2.4. Nhiệm vụ</text>
        <text x="600" y="185" fill="#6633A6" font-size="12" text-anchor="middle">• 1.2.5. Phương pháp nghiên cứu thực tiễn</text>
      </svg>`,
      sections: [
        {
          id: '1.1',
          title: '1.1. Tâm lý',
          content: `1.1.1. Khái niệm: Tâm lý là tất cả các hiện tượng tinh thần nảy sinh trong đầu óc con người, gắn liền và điều hành mọi hành động, hoạt động của con người.
1.1.2. Đặc điểm:
- Tâm lý mang tính chủ thể sâu sắc (cùng sự việc nhưng mỗi cá nhân cảm nhận, đánh giá khác nhau).
- Tâm lý mang tính gián tiếp và khái quát.
- Tâm lý có khả năng tác động ngược lại thế giới vật chất thông qua hoạt động thực tiễn của con người.
1.1.3. Chức năng:
- Chức năng định hướng: Xác định mục tiêu và hướng đi cho hành động.
- Chức năng động lực: Thúc đẩy, khích lệ hoặc kìm hãm hành vi.
- Chức năng điều khiển và điều chỉnh: Kiểm soát nhịp độ, sửa đổi sai sót để đạt kết quả tối ưu.
1.1.4. Bản chất: Tâm lý người mang bản chất xã hội - lịch sử, bắt nguồn từ hiện thực khách quan, phản ánh các mối quan hệ kinh tế - xã hội và biến đổi cùng tiến trình lịch sử văn hóa.`,
          examples: 'Cùng một chỉ tiêu KPI doanh số 1 tỷ đồng/tháng: nhân viên A nhìn nhận đây là cơ hội chứng tỏ năng lực và nhận thưởng lớn, trong khi nhân viên B lại cảm thấy đây là áp lực đè nặng. Nhà quản lý cần nắm vững đặc điểm chủ thể này để có cách động viên phù hợp.',
          caseStudy: 'Các thí nghiệm Hawthorne lịch sử (Elton Mayo, 1924-1932) tại nhà máy Western Electric chứng minh: Khi công nhân cảm nhận được sự quan tâm tâm lý và lắng nghe của ban giám đốc, năng suất lao động tăng vọt ngay cả khi điều kiện ánh sáng hay tiền lương không thay đổi.'
        },
        {
          id: '1.2',
          title: '1.2. Tâm lý học quản trị',
          content: `1.2.1. Khái niệm: Tâm lý học quản trị là khoa học nghiên cứu các hiện tượng tâm lý của cá nhân và tập thể trong quá trình quản trị nhằm tìm ra các quy luật chi phối, từ đó đề xuất các giải pháp nâng cao hiệu lực quản lý và thỏa mãn nhu cầu chính đáng của người lao động.
1.2.2. Vai trò:
- Giúp người lãnh đạo thấu hiểu bản thân và cấp dưới.
- Xây dựng bầu không khí đoàn kết, gắn bó và hạn chế xung đột tiêu cực.
- Tối ưu hóa việc phân công nhân sự "đúng người đúng việc" (Person - Job fit).
- Khơi gợi tiềm năng sáng tạo và động lực cống hiến bền vững.
1.2.3. Đối tượng nghiên cứu: Tâm lý của người lao động (chủ thể bị quản trị), tâm lý của nhà lãnh đạo (chủ thể quản trị) và các tương tác tâm lý tập thể trong tổ chức.
1.2.4. Nhiệm vụ: Nghiên cứu các quy luật tâm lý trong tổ chức lao động; phân tích cơ chế hình thành động lực; đề xuất các phương pháp tác động tâm lý khoa học và nhân văn.
1.2.5. Phương pháp nghiên cứu: Phương pháp quan sát hành vi, thực nghiệm tự nhiên trong tổ chức, trắc nghiệm tâm lý (test năng lực, nhân cách), phỏng vấn chuyên sâu và phân tích sản phẩm hoạt động.`,
          examples: 'Tại tập đoàn công nghệ Viettel, việc áp dụng tâm lý học quản trị thể hiện qua triết lý "Trưởng thành qua những thách thức và thất bại", giúp kỹ sư trẻ không sợ sai lầm khi thử nghiệm sản phẩm mới.',
          caseStudy: 'Tập đoàn cà phê Starbucks đào tạo các quản lý cửa hàng kỹ năng "Lắng nghe thấu cảm" và phương pháp nhận biết ngôn ngữ cơ thể của nhân viên pha chế (barista) để kịp thời hỗ trợ giải tỏa áp lực trong giờ cao điểm.'
        }
      ],
      reviewQuestions: [
        '1. Trình bày khái niệm, đặc điểm và các chức năng cơ bản của tâm lý người trong hoạt động quản lý.',
        '2. Phân tích đối tượng và nhiệm vụ của tâm lý học quản trị. Tại sao một nhà quản trị giỏi cần phải am hiểu tâm lý học?',
        '3. Trình bày ý nghĩa của thí nghiệm Hawthorne đối với sự ra đời của trường phái quan hệ con người trong quản trị.'
      ],
      practicalExercise: 'Hãy phân tích một tình huống cụ thể tại nơi bạn làm việc hoặc thực tập: Chỉ ra cách thức người quản lý đã vận dụng chức năng động lực của tâm lý để khích lệ nhân viên hoàn thành kế hoạch khó.'
    },
    {
      id: 2,
      title: 'CHƯƠNG 2. NHỮNG HIỆN TƯỢNG TÂM LÝ CÁ NHÂN',
      summary: 'Chương 2 phân tích sâu sắc các hiện tượng tâm lý cá nhân của người lao động và nhà quản lý, bao gồm hoạt động nhận thức, đời sống tình cảm, cấu trúc nhân cách, ý chí hành động và kỹ năng ngôn ngữ trong tổ chức.',
      keyTerms: [
        { term: 'Nhận thức cảm tính', definition: 'Mức độ nhận thức trực tiếp qua cảm giác và tri giác về các điều kiện vật chất của môi trường làm việc.' },
        { term: 'Đời sống tình cảm', definition: 'Hệ thống các rung cảm, thái độ yêu ghét của cá nhân đối với công việc, đồng nghiệp và tổ chức.' },
        { term: 'Nhân cách cá nhân', definition: 'Cấu trúc tổng hòa xu hướng, tính cách, khí chất và năng lực của người lao động.' }
      ],
      mindmapSvg: `<svg viewBox="0 0 800 240" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="240" rx="16" fill="#F1EAFE"/>
        <rect x="20" y="20" width="140" height="200" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="90" y="50" fill="#32105F" font-size="12" font-weight="bold" text-anchor="middle">2.1. NHẬN THỨC</text>
        <text x="90" y="85" fill="#6633A6" font-size="10" text-anchor="middle">• 2.1.1. Cảm tính</text>
        <text x="90" y="125" fill="#6633A6" font-size="10" text-anchor="middle">• 2.1.2. Trí nhớ</text>
        <text x="90" y="165" fill="#6633A6" font-size="10" text-anchor="middle">• 2.1.3. Lý tính</text>
        <rect x="175" y="20" width="140" height="200" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="245" y="50" fill="#32105F" font-size="12" font-weight="bold" text-anchor="middle">2.2. TÌNH CẢM</text>
        <text x="245" y="85" fill="#6633A6" font-size="10" text-anchor="middle">• 2.2.1. Khái niệm</text>
        <text x="245" y="125" fill="#6633A6" font-size="10" text-anchor="middle">• 2.2.2. Vai trò</text>
        <text x="245" y="165" fill="#6633A6" font-size="10" text-anchor="middle">• 2.2.4. Quy luật</text>
        <rect x="330" y="20" width="140" height="200" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="400" y="50" fill="#32105F" font-size="12" font-weight="bold" text-anchor="middle">2.3. NHÂN CÁCH</text>
        <text x="400" y="85" fill="#6633A6" font-size="10" text-anchor="middle">• 2.3.1. Khái niệm</text>
        <text x="400" y="125" fill="#6633A6" font-size="10" text-anchor="middle">• 2.3.2. Đặc điểm</text>
        <text x="400" y="165" fill="#6633A6" font-size="10" text-anchor="middle">• 2.3.3. Cấu trúc</text>
        <rect x="485" y="20" width="140" height="200" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="555" y="50" fill="#32105F" font-size="12" font-weight="bold" text-anchor="middle">2.4. Ý CHÍ</text>
        <text x="555" y="85" fill="#6633A6" font-size="10" text-anchor="middle">• 2.4.1. Bản chất ý chí</text>
        <text x="555" y="125" fill="#6633A6" font-size="10" text-anchor="middle">• 2.4.2. Hành động ý chí</text>
        <text x="555" y="165" fill="#6633A6" font-size="10" text-anchor="middle">• Phẩm chất vượt khó</text>
        <rect x="640" y="20" width="140" height="200" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="710" y="50" fill="#32105F" font-size="12" font-weight="bold" text-anchor="middle">2.5. NGÔN NGỮ</text>
        <text x="710" y="85" fill="#6633A6" font-size="10" text-anchor="middle">• 2.5.1. Khái niệm</text>
        <text x="710" y="125" fill="#6633A6" font-size="10" text-anchor="middle">• 2.5.2. Chức năng</text>
        <text x="710" y="165" fill="#6633A6" font-size="10" text-anchor="middle">• 2.5.3. Phân loại</text>
      </svg>`,
      sections: [
        {
          id: '2.1',
          title: '2.1. Hoạt động nhận thức',
          content: `2.1.1. Nhận thức cảm tính:
- Cảm giác và tri giác của người lao động đối với môi trường làm việc (ánh sáng, tiếng ồn, nhiệt độ nhà xưởng, giao diện phần mềm).
- Quy luật thích ứng và tính lựa chọn của tri giác ảnh hưởng trực tiếp tới sự chú ý và tỷ lệ sai sót trong thao tác kỹ thuật.
2.1.2. Trí nhớ:
- Khả năng lưu giữ quy trình vận hành tiêu chuẩn (SOP), tài liệu kỹ thuật và kinh nghiệm xử lý sự cố.
- Ứng dụng đường cong lãng quên để tổ chức đào tạo nhắc lại định kỳ cho nhân viên.
2.1.3. Nhận thức lý tính:
- Tư duy quản trị: Khả năng phân tích nguyên nhân gốc rễ, phán đoán rủi ro thị trường và tư duy phản biện.
- Tưởng tượng sáng tạo: Đề xuất cải tiến kỹ thuật, đổi mới mô hình kinh doanh và sản phẩm dịch vụ mới.`,
          examples: 'Nhà máy sản xuất điện thoại thông minh Samsung Thái Nguyên bố trí đèn chiếu sáng đạt chuẩn 500 lux và kiểm soát tiếng ồn dưới 70dB để bảo vệ nhận thức cảm tính của công nhân lắp ráp linh kiện vi mạch siêu nhỏ.',
          caseStudy: 'Công ty Cổ phần Sữa Việt Nam (Vinamilk) ứng dụng tư duy lý tính và công nghệ Big Data để dự báo nhu cầu sữa tươi học đường, giúp tối ưu hóa chuỗi cung ứng logistics toàn quốc.'
        },
        {
          id: '2.2',
          title: '2.2. Tình cảm',
          content: `2.2.1. Khái niệm: Tình cảm là thái độ cảm xúc ổn định của nhân viên đối với công việc, đồng nghiệp, cấp trên và thương hiệu của doanh nghiệp.
2.2.2. Vai trò: Tình cảm là chất xúc tác mạnh mẽ thúc đẩy động lực làm việc, lòng trung thành và tinh thần sẵn sàng cống hiến vượt mức mong đợi (Organizational Citizenship Behavior - OCB).
2.2.3. Đặc điểm: Mang tính xã hội, tính ổn định và tính chân thực sâu sắc.
2.2.4. Các quy luật của tình cảm trong quản lý:
- Quy luật lây lan: Bầu không khí nhiệt huyết hoặc sự hoang mang có thể lây lan từ một cá nhân sang cả tập thể.
- Quy luật thích ứng: Khen thưởng hoặc xử phạt kéo dài một kiểu sẽ giảm dần tác dụng tâm lý.
- Quy luật di chuyển: Nhân viên bị ức chế ngoài gia đình dễ trút giận lên đồng nghiệp hoặc khách hàng.
- Quy luật tương phản: Sự ghi nhận công sức sau một giai đoạn khó khăn đem lại cảm xúc tự hào to lớn.`,
          examples: 'Khi giám đốc chuỗi siêu thị Bách Hóa Xanh trực tiếp xuống cửa hàng động viên và tặng quà sinh nhật cho nhân viên thu ngân, hành động chân thành này kích hoạt quy luật tình cảm tích cực, giúp nhân viên gắn bó lâu dài.',
          caseStudy: 'Tập đoàn Zappos nổi tiếng thế giới về văn hóa "Trao gửi hạnh phúc" (Delivering Happiness), nơi người quản lý được đánh giá dựa trên mức độ xây dựng tình cảm tin cậy và niềm vui làm việc của nhân viên.'
        },
        {
          id: '2.3',
          title: '2.3. Nhân cách',
          content: `2.3.1. Khái niệm: Nhân cách là tổ hợp các phẩm chất đạo đức, thái độ và năng lực của một cá nhân trong tổ chức.
2.3.2. Đặc điểm: Tính thống nhất, tính ổn định và tính tích cực xã hội.
2.3.3. Cấu trúc nhân cách người lao động:
- Xu hướng: Nhu cầu cống hiến, lý tưởng nghề nghiệp và niềm tin vào sứ mệnh công ty.
- Tính cách: Thái độ đối với công việc (cần cù, trách nhiệm), đối với đồng nghiệp (chân thành, hợp tác) và đối với bản thân (khiêm tốn, tự giác).
- Khí chất: Bốn kiểu khí chất (hăng hái, bình thản, nóng nảy, ưu tư) quyết định phong cách tương tác và tốc độ xử lý công việc.
- Năng lực: Trình độ chuyên môn, kỹ năng mềm và khả năng giải quyết vấn đề thực tế.`,
          examples: 'Một chuyên viên kiểm toán cần có nét tính cách cẩn trọng, liêm chính và kiểu khí chất bình thản để rà soát hàng ngàn trang số liệu tài chính mà không bị dao động bởi áp lực bên ngoài.',
          caseStudy: 'Ngân hàng TMCP Quân đội (MB) áp dụng khung đánh giá năng lực kết hợp khảo sát chỉ số tính cách để bố trí cán bộ quản lý chi nhánh phù hợp với đặc thù thị trường địa phương.'
        },
        {
          id: '2.4',
          title: '2.4. Ý chí và hành động ý chí',
          content: `2.4.1. Ý chí: Là mặt năng động của ý thức, biểu hiện năng lực xác định mục tiêu rõ ràng, tự điều khiển hành vi và huy động nỗ lực tinh thần nhằm vượt qua khó khăn, trở ngại trong hoạt động quản trị.
- Các phẩm chất cơ bản của ý chí người lao động và nhà quản lý:
  + Tính mục đích: Biết gắn mục tiêu cá nhân với mục tiêu chiến lược của tổ chức.
  + Tính độc lập và quyết đoán: Tự chủ trong phán đoán, dám chọn phương án tối ưu đúng thời điểm mà không dao động.
  + Tính kiên trì và tự chủ: Duy trì cường độ nỗ lực bền bỉ, kiềm chế cảm xúc tiêu cực trước áp lực và cám dỗ.
2.4.2. Hành động ý chí:
- Giai đoạn chuẩn bị: Xác định mục tiêu, đấu tranh động cơ, lập kế hoạch, cân nhắc phương án rủi ro và đưa ra quyết định hành động dứt khoát.
- Giai đoạn thực hiện: Chuyển quyết định thành hành động thực tế, kiên trì khắc phục trở ngại khách quan (thiếu nguồn lực, biến động thị trường) và chủ quan (mệt mỏi, tâm lý ngại thay đổi).
- Giai đoạn đánh giá: Đối chiếu kết quả với mục tiêu, đúc rút bài học kinh nghiệm để củng cố bản lĩnh nghề nghiệp.`,
          examples: 'Đội ngũ kỹ sư Vingroup làm việc ngày đêm trong giai đoạn phát triển dòng xe điện VinFast VF8 vượt qua vô số trở ngại kỹ thuật quốc tế là minh chứng cho sức mạnh hành động ý chí.',
          caseStudy: 'Trường hợp vượt khó của các doanh nghiệp du lịch lữ hành Saigontourist trong đại dịch Covid-19: Lãnh đạo và nhân viên đã thể hiện phẩm chất kiên trì, linh hoạt chuyển đổi mô hình kinh doanh để duy trì việc làm.'
        },
        {
          id: '2.5',
          title: '2.5. Ngôn ngữ',
          content: `2.5.1. Khái niệm: Ngôn ngữ là phương tiện giao tiếp, công cụ tư duy và công cụ điều khiển hành vi của nhà quản lý.
2.5.2. Chức năng: Chức năng thông báo mệnh lệnh, chức năng thuyết phục và chức năng truyền cảm hứng.
2.5.3. Phân loại ngôn ngữ trong quản trị:
- Ngôn ngữ nói: Đối thoại trực tiếp, thuyết trình, họp giao ban.
- Ngôn ngữ viết: Email, công văn, quy chế nội bộ, hợp đồng lao động.
- Ngôn ngữ không lời (Body language): Ánh mắt, nụ cười, tư thế, khoảng cách giao tiếp phản ánh sự tự tin và lòng chân thành của người lãnh đạo.`,
          examples: 'Một câu khen ngợi đúng lúc bằng ngôn từ ấm áp trước tập thể có giá trị tinh thần lớn hơn rất nhiều so với một thông báo khen thưởng khô khan qua văn bản hành chính.',
          caseStudy: 'Tại Tập đoàn Bưu chính Viễn thông VNPT, các lớp tập huấn "Nghệ thuật giao tiếp phi ngôn ngữ và ngôn ngữ tích cực" giúp các trưởng phòng nâng cao hiệu quả đối thoại và giảm thiểu xung đột nội bộ.'
        }
      ],
      reviewQuestions: [
        '1. Phân tích các quy luật tình cảm và nêu giải pháp ứng dụng nhằm xây dựng môi trường làm việc tích cực trong doanh nghiệp.',
        '2. Nhân cách người lao động gồm những yếu tố nào? Làm thế nào để bố trí nhân sự phù hợp với cấu trúc nhân cách?',
        '3. Trình bày vai trò của ngôn ngữ không lời (body language) trong giao tiếp quản trị.'
      ],
      practicalExercise: 'Hãy nhận xét về phong cách ngôn ngữ (nói, viết, phi ngôn ngữ) của một người quản lý mà bạn kính trọng và đề xuất bài học rút ra cho bản thân.'
    },
    {
      id: 3,
      title: 'CHƯƠNG 3. NHỮNG HIỆN TƯỢNG TÂM LÝ TẬP THỂ',
      summary: 'Chương 3 nghiên cứu bản chất của tập thể lao động, 3 giai đoạn phát triển nhóm và 5 hiện tượng tâm lý tập thể quan trọng: quan hệ liên nhân cách, sự hòa hợp, bầu không khí tâm lý, dư luận và quản trị xung đột.',
      keyTerms: [
        { term: 'Tập thể lao động', definition: 'Nhóm người có tổ chức, liên kết với nhau bằng mục tiêu xã hội chung, hoạt động có sự phối hợp và tuân thủ chuẩn mực đạo đức.' },
        { term: 'Bầu không khí tâm lý', definition: 'Trạng thái tâm lý tổng thể của tập thể, phản ánh mức độ hài lòng, sự hòa hợp và tinh thần đoàn kết giữa các thành viên.' },
        { term: 'Xung đột tập thể', definition: 'Sự đối kháng, bất đồng quan điểm, lợi ích hoặc giá trị giữa các cá nhân hay bộ phận trong tổ chức.' }
      ],
      mindmapSvg: `<svg viewBox="0 0 800 240" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="240" rx="16" fill="#F1EAFE"/>
        <rect x="30" y="25" width="220" height="190" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="140" y="55" fill="#32105F" font-size="13" font-weight="bold" text-anchor="middle">3.1 và 3.2. TẬP THỂ</text>
        <text x="140" y="90" fill="#6633A6" font-size="11" text-anchor="middle">• 3.1. Khái niệm tập thể</text>
        <text x="140" y="125" fill="#6633A6" font-size="11" text-anchor="middle">• 3.3.1. GĐ Hình thành</text>
        <text x="140" y="155" fill="#6633A6" font-size="11" text-anchor="middle">• 3.3.2. GĐ Phân hóa</text>
        <text x="140" y="185" fill="#6633A6" font-size="11" text-anchor="middle">• 3.3.3. GĐ Phát triển trọn vẹn</text>
        <path d="M250 120 L300 120" stroke="#8B5CF6" stroke-width="3"/>
        <rect x="300" y="25" width="470" height="190" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="535" y="55" fill="#32105F" font-size="14" font-weight="bold" text-anchor="middle">3.3. NĂM HIỆN TƯỢNG TÂM LÝ TẬP THỂ</text>
        <rect x="320" y="75" width="200" height="55" rx="8" fill="#F1EAFE"/>
        <text x="420" y="95" fill="#32105F" font-size="11" font-weight="bold" text-anchor="middle">3.3.1. Quan hệ thành viên</text>
        <text x="420" y="115" fill="#6633A6" font-size="10" text-anchor="middle">Chính thức và Phi chính thức</text>
        <rect x="545" y="75" width="205" height="55" rx="8" fill="#F1EAFE"/>
        <text x="647" y="95" fill="#32105F" font-size="11" font-weight="bold" text-anchor="middle">3.3.2. Sự hòa hợp tâm lý</text>
        <text x="647" y="115" fill="#6633A6" font-size="10" text-anchor="middle">Tương thích khí chất, giá trị</text>
        <rect x="320" y="140" width="135" height="60" rx="8" fill="#F1EAFE"/>
        <text x="387" y="162" fill="#32105F" font-size="10" font-weight="bold" text-anchor="middle">3.3.3. Bầu không khí</text>
        <text x="387" y="182" fill="#6633A6" font-size="9" text-anchor="middle">Thuận lợi vs Ngột ngạt</text>
        <rect x="470" y="140" width="135" height="60" rx="8" fill="#F1EAFE"/>
        <text x="537" y="162" fill="#32105F" font-size="10" font-weight="bold" text-anchor="middle">3.3.4. Dư luận tập thể</text>
        <text x="537" y="182" fill="#6633A6" font-size="9" text-anchor="middle">Định hướng dư luận lành mạnh</text>
        <rect x="620" y="140" width="135" height="60" rx="8" fill="#F1EAFE"/>
        <text x="687" y="162" fill="#32105F" font-size="10" font-weight="bold" text-anchor="middle">3.3.5. Xung đột nhóm</text>
        <text x="687" y="182" fill="#6633A6" font-size="9" text-anchor="middle">Hóa giải theo Thomas-Kilmann</text>
      </svg>`,
      sections: [
        {
          id: '3.1',
          title: '3.1. Khái niệm tập thể',
          content: `Tập thể là một nhóm người phát triển ở trình độ cao, được liên kết bởi mục đích hoạt động chung có ý nghĩa xã hội, có cơ cấu tổ chức chặt chẽ và sự phụ thuộc lẫn nhau giữa các thành viên.
- Phân biệt giữa đám đông hỗn tạp và tập thể:
  + Đám đông: Tập hợp ngẫu nhiên, mục đích rời rạc, liên kết lỏng lẻo, dễ bị chi phối bởi cảm xúc bộc phát.
  + Tập thể: Có tính định hướng xã hội cao, có kỷ luật tự giác, có chuẩn mực đạo đức và sự tương trợ thực chất.`,
          examples: 'Một nhóm hành khách chen lấn lên xe buýt là một đám đông ngẫu nhiên; nhưng một tổ kỹ sư 5 người cùng nhau giải quyết sự cố mạng cáp quang biển theo quy trình phân công rõ ràng là một tập thể lao động.',
          caseStudy: 'Mô hình tiểu đội tác chiến nhỏ của Viettel Global tại các thị trường châu Phi hoạt động theo nguyên tắc tập thể gắn kết cao độ: một thành viên gặp khó khăn thì cả đội cùng hiệp lực hỗ trợ.'
        },
        {
          id: '3.2',
          title: '3.2. Các giai đoạn phát triển của tập thể',
          content: `Quá trình phát triển từ một nhóm mới tập hợp thành một tập thể vững mạnh trải qua 3 giai đoạn:
3.3.1. Giai đoạn hình thành (Forming):
- Các thành viên mới làm quen, còn giữ khoảng cách, thăm dò lẫn nhau và chờ đợi chỉ đạo từ cấp trên.
3.3.2. Giai đoạn phân hóa (Storming - Xung đột và Định hình):
- Xuất hiện sự va chạm về quan điểm cá nhân, cạnh tranh ngầm, phân chia các nhóm nhỏ không chính thức. Nếu lãnh đạo thiếu khéo léo, nhóm dễ rạn nứt.
3.3.3. Giai đoạn hình thành trọn vẹn và phát triển (Norming và Performing):
- Các thành viên thấu hiểu, thống nhất chuẩn mực, hợp tác nhịp nhàng, tin tưởng tuyệt đối và đạt hiệu suất công việc tối đa.`,
          examples: 'Khi thành lập một chi nhánh ngân hàng mới, trong 3 tháng đầu nhân viên thường dè dặt (giai đoạn 1), từ tháng thứ 4-6 xuất hiện tranh luận về cách chia chỉ tiêu (giai đoạn 2), và từ tháng thứ 7 trở đi bắt đầu phối hợp nhịp nhàng (giai đoạn 3).',
          caseStudy: 'Tập đoàn Unilever tổ chức các hoạt động Team Building định kỳ và chương trình Buddy Mentoring để giúp các nhóm dự án rút ngắn giai đoạn xung đột, nhanh chóng bước vào giai đoạn phát triển trọn vẹn.'
        },
        {
          id: '3.3',
          title: '3.3. Những hiện tượng tâm lý tập thể',
          content: `Năm hiện tượng tâm lý quan trọng chi phối sức mạnh của tập thể:
3.3.1. Mối quan hệ giữa các thành viên: Quan hệ chính thức (dựa trên chức danh, thẩm quyền, nội quy) và quan hệ phi chính thức (dựa trên tình cảm, sở thích cá nhân, đồng hương). Nhà quản lý phải khéo léo kết hợp hai hệ thống này.
3.3.2. Sự hòa hợp giữa các thành viên: Sự tương thích về khí chất, tính cách và giá trị văn hóa, giúp giảm ma sát nội bộ.
3.3.3. Bầu không khí tâm lý tập thể:
- Bầu không khí tích cực: Tin cậy, vui vẻ, cởi mở, hỗ trợ lẫn nhau, khuyến khích sáng tạo.
- Bầu không khí tiêu cực: Nghi kỵ, đố kỵ, bè phái, đối phó và ngột ngạt.
3.3.4. Dư luận trong tập thể: Phán đoán, đánh giá của đa số thành viên về một sự kiện hay hành vi nào đó. Dư luận tích cực là công cụ giáo dục mạnh mẽ; dư luận tiêu cực (tin đồn thất thiệt) làm xói mòn tổ chức.
3.3.5. Xung đột trong tập thể:
- Phân loại: Xung đột công việc (tích cực nếu được kiểm soát) và xung đột cảm xúc/quan hệ cá nhân (tiêu cực).
- Năm phương thức xử lý xung đột theo mô hình Thomas - Kilmann: Cạnh tranh (Áp đảo), Né tránh, Nhượng bộ, Thỏa hiệp và Hợp tác (Win - Win).`,
          examples: 'Khi có tin đồn công ty sắp cắt giảm nhân sự, dư luận tập thể hoang mang làm giảm 40% năng suất. Ban giám đốc chủ động họp toàn thể công khai lộ trình tái cơ cấu và cam kết hỗ trợ, dập tắt ngay tin đồn thất thiệt.',
          caseStudy: 'Tại Công ty Cổ phần Cơ điện Lạnh (REE), bà Nguyễn Thị Mai Thanh áp dụng phương pháp giải quyết xung đột bằng "Hợp tác Win-Win": tạo diễn đàn mở cho các kỹ sư trẻ phản biện phương án kỹ thuật của kỹ sư trưởng để tìm giải pháp tối ưu nhất cho công trình.'
        }
      ],
      reviewQuestions: [
        '1. Trình bày các giai đoạn phát triển của tập thể lao động và vai trò của nhà lãnh đạo trong từng giai đoạn.',
        '2. Bầu không khí tâm lý tập thể là gì? Phân tích các yếu tố ảnh hưởng và biện pháp cải thiện bầu không khí tâm lý.',
        '3. Trình bày 5 phương pháp giải quyết xung đột theo mô hình Thomas - Kilmann và tình huống áp dụng từng phương pháp.'
      ],
      practicalExercise: 'Hãy phân tích một cuộc xung đột bạn từng chứng kiến trong làm việc nhóm: Xác định nguyên nhân, phương pháp xử lý đã áp dụng và đề xuất giải pháp tối ưu hơn theo mô hình Thomas - Kilmann.'
    },
    {
      id: 4,
      title: 'CHƯƠNG 4. TÂM LÝ CỦA NHÀ LÃNH ĐẠO',
      summary: 'Chương 4 là chương đúc kết về nhân cách và phẩm chất của nhà lãnh đạo, nghệ thuật ngôn ngữ truyền đạt - lắng nghe, các phong cách lãnh đạo kinh điển, uy tín thực chất và quy trình ra quyết định quản trị sáng suốt.',
      keyTerms: [
        { term: 'Nhà lãnh đạo', definition: 'Người có khả năng định hướng tầm nhìn, truyền cảm hứng và dẫn dắt tập thể thực hiện thắng lợi các mục tiêu chung.' },
        { term: 'Uy tín lãnh đạo', definition: 'Sự tín nhiệm, kính trọng và thừa nhận tự nguyện của cấp dưới đối với năng lực và phẩm chất của người đứng đầu.' },
        { term: 'Phong cách lãnh đạo', definition: 'Hệ thống các phương thức, thói quen và cách thức ứng xử đặc trưng mà nhà lãnh đạo sử dụng để tác động lên cấp dưới.' }
      ],
      mindmapSvg: `<svg viewBox="0 0 800 240" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="240" rx="16" fill="#F1EAFE"/>
        <rect x="30" y="25" width="220" height="190" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="140" y="55" fill="#32105F" font-size="13" font-weight="bold" text-anchor="middle">4.1 và 4.4. NHÂN CÁCH</text>
        <text x="140" y="90" fill="#6633A6" font-size="11" text-anchor="middle">• 4.1. Khái niệm nhà lãnh đạo</text>
        <text x="140" y="125" fill="#6633A6" font-size="11" text-anchor="middle">• 4.4. Nhân cách và Bản lĩnh</text>
        <text x="140" y="155" fill="#6633A6" font-size="11" text-anchor="middle">• Trí tuệ cảm xúc EQ</text>
        <text x="140" y="185" fill="#6633A6" font-size="11" text-anchor="middle">• Năng lực thích ứng linh hoạt</text>
        <path d="M250 120 L290 120" stroke="#8B5CF6" stroke-width="3"/>
        <rect x="290" y="25" width="230" height="190" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="405" y="55" fill="#32105F" font-size="13" font-weight="bold" text-anchor="middle">4.2 và 4.3. NGHỆ THUẬT</text>
        <text x="405" y="90" fill="#6633A6" font-size="11" text-anchor="middle">• 4.2.1. Ngôn ngữ truyền đạt</text>
        <text x="405" y="120" fill="#6633A6" font-size="11" text-anchor="middle">• 4.2.2. Lắng nghe thấu cảm</text>
        <text x="405" y="150" fill="#6633A6" font-size="11" text-anchor="middle">• 4.3.1. Khái niệm phong cách</text>
        <text x="405" y="180" fill="#32105F" font-size="11" font-weight="bold" text-anchor="middle">• Độc đoán - Dân chủ - Tự do</text>
        <path d="M520 120 L560 120" stroke="#8B5CF6" stroke-width="3"/>
        <rect x="560" y="25" width="210" height="190" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="665" y="55" fill="#32105F" font-size="13" font-weight="bold" text-anchor="middle">4.5 và 4.6. QUYẾT ĐỊNH</text>
        <text x="665" y="90" fill="#6633A6" font-size="11" text-anchor="middle">• 4.5. Uy tín thực chất</text>
        <text x="665" y="120" fill="#6633A6" font-size="11" text-anchor="middle">• Chống uy tín giả tạo</text>
        <text x="665" y="150" fill="#6633A6" font-size="11" text-anchor="middle">• 4.6. Quá trình ra quyết định</text>
        <text x="665" y="180" fill="#32105F" font-size="11" font-weight="bold" text-anchor="middle">• Các bẫy tâm lý sai lầm</text>
      </svg>`,
      sections: [
        {
          id: '4.1',
          title: '4.1. Khái niệm nhà lãnh đạo',
          content: `Nhà lãnh đạo (Leader) là chủ thể quản trị có tầm nhìn chiến lược, năng lực tập hợp, gây ảnh hưởng và truyền cảm hứng để tập thể tự nguyện phối hợp thực hiện thắng lợi mục tiêu chung của tổ chức.
- Bản chất của hoạt động lãnh đạo: Khác với quyền lực cưỡng chế thuần túy, lãnh đạo dựa trên sự dẫn dắt tinh thần, định hướng giá trị và khơi mở tiềm năng con người.
- Phân biệt giữa "Lãnh đạo" (Leadership) và "Quản lý" (Management):
  + Quản lý: Tập trung vào lập kế hoạch ngắn hạn, phân bổ nguồn lực, kiểm soát quy trình, giảm thiểu sai lệch và duy trì trật tự ổn định của hệ thống hiện có.
  + Lãnh đạo: Tập trung vào hoạch định tầm nhìn dài hạn, kiến tạo văn hóa, thúc đẩy đổi mới sáng tạo, gắn kết con người và dẫn dắt tổ chức vượt qua biến động.
- Vai trò cốt lõi: Người định hướng chiến lược, người gắn kết tập thể, người đại diện giá trị và người phát triển đội ngũ kế cận.`,
          examples: 'Một giám đốc nhà máy kiểm soát định mức nguyên vật liệu chặt chẽ là người quản lý giỏi; người vạch ra tầm nhìn chuyển đổi toàn bộ nhà máy sang năng lượng tái tạo và truyền cảm hứng cho hàng ngàn công nhân cùng làm là nhà lãnh đạo xuất sắc.',
          caseStudy: 'Chủ tịch Tập đoàn FPT Trương Gia Bình nổi tiếng với khả năng lãnh đạo truyền cảm hứng, khơi dậy tinh thần xuất khẩu phần mềm Việt Nam ra toàn cầu từ những năm 2000 khi đất nước còn nhiều khó khăn.'
        },
        {
          id: '4.2',
          title: '4.2. Ngôn ngữ của nhà lãnh đạo',
          content: `Ngôn ngữ là công cụ điều hành trực tiếp và tinh tế nhất của người lãnh đạo trong giao tiếp quản trị:
4.2.1. Truyền đạt:
- Nguyên tắc chính xác và mạch lạc: Thông điệp mục tiêu, phân công nhiệm vụ và thời hạn phải rõ ràng, tránh đa nghĩa gây hiểu nhầm.
- Phù hợp đối tượng tiếp nhận: Điều chỉnh từ vựng, tốc độ và ví dụ minh họa tương thích với trình độ chuyên môn và tâm thế người nghe.
- Kết hợp ngôn ngữ có lời và phi ngôn ngữ: Giọng điệu điềm tĩnh, ánh mắt trực diện và cử chỉ cởi mở giúp gia tăng độ tin cậy của thông điệp.
4.2.2. Lắng nghe:
- Phân biệt nghe thụ động (chỉ tiếp nhận âm thanh bề mặt) với lắng nghe tích cực và lắng nghe thấu cảm (Empathetic Listening).
- Kỹ thuật lắng nghe hiệu quả: Không ngắt lời khi nhân viên đang trình bày, quan sát tín hiệu cảm xúc, tóm lược xác nhận lại ý chính và phản hồi mang tính xây dựng.`,
          examples: 'Một giám đốc điều hành biết dành 70% thời gian cuộc họp để lắng nghe các trưởng nhóm trình bày và chỉ dùng 30% thời gian để tóm tắt, kết luận sẽ xây dựng được sự đồng thuận tuyệt đối.',
          caseStudy: 'Tại Tập đoàn Biti\'s, Tổng Giám đốc Vưu Lệ Quyên khởi xướng dự án "Happy Biti\'s", đưa kỹ năng lắng nghe sâu không phán xét vào chương trình đào tạo văn hóa cho toàn bộ cấp quản lý.'
        },
        {
          id: '4.3',
          title: '4.3. Phong cách lãnh đạo',
          content: `4.3.1. Khái niệm: Phong cách lãnh đạo là phương thức ứng xử và cách thức ra quyết định tương đối ổn định của người lãnh đạo trong quá trình quản lý.
4.3.2. Ba phong cách lãnh đạo kinh điển của Kurt Lewin:
1. Phong cách độc đoán (Autocratic): Lãnh đạo tự quyết định mọi việc, chỉ giao mệnh lệnh và kiểm soát gắt gao. Phù hợp trong tình huống khẩn cấp, thời chiến hoặc khi nhân viên thiếu kỷ luật, năng lực yếu.
2. Phong cách dân chủ (Democratic): Lắng nghe, thảo luận, khuyến khích cấp dưới đóng góp ý kiến trước khi ra quyết định. Phù hợp trong điều kiện bình thường, nhân viên có trình độ cao, cần phát huy sáng tạo.
3. Phong cách tự do (Laissez-faire): Trao quyền tối đa cho cấp dưới tự chủ, lãnh đạo chỉ hỗ trợ nguồn lực. Phù hợp với các nhóm chuyên gia nghiên cứu khoa học, viện nghiên cứu và phát triển, nghệ sĩ sáng tạo.
- Mô hình lãnh đạo tình huống (Hersey và Blanchard): Nhà lãnh đạo giỏi không cố định ở một phong cách duy nhất mà linh hoạt biến đổi theo mức độ sẵn sàng về năng lực và động lực của nhân viên (Chỉ đạo -> Hướng dẫn -> Hỗ trợ -> Ủy quyền).`,
          examples: 'Khi nhà máy xảy ra hỏa hoạn, giám đốc phải dùng phong cách độc đoán để ra lệnh sơ tán lập tức; nhưng khi xây dựng chiến lược sản phẩm mới cho năm sau, người đó phải chuyển sang phong cách dân chủ để tập hợp trí tuệ.',
          caseStudy: 'Chủ tịch Tập đoàn Vingroup Phạm Nhật Vượng kết hợp nhuần nhuyễn phong cách quyết liệt, chuẩn chỉ tiến độ trong quản trị sản xuất với phong cách ủy quyền, thu hút nhân tài quốc tế cho các dự án xe điện và AI.'
        },
        {
          id: '4.4',
          title: '4.4. Nhân cách của nhà lãnh đạo',
          content: `Nhân cách người lãnh đạo là tổng hòa phẩm chất đạo đức, năng lực trí tuệ và bản lĩnh tâm lý quyết định tầm ảnh hưởng lâu dài đối với tổ chức:
- Phẩm chất đạo đức và chính trị - xã hội: Liêm chính, công tâm trong đánh giá thưởng phạt, dám nhận trách nhiệm trước sai sót, không vụ lợi và tôn trọng nhân phẩm người lao động.
- Phẩm chất trí tuệ và năng lực tổ chức: Tầm nhìn chiến lược, tư duy hệ thống, khả năng phân tích nhạy bén trước biến động thị trường và tinh thần học tập suốt đời.
- Trí tuệ cảm xúc (EQ theo mô hình 5 thành tố của Daniel Goleman):
  + Tự nhận thức (Self-awareness): Hiểu rõ cảm xúc, điểm mạnh và giới hạn của bản thân.
  + Tự điều chỉnh (Self-regulation): Kiềm chế nóng nảy, giữ bình tĩnh khi xử lý khủng hoảng.
  + Động lực tự thân (Motivation): Bền bỉ theo đuổi chuẩn mực xuất sắc vì giá trị chung.
  + Sự thấu cảm (Empathy): Đọc hiểu tâm tư, nhu cầu và góc nhìn của cấp dưới.
  + Kỹ năng xã hội (Social skills): Xây dựng mạng lưới quan hệ tin cậy và hóa giải bất đồng khéo léo.`,
          examples: 'Nhà lãnh đạo dám đứng ra nhận trách nhiệm trước hội đồng quản trị về thất bại của một dự án thay vì đổ lỗi cho cấp dưới sẽ nhận được sự tôn trọng và lòng trung thành tuyệt đối của toàn thể nhân viên.',
          caseStudy: 'CEO Apple Tim Cook được ngưỡng mộ toàn cầu nhờ phẩm chất điềm tĩnh, liêm chính, tôn trọng quyền riêng tư người dùng và năng lực EQ bậc thầy trong điều hành chuỗi cung ứng toàn cầu.'
        },
        {
          id: '4.5',
          title: '4.5. Uy tín của nhà lãnh đạo',
          content: `4.5.1. Khái niệm: Uy tín là sự thừa nhận và kính phục tự giác của tập thể đối với phẩm chất và năng lực của người lãnh đạo.
4.5.2. Đặc điểm: Mang tính xã hội, tính lịch sử và không thể mua bán bằng tiền hay cưỡng ép bằng quyền lực hành chính.
4.5.3. Vai trò: Uy tín là tài sản vô hình quý giá nhất, biến mệnh lệnh thành hành động tự nguyện của nhân viên.
4.5.4. Phân loại uy tín:
- Uy tín thực chất: Xây dựng trên tài năng chuyên môn thực sự, đạo đức gương mẫu, sự công tâm và tình thương yêu con người.
- Uy tín giả tạo: Dựa vào chức vụ quyền lực hù dọa, mị dân, hứa suông hoặc bè phái. Uy tín giả tạo sẽ nhanh chóng sụp đổ khi chức vụ chấm dứt hoặc gặp thử thách thực tế.`,
          examples: 'Chủ tịch Hồ Chí Minh là hiện thân tuyệt đối của uy tín thực chất: tài năng lỗi lạc, cuộc sống thanh bạch giản dị và sự hy sinh trọn đời vì hạnh phúc nhân dân.',
          caseStudy: 'Trường hợp sụp đổ của Tập đoàn Enron (Mỹ): Các lãnh đạo cấp cao xây dựng uy tín giả tạo bằng số liệu kế toán gian lận, cuối cùng dẫn tới sự phá sản của tập đoàn và án phạt tù cho các nhà quản lý.'
        },
        {
          id: '4.6',
          title: '4.6. Quyết định của nhà lãnh đạo',
          content: `4.6.1. Khái niệm: Quyết định quản trị là hành vi sáng tạo có ý thức của người lãnh đạo nhằm lựa chọn phương án hành động tối ưu để đạt mục tiêu trong điều kiện nguồn lực xác định.
4.6.2. Các yếu tố ảnh hưởng: Đặc điểm tâm lý cá nhân người ra quyết định (thiên kiến nhận thức, mức độ chấp nhận rủi ro), thông tin dữ liệu sẵn có, áp lực thời gian và văn hóa tổ chức.
4.6.3. Các phương pháp ra quyết định:
- Phương pháp trực giác: Dựa trên kinh nghiệm và linh cảm.
- Phương pháp lý tính: Phân tích định lượng, mô hình hóa toán học và dữ liệu.
- Phương pháp tập thể (Brainstorming, Delphi): Phát huy trí tuệ nhóm để đa dạng hóa phương án.
4.6.4. Các giai đoạn của quá trình ra quyết định:
1. Nhận thức và định nghĩa chuẩn xác vấn đề.
2. Thu thập và xử lý thông tin liên quan.
3. Xây dựng các phương án khả thi.
4. Đánh giá và lựa chọn phương án tối ưu.
5. Tổ chức thực thi quyết định.
6. Kiểm tra, đánh giá kết quả và điều chỉnh phản hồi.`,
          examples: 'Quyết định chuyển đổi toàn bộ thương hiệu Biti\'s từ dép xăng-đan truyền thống sang dòng giày thể thao Biti\'s Hunter là quyết định chiến lược sáng suốt dựa trên phân tích tâm lý khách hàng trẻ tuổi.',
          caseStudy: 'Amazon áp dụng nguyên tắc "Quyết định loại 1 (không thể hoàn tác - cần suy xét cẩn trọng) và Quyết định loại 2 (có thể hoàn tác - cần ra quyết định thật nhanh với 70% thông tin)" của Jeff Bezos để duy trì tốc độ đổi mới sáng tạo.'
        }
      ],
      reviewQuestions: [
        '1. Phân biệt sự khác nhau giữa nhà quản lý và nhà lãnh đạo. Trình bày các phẩm chất tâm lý của nhà lãnh đạo hiện đại.',
        '2. Phân tích 3 phong cách lãnh đạo của Kurt Lewin và mô hình lãnh đạo tình huống của Hersey và Blanchard.',
        '3. Uy tín thực chất là gì? Phân biệt uy tín thực chất và uy tín giả tạo. Người lãnh đạo cần làm gì để xây dựng uy tín bền vững?'
      ],
      practicalExercise: 'Hãy đóng vai một giám đốc chi nhánh mới tiếp quản một đơn vị đang bị chia rẽ bè phái: Viết bài phát biểu nhậm chức 500 từ thể hiện nghệ thuật ngôn ngữ và phương pháp xây dựng uy tín ban đầu.'
    }
  ],
  references: [
    'Hoàng Tú Uyên, Huỳnh Thị Thiệt, Trần Kim Đính và Nguyễn Thị Trúc Phương. (2021). Giáo trình Tâm lý học quản lý. Trường Cao đẳng Kinh tế Thành phố Hồ Chí Minh.',
    'Nguyễn Hữu Lam. (2020). Hành vi tổ chức và quản trị con người. NXB Kinh tế TP.HCM.',
    'Robbins, S. P. và Judge, T. A. (2022). Organizational Behavior (19th ed.). Pearson. https://doi.org/10.1080/00220671.2022.2030012',
    'Goleman, D. (2020). Trí tuệ xúc cảm trong công việc (Bản dịch tiếng Việt). NXB Lao Động - Xã Hội.',
    'Northouse, P. G. (2021). Leadership: Theory and Practice (9th ed.). SAGE Publications.',
    'Lewin, K., Lippitt, R. và White, R. K. (1939). Patterns of aggressive behavior in experimentally created "social climates". Journal of Social Psychology, 10(2), 271-299. https://doi.org/10.1080/00224545.1939.9713366'
  ]
};
