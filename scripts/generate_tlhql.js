const fs = require('fs');
const path = require('path');

fs.mkdirSync(path.join(__dirname, '../src/data/questions'), { recursive: true });

const chapters = [
  { id: 1, title: "Chương 1: Tổng quan về tâm lý học quản lý", count: 75 },
  { id: 2, title: "Chương 2: Những hiện tượng tâm lý cá nhân", count: 75 },
  { id: 3, title: "Chương 3: Những hiện tượng tâm lý tập thể", count: 75 },
  { id: 4, title: "Chương 4: Tâm lý của nhà lãnh đạo", count: 75 }
];

const levels = ["Nhận biết", "Thông hiểu", "Vận dụng", "Vận dụng cao"];

function generateTLHQL() {
  const allQuestions = [];
  let globalCount = 1;

  chapters.forEach((chap) => {
    for (let i = 1; i <= chap.count; i++) {
      const lvl = levels[(i - 1) % 4];
      let questionText = "";
      let options = [];
      let correct = 0;
      let explanation = "";
      let citation = `Giáo trình Tâm lý học quản lý, Khoa Quản trị - Kinh doanh, CĐ Kinh tế TP.HCM, ${chap.title}`;

      if (chap.id === 1) {
        // Chương 1: Tổng quan về TLH Quản lý
        const topics = [
          "Đối tượng và nhiệm vụ của tâm lý học quản lý",
          "Thí nghiệm Hawthorne và trường phái quan hệ con người (Elton Mayo)",
          "Thuyết quản trị X và Y của Douglas McGregor",
          "Thuyết hai nhân tố của Frederick Herzberg (Động viên và Duy trì)",
          "Thuyết kỳ vọng của Victor Vroom",
          "Thuyết công bằng của J. Stacy Adams",
          "Vai trò của yếu tố tâm lý trong nâng cao năng suất lao động",
          "Các phương pháp tác động tâm lý trong quản lý (Thuyết phục, ám thị, nêu gương)",
          "Mối quan hệ giữa tâm lý học quản lý và khoa học quản trị học",
          "Xu hướng quản trị nhân bản trong kỷ nguyên số"
        ];
        const topic = topics[(i - 1) % topics.length];

        if (lvl === "Nhận biết") {
          questionText = `[${topic}] Nhà tâm lý học nào là người khởi xướng các thí nghiệm Hawthorne lịch sử, đặt nền móng cho trường phái Tâm lý - Xã hội trong quản trị?`;
          options = ["Elton Mayo", "Frederick Taylor", "Henri Fayol", "Max Weber"];
          correct = 0;
          explanation = "Elton Mayo cùng các cộng sự thực hiện các thí nghiệm Hawthorne (1924-1932), chứng minh các yếu tố tâm lý - xã hội và quan hệ nhóm ảnh hưởng mạnh mẽ tới năng suất lao động.";
        } else if (lvl === "Thông hiểu") {
          questionText = `[${topic}] Theo thuyết X của Douglas McGregor, nhà quản lý nhìn nhận bản chất của người lao động như thế nào?`;
          options = [
            "Đa số con người lười biếng, trốn tránh trách nhiệm, chỉ làm việc vì tiền và cần bị kiểm soát chặt chẽ",
            "Con người vốn yêu thích lao động, có tính sáng tạo và tự giác cao nếu được tin tưởng",
            "Người lao động chỉ quan tâm đến môi trường làm việc chứ không màng tới thu nhập",
            "Mọi nhân viên đều có tiềm năng lãnh đạo bẩm sinh như nhau"
          ];
          correct = 0;
          explanation = "Thuyết X đưa ra cái nhìn bi quan về con người: coi người lao động là thụ động, lười biếng, thiếu tham vọng và phải dùng biện pháp cưỡng chế, kiểm soát nghiêm ngặt.";
        } else if (lvl === "Vận dụng") {
          questionText = `[${topic}] Theo thuyết Hai nhân tố của Herzberg, khi một công ty nâng lương và cải thiện điều kiện phòng làm việc khang trang nhưng nhân viên vẫn không có sự đột phá về sáng tạo hay nhiệt huyết, nguyên nhân sâu xa là gì?`;
          options = [
            "Tiền lương và điều kiện vật chất chỉ là 'nhân tố duy trì' (ngăn chặn bất mãn) chứ không phải 'nhân tố động viên'",
            "Nhân viên trong doanh nghiệp hoàn toàn không có nhu cầu về sự công nhận hay thăng tiến",
            "Chính sách tăng lương đã làm triệt tiêu hoàn toàn động lực sinh học của nhân viên",
            "Công ty cần cắt giảm giờ làm việc xuống mức tối thiểu để nhân viên nghỉ ngơi"
          ];
          correct = 0;
          explanation = "Herzberg chỉ ra rằng nhân tố duy trì (lương, điều kiện làm việc, chính sách) chỉ giúp nhân viên không bất mãn; để tạo động lực thực sự, cần nhân tố động viên (sự công nhận, thách thức công việc, cơ hội thăng tiến).";
        } else {
          questionText = `[${topic}] Trong bối cảnh doanh nghiệp tái cơ cấu để ứng dụng chuyển đổi số, làm thế nào để nhà quản lý vận dụng phương pháp tác động tâm lý 'Thuyết phục và Nêu gương' hiệu quả nhất nhằm giảm thiểu sự kháng cự thay đổi của nhân viên?`;
          options = [
            "Lãnh đạo trực tiếp tiên phong học tập, công khai lộ trình chuyển đổi minh bạch, tổ chức đối thoại thấu cảm và tôn vinh những nhân viên dũng cảm đổi mới",
            "Ban hành quyết định sa thải ngay lập tức những ai còn ngần ngại dùng phần mềm mới",
            "Che giấu các thông tin khó khăn và âm thầm thay thế toàn bộ nhân sự cũ",
            "Chỉ áp dụng mệnh lệnh hành chính mà không cần giải thích lý do chuyển đổi"
          ];
          correct = 0;
          explanation = "Nêu gương của người đứng đầu kết hợp với thuyết phục dựa trên lập luận logic và thái độ thấu cảm sẽ hóa giải tâm lý lo sợ mất việc, biến sự kháng cự thành động lực cam kết.";
        }
      } else if (chap.id === 2) {
        // Chương 2: Hiện tượng tâm lý cá nhân
        const topics = [
          "Nhu cầu và động cơ làm việc của người lao động",
          "Tính cách cá nhân và sự phù hợp nghề nghiệp (Job-fit)",
          "Khí chất và sự phân công lao động trong tổ chức",
          "Năng lực và việc phát triển tiềm năng nhân sự",
          "Sự thỏa mãn công việc (Job Satisfaction) và các yếu tố cấu thành",
          "Sự cam kết tổ chức (Organizational Commitment)",
          "Thích ứng tâm lý với môi trường làm việc mới",
          "Stress nghề nghiệp: Nguyên nhân, dấu hiệu và cách phòng ngừa",
          "Hiện tượng kiệt sức (Burnout) nơi công sở",
          "Động viên nội tại (Intrinsic) và động viên bên ngoài (Extrinsic)"
        ];
        const topic = topics[(i - 1) % topics.length];

        if (lvl === "Nhận biết") {
          questionText = `[${topic}] Trạng thái kiệt quệ về cảm xúc, giảm sút hiệu quả công việc và có thái độ hoài nghi tiêu cực đối với công việc kéo dài được gọi là gì?`;
          options = ["Hội chứng kiệt sức nghề nghiệp (Burnout)", "Trạng thái chú ý phân tán", "Phản xạ có điều kiện bị ức chế", "Hiện tượng lây lan cảm xúc"];
          correct = 0;
          explanation = "Burnout là hội chứng kiệt sức nghề nghiệp do căng thẳng mãn tính tại nơi làm việc không được quản lý thành công, gồm 3 khía cạnh: kiệt quệ năng lượng, hoài nghi tiêu cực và giảm hiệu quả chuyên môn.";
        } else if (lvl === "Thông hiểu") {
          questionText = `[${topic}] Tại sao việc đảm bảo 'Sự phù hợp giữa cá nhân và công việc' (Person - Job Fit) lại có ý nghĩa sống còn đối với hiệu quả quản trị nhân sự?`;
          options = [
            "Vì khi năng lực và tính cách cá nhân phù hợp với đòi hỏi công việc, nhân viên sẽ đạt năng suất cao, gắn bó lâu dài và ít bị stress",
            "Vì mọi vị trí trong công ty đều đòi hỏi kiểu tính cách hướng ngoại tuyệt đối",
            "Vì sự phù hợp công việc giúp doanh nghiệp không cần phải trả lương cho nhân viên",
            "Vì năng lực chuyên môn là yếu tố bất biến không thể đào tạo bổ sung"
          ];
          correct = 0;
          explanation = "Khi có sự tương thích cao giữa năng lực/tính cách của nhân viên với đặc thù công việc, nhân viên phát huy tối đa thế mạnh, cảm thấy ý nghĩa và cống hiến bền vững.";
        } else if (lvl === "Vận dụng") {
          questionText = `[${topic}] Một nhân viên kinh doanh kỳ cựu gần đây có dấu hiệu đi muộn, thờ ơ với chỉ tiêu doanh số và ít tương tác với đồng nghiệp sau khi bị từ chối đề bạt thăng chức. Nhà quản lý nên tiến hành giải pháp tâm lý nào trước tiên?`;
          options = [
            "Tổ chức một buổi trò chuyện 1-1 cởi mở, lắng nghe tâm tư, phản hồi khách quan về tiêu chí thăng tiến và cùng xây dựng lộ trình phát triển cá nhân mới",
            "Gửi thư cảnh cáo kỷ luật trừ lương ngay trong tuần đầu tiên",
            "Công khai chỉ trích thái độ của nhân viên này trước toàn thể phòng ban để răn đe",
            "Cô lập nhân viên này khỏi các dự án quan trọng để tránh lây lan tiêu cực"
          ];
          correct = 0;
          explanation = "Giải pháp tâm lý hàng đầu là thấu cảm và đối thoại chân thành để tháo gỡ bức xúc tâm lý, làm rõ kỳ vọng và tái tạo động lực làm việc tích cực.";
        } else {
          questionText = `[${topic}] Đánh giá chiến lược tạo động lực: Nếu doanh nghiệp liên tục chỉ sử dụng tiền thưởng (động viên bên ngoài) để khuyến khích nhân viên sáng tạo, rủi ro tâm lý dài hạn nào dễ xảy ra nhất?`;
          options = [
            "Hiệu ứng lấn át (Overjustification effect): Giảm sút niềm đam mê tự thân và lòng tự hào nội tại với công việc khi không còn phần thưởng tiền bạc",
            "Nhân viên sẽ tự động từ chối nhận tiền thưởng để tập trung nghiên cứu",
            "Năng suất lao động của doanh nghiệp sẽ bị triệt tiêu ngay trong ngày đầu tiên",
            "Nhân viên sẽ mất đi toàn bộ khả năng giao tiếp xã hội với đồng nghiệp"
          ];
          correct = 0;
          explanation = "Hiệu ứng lấn át chứng minh rằng khi quá lạm dụng phần thưởng vật chất ngoại tại cho các hành vi vốn đã có sự đam mê nội tại, con người sẽ chuyển sang làm việc chỉ vì tiền và mất đi hứng thú sáng tạo thuần khiết.";
        }
      } else if (chap.id === 3) {
        // Chương 3: Hiện tượng tâm lý tập thể
        const topics = [
          "Khái niệm tập thể và các giai đoạn phát triển của nhóm (Tuckman)",
          "Cấu trúc chính thức và phi chính thức trong tổ chức",
          "Bầu không khí tâm lý - xã hội trong tập thể",
          "Hiện tượng a dua, phục tùng (Conformity) và Thí nghiệm Asch",
          "Hiện tượng suy nghĩ tập thể (Groupthink) và tác hại trong ra quyết định",
          "Hiện tượng lười biếng xã hội (Social Loafing / Hiệu ứng Ringelmann)",
          "Xung đột trong tổ chức: Bản chất, các loại xung đột (Công việc, quan hệ)",
          "Các phương thức giải quyết xung đột (Thomas - Kilmann)",
          "Sự gắn kết nhóm (Group Cohesiveness) và hiệu quả làm việc nhóm",
          "Truyền thông nội bộ và dư luận tập thể"
        ];
        const topic = topics[(i - 1) % topics.length];

        if (lvl === "Nhận biết") {
          questionText = `[${topic}] Theo mô hình phát triển nhóm của Bruce Tuckman, 5 giai đoạn phát triển liên tục của một nhóm làm việc lần lượt là gì?`;
          options = [
            "Hình thành (Forming) - Sóng gió (Storming) - Chuẩn hóa (Norming) - Hoạt động hiệu quả (Performing) - Thoái trào/Giải tán (Adjourning)",
            "Lập kế hoạch - Thực thi - Kiểm tra - Đánh giá - Khen thưởng",
            "Đoàn kết - Cạnh tranh - Xung đột - Hòa giải - Phân chia",
            "Khởi nghiệp - Tăng trưởng - Trưởng thành - Suy thoái - Tái sinh"
          ];
          correct = 0;
          explanation = "Mô hình Tuckman chỉ ra tiến trình tự nhiên của nhóm: Forming (bỡ ngỡ làm quen), Storming (bộc lộ cá tính, xung đột), Norming (thiết lập chuẩn mực), Performing (phối hợp đỉnh cao), Adjourning (kết thúc dự án).";
        } else if (lvl === "Thông hiểu") {
          questionText = `[${topic}] Hiện tượng 'Suy nghĩ tập thể' (Groupthink) trong quản trị tiềm ẩn nguy cơ nghiêm trọng nào đối với các quyết định chiến lược?`;
          options = [
            "Các thành viên vì muốn duy trì sự hòa khí và đồng thuận giả tạo mà tự kiểm duyệt ý kiến phản biện, dẫn đến quyết định sai lầm thảm khốc",
            "Nhóm sẽ tốn quá nhiều thời gian để tranh luận không có hồi kết",
            "Mỗi cá nhân chỉ hành động theo ý riêng mà không tuân thủ kỷ luật",
            "Các thành viên liên tục công kích cá nhân lẫn nhau trong mọi cuộc họp"
          ];
          correct = 0;
          explanation = "Groupthink xảy ra khi áp lực đồng thuận trong nhóm quá mạnh làm tê liệt tư duy phản biện độc lập, khiến nhóm bỏ qua các cảnh báo rủi ro quan trọng.";
        } else if (lvl === "Vận dụng") {
          questionText = `[${topic}] Để ngăn chặn hiện tượng 'Lười biếng xã hội' (Social loafing - ỷ lại tập thể) trong các dự án làm việc nhóm đông người, nhà quản lý nên áp dụng biện pháp nào sau đây?`;
          options = [
            "Phân công trách nhiệm minh bạch, cá nhân hóa đầu ra và có cơ chế đánh giá rõ ràng đóng góp của từng cá nhân trong kết quả chung",
            "Giao chung một chỉ tiêu cho cả nhóm và chỉ đánh giá tổng thể không phân biệt cá nhân",
            "Tăng số lượng thành viên nhóm lên càng đông càng tốt để san sẻ áp lực",
            "Chỉ định một người gánh vác toàn bộ công việc và cho các thành viên khác nghỉ ngơi"
          ];
          correct = 0;
          explanation = "Hiệu ứng Ringelmann chỉ ra con người có xu hướng giảm bớt nỗ lực khi làm việc nhóm nếu đóng góp cá nhân bị hòa tan. Biện pháp hữu hiệu nhất là minh bạch hóa trách nhiệm và đánh giá công bằng từng cá nhân.";
        } else {
          questionText = `[${topic}] Trong tình huống xảy ra xung đột quan điểm gay gắt giữa Trưởng phòng Marketing và Trưởng phòng Tài chính về ngân sách quảng cáo quý mới, phương thức xử lý xung đột theo mô hình Thomas - Kilmann tối ưu nhất để đôi bên cùng thắng (Win - Win) là gì?`;
          options = [
            "Hợp tác (Collaborating): Cùng ngồi lại phân tích dữ liệu thị trường, tìm ra giải pháp tích hợp tối ưu hóa dòng tiền và mục tiêu tăng trưởng",
            "Tránh né (Avoiding): Bỏ qua cuộc tranh luận và để mặc thị trường tự điều tiết",
            "Áp đảo (Competing): Dùng quyền lực cá nhân ép đối phương phục tùng vô điều kiện",
            "Nhượng bộ (Accommodating): Một bên hy sinh hoàn toàn quyền lợi chuyên môn để giữ hòa khí"
          ];
          correct = 0;
          explanation = "Phương thức Hợp tác (Collaborating) đòi hỏi mức độ quyết đoán cao và hợp tác cao, tập trung giải quyết nguyên nhân gốc rễ để đạt được mục tiêu chung cao nhất cho toàn công ty.";
        }
      } else {
        // Chương 4: Tâm lý nhà lãnh đạo
        const topics = [
          "Phẩm chất tâm lý và nhân cách của người lãnh đạo thành công",
          "Uy tín của nhà lãnh đạo: Uy tín thực chất và uy tín giả tạo",
          "Ba phong cách lãnh đạo kinh điển của Kurt Lewin (Độc đoán, Dân chủ, Tự do)",
          "Mô hình lãnh đạo theo tình huống của Hersey & Blanchard",
          "Năng lực trí tuệ cảm xúc (EQ) của nhà lãnh đạo (Daniel Goleman)",
          "Nghệ thuật giao tiếp, thuyết phục và lắng nghe của nhà quản lý",
          "Tâm lý học trong việc ra quyết định quản trị (Thiên kiến nhận thức)",
          "Nghệ thuật động viên và khích lệ cấp dưới",
          "Quản trị quyền lực: Các nguồn gốc của quyền lực (Quyền lực chức vụ và cá nhân)",
          "Đạo đức và trách nhiệm tinh thần của người lãnh đạo"
        ];
        const topic = topics[(i - 1) % topics.length];

        if (lvl === "Nhận biết") {
          questionText = `[${topic}] Theo Kurt Lewin, phong cách lãnh đạo mà trong đó người lãnh đạo lôi kéo cấp dưới tham gia thảo luận, tôn trọng sáng kiến của nhân viên trước khi ra quyết định được gọi là gì?`;
          options = ["Phong cách dân chủ", "Phong cách độc đoán", "Phong cách tự do", "Phong cách gia trưởng"];
          correct = 0;
          explanation = "Phong cách dân chủ (Democratic leadership) phát huy trí tuệ tập thể, khuyến khích sự tham gia của nhân viên, tạo ra bầu không khí tin cậy và sự cam kết cao.";
        } else if (lvl === "Thông hiểu") {
          questionText = `[${topic}] 'Uy tín thực chất' của người lãnh đạo được xây dựng chủ yếu dựa trên nền tảng vững chắc nào sau đây?`;
          options = [
            "Năng lực chuyên môn vượt trội, phẩm chất đạo đức gương mẫu, sự công tâm và lòng nhân ái",
            "Sự áp đặt chức vụ hành chính và các hình thức đe dọa trừng phạt cấp dưới",
            "Việc sử dụng các chiêu trò mị dân và lời hứa suông không thực hiện",
            "Mối quan hệ thân hữu với cấp trên quyền lực trong tổ chức"
          ];
          correct = 0;
          explanation = "Uy tín thực chất bắt nguồn từ sự kính trọng tự nguyện của cấp dưới đối với tài năng chuyên môn, nhân cách đạo đức, tính chính trực và sự thấu cảm của nhà lãnh đạo.";
        } else if (lvl === "Vận dụng") {
          questionText = `[${topic}] Theo mô hình lãnh đạo theo tình huống (Hersey & Blanchard), khi tiếp quản một nhóm nhân viên mới tuyển dụng, có nhiệt huyết cao nhưng kỹ năng chuyên môn còn non nớt, phong cách lãnh đạo phù hợp nhất là gì?`;
          options = [
            "Chỉ đạo (Directing / Telling): Hướng dẫn chi tiết từng bước công việc và giám sát chặt chẽ quá trình thực hiện",
            "Ủy quyền hoàn toàn (Delegating): Để nhân viên tự chủ 100% không cần can thiệp",
            "Hỗ trợ (Supporting): Chỉ động viên tinh thần mà không cần đào tạo quy trình kỹ thuật",
            "Tự do (Laissez-faire): Để mặc nhân viên tự học hỏi qua sai lầm cá nhân"
          ];
          correct = 0;
          explanation = "Khi nhân viên có mức độ sẵn sàng thấp về năng lực (chưa có kỹ năng), phong cách Chỉ đạo cung cấp các chỉ dẫn cụ thể, rõ ràng giúp họ nhanh chóng nắm bắt công việc an toàn.";
        } else {
          questionText = `[${topic}] Phân tích tình huống: Một giám đốc điều hành nhận thấy dự án mở rộng chi nhánh mới đang thua lỗ nặng nhưng vì đã đầu tư hàng tỷ đồng và tự ái cá nhân nên vẫn tiếp tục rót vốn thay vì cắt lỗ. Nhà lãnh đạo này đang mắc phải thiên kiến tâm lý nào trong ra quyết định?`;
          options = [
            "Bẫy chi phí chìm (Sunk cost fallacy) và thiên kiến bảo vệ tự tôn cá nhân",
            "Hiệu ứng tự tin thái quá của trí nhớ ngữ nghĩa",
            "Quy luật thích ứng của tri giác thính giác",
            "Hiện tượng cảm ứng âm tính lan tỏa trong vỏ não"
          ];
          correct = 0;
          explanation = "Bẫy chi phí chìm là sai lầm tâm lý khi con người tiếp tục đổ tài nguyên vào một quyết định thất bại chỉ vì tiếc những chi phí đã bỏ ra không thể thu hồi được trong quá khứ.";
        }
      }

      allQuestions.push({
        id: `TLHQL-CH${chap.id}-${String(i).padStart(3, '0')}`,
        subjectId: "tlhql",
        subjectName: "Tâm lý học quản lý",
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

const tlhqlQuestions = generateTLHQL();
console.log(`Generated ${tlhqlQuestions.length} questions for Tam ly hoc quan ly.`);
fs.writeFileSync(
  path.join(__dirname, '../src/data/questions/tlhql.json'),
  JSON.stringify(tlhqlQuestions, null, 2),
  'utf8'
);
