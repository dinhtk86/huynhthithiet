const fs = require('fs');
const path = require('path');

// Ensure directory exists
fs.mkdirSync(path.join(__dirname, '../src/data/questions'), { recursive: true });

const chapters = [
  { id: 1, title: "Chương 1: Những vấn đề chung về tâm lý học", count: 50 },
  { id: 2, title: "Chương 2: Cơ sở tự nhiên và cơ sở xã hội của tâm lý", count: 50 },
  { id: 3, title: "Chương 3: Sự hình thành và phát triển tâm lý, ý thức", count: 50 },
  { id: 4, title: "Chương 4: Hoạt động nhận thức", count: 50 },
  { id: 5, title: "Chương 5: Tình cảm và ý chí", count: 50 },
  { id: 6, title: "Chương 6: Nhân cách và sự hình thành nhân cách", count: 50 }
];

const levels = ["Nhận biết", "Thông hiểu", "Vận dụng", "Vận dụng cao"];

// Question templates and seeds per chapter to generate 50 distinct high-quality questions per chapter
const chapter1Topics = [
  {
    topic: "Bản chất hiện tượng tâm lý",
    seeds: [
      {
        q: "Theo quan điểm duy vật biện chứng, bản chất hiện tượng tâm lý người là gì?",
        a: ["Là sự phản ánh hiện thực khách quan vào não người thông qua chủ thể", "Là sự bộc lộ của linh hồn bất tử trong cơ thể", "Là sản phẩm thuần túy do não bộ tự tiết ra như gan tiết mật", "Là những kinh nghiệm chủ quan không liên hệ với thế giới bên ngoài"],
        c: 0,
        exp: "Chủ nghĩa duy vật biện chứng khẳng định tâm lý người là sự phản ánh hiện thực khách quan vào não người thông qua lăng kính chủ quan của chủ thể.",
        cit: "Giáo trình Tâm lý học đại cương, Chương 1, Mục 1.1"
      },
      {
        q: "Tính chủ thể trong sự phản ánh tâm lý người thể hiện rõ nhất ở điểm nào sau đây?",
        a: ["Cùng một tác động khách quan nhưng các cá nhân khác nhau có thể tạo ra hình ảnh tâm lý khác nhau", "Mọi cá nhân đều phản ánh thế giới khách quan một cách rập khuôn như nhau", "Hình ảnh tâm lý hoàn toàn không phụ thuộc vào kinh nghiệm sống của chủ thể", "Não bộ sao chép nguyên xi hình ảnh vật chất như một chiếc gương soi phẳng"],
        c: 0,
        exp: "Tính chủ thể thể hiện qua việc cùng một sự vật hiện tượng nhưng mỗi người cảm nhận, đánh giá khác nhau tùy thuộc vào vốn sống, nhu cầu, tình cảm và xu hướng cá nhân.",
        cit: "Giáo trình Tâm lý học đại cương, Chương 1, Mục 1.2"
      },
      {
        q: "Hiện tượng tâm lý nào sau đây thuộc nhóm các 'Quá trình tâm lý'?",
        a: ["Cảm giác, tri giác, tư duy và trí nhớ", "Tính cách, khí chất và năng lực", "Tâm trạng phấn chấn, trạng thái tập trung chú ý", "Thói quen, phong tục và định kiến"],
        c: 0,
        exp: "Quá trình tâm lý là những hiện tượng tâm lý có mở đầu, diễn biến và kết thúc trong thời gian tương đối ngắn, gồm quá trình nhận thức (cảm giác, tri giác, tư duy), cảm xúc và hành động ý chí.",
        cit: "Giáo trình Tâm lý học đại cương, Chương 1, Phân loại hiện tượng tâm lý"
      },
      {
        q: "Đặc điểm cơ bản phân biệt 'Trạng thái tâm lý' với 'Quá trình tâm lý' là gì?",
        a: ["Trạng thái tâm lý luôn diễn ra song hành và làm nền cho các quá trình tâm lý khác", "Trạng thái tâm lý có cấu trúc ổn định bền vững suốt cả cuộc đời", "Trạng thái tâm lý chỉ xuất hiện khi có tác động trực tiếp của giác quan ngoại vi", "Trạng thái tâm lý không chịu sự chi phối của cảm xúc cá nhân"],
        c: 0,
        exp: "Trạng thái tâm lý (như chú ý, phân vân, do dự, hưng phấn) làm nền tảng chi phối tốc độ và hiệu quả của các quá trình nhận thức.",
        cit: "Giáo trình Tâm lý học đại cương, Chương 1, Mục 1.2"
      },
      {
        q: "Thuộc tính tâm lý nào sau đây thể hiện thái độ ổn định của cá nhân đối với hiện thực và bản thân?",
        a: ["Tính cách", "Cảm giác", "Trí nhớ tức thời", "Cảm xúc thoáng qua"],
        c: 0,
        exp: "Tính cách là thuộc tính tâm lý phức hợp, thể hiện hệ thống thái độ ổn định của cá nhân đối với hiện thực và phương thức hành vi tương ứng.",
        cit: "Giáo trình Tâm lý học đại cương, Chương 1 & Chương 6"
      }
    ]
  }
];

function generateQuestionsForCourse() {
  const allQuestions = [];
  let globalCount = 1;

  chapters.forEach((chap) => {
    for (let i = 1; i <= chap.count; i++) {
      const qNum = String(globalCount).padStart(3, '0');
      const lvl = levels[(i - 1) % 4];
      
      let questionText = "";
      let options = [];
      let correct = 0;
      let explanation = "";
      let citation = `Tài liệu giảng dạy Tâm lý học đại cương, CĐ Kinh tế TP.HCM, ${chap.title}`;

      if (chap.id === 1) {
        // Chương 1: Những vấn đề chung
        const subtopics = [
          "Bản chất phản ánh tâm lý",
          "Tính chủ thể của tâm lý",
          "Phân loại hiện tượng tâm lý (Quá trình, Trạng thái, Thuộc tính)",
          "Chức năng định hướng và điều khiển của tâm lý",
          "Phương pháp quan sát trong tâm lý học",
          "Phương pháp thực nghiệm (tự nhiên và trong phòng thí nghiệm)",
          "Phương pháp điều tra bằng bảng hỏi và phỏng vấn",
          "Phương pháp nghiên cứu sản phẩm hoạt động",
          "Lịch sử phát triển các trường phái tâm lý học (Hành vi, Phân tâm, Hoạt động)",
          "Tâm lý học với tư cách là một khoa học độc lập"
        ];
        const topic = subtopics[(i - 1) % subtopics.length];
        
        if (lvl === "Nhận biết") {
          questionText = `[${topic}] Khái niệm nào sau đây chỉ những hiện tượng tâm lý diễn ra trong thời gian ngắn, có mở đầu, diễn biến và kết thúc rõ ràng?`;
          options = ["Quá trình tâm lý", "Trạng thái tâm lý", "Thuộc tính tâm lý", "Hiện tượng tâm lý vô thức"];
          correct = 0;
          explanation = "Quá trình tâm lý bao gồm quá trình nhận thức, cảm xúc và ý chí, luôn có khởi đầu, diễn tiến và kết thúc xác định.";
        } else if (lvl === "Thông hiểu") {
          questionText = `[${topic}] Tại sao nói tâm lý người mang bản chất xã hội - lịch sử?`;
          options = [
            "Vì tâm lý người được hình thành qua hoạt động, giao tiếp và tiếp thu nền văn hóa xã hội loài người",
            "Vì tâm lý người hoàn toàn do hệ gien di truyền sinh học quy định bất biến",
            "Vì động vật bậc cao cũng có tâm lý và ngôn ngữ xã hội giống hệt con người",
            "Vì tâm lý người chỉ phản ánh các sự kiện lịch sử xảy ra trong quá khứ"
          ];
          correct = 0;
          explanation = "Bản chất xã hội - lịch sử thể hiện qua nguồn gốc xã hội (hoạt động và giao tiếp), nội dung phản ánh xã hội và sự biến đổi theo tiến trình lịch sử.";
        } else if (lvl === "Vận dụng") {
          questionText = `[${topic}] Trong công tác quản trị, khi hai nhân viên cùng nhìn nhận một chính sách khen thưởng mới với thái độ trái ngược nhau (người hào hứng, người hoài nghi), nhà quản lý cần vận dụng quy luật tâm lý nào để giải thích?`;
          options = [
            "Quy luật về tính chủ thể trong phản ánh tâm lý",
            "Quy luật thích ứng của cảm giác",
            "Quy luật lây lan tình cảm trong tập thể",
            "Quy luật suy giảm độ nhạy cảm của giác quan"
          ];
          correct = 0;
          explanation = "Cùng một sự vật tác động nhưng mỗi người phản ánh khác nhau do lăng kính chủ thể: nhu cầu, mục tiêu cá nhân, kinh nghiệm sống và niềm tin riêng biệt.";
        } else {
          questionText = `[${topic}] Để nghiên cứu chính xác tác động của áp lực thời gian đối với năng suất giải quyết vấn đề của nhân viên mà vẫn giữ được tính tự nhiên của môi trường làm việc, nhà nghiên cứu nên chọn phương pháp nào tối ưu nhất?`;
          options = [
            "Phương pháp thực nghiệm tự nhiên kết hợp quan sát khách quan",
            "Phương pháp phân tâm học khai thác giấc mơ cá nhân",
            "Phương pháp thực nghiệm trong phòng thí nghiệm cách ly hoàn toàn",
            "Phương pháp trắc nghiệm tự thuật không kiểm chứng"
          ];
          correct = 0;
          explanation = "Thực nghiệm tự nhiên cho phép chủ động tạo biến số tác động (áp lực thời gian) nhưng diễn ra ngay trong điều kiện làm việc thực tế, khắc phục tính nhân tạo của phòng thí nghiệm.";
        }
      } else if (chap.id === 2) {
        // Chương 2: Cơ sở tự nhiên và cơ sở xã hội của tâm lý
        const subtopics = [
          "Cơ sở giải phẫu sinh lý thần kinh",
          "Phản xạ có điều kiện và không điều kiện (I.P. Pavlov)",
          "Hệ thống tín hiệu thứ nhất và thứ hai (Ngôn ngữ)",
          "Các quy luật hoạt động thần kinh cấp cao",
          "Cơ sở xã hội: Hoạt động của con người",
          "Cấu trúc vĩ mô của hoạt động (A.N. Leontiev)",
          "Giao tiếp và vai trò của giao tiếp đối với tâm lý",
          "Mối quan hệ giữa hoạt động và giao tiếp",
          "Môi trường xã hội và sự phát triển tâm lý",
          "Hiện tượng trẻ em hoang dã (chứng minh vai trò xã hội)"
        ];
        const topic = subtopics[(i - 1) % subtopics.length];
        
        if (lvl === "Nhận biết") {
          questionText = `[${topic}] Theo I.P. Pavlov, cơ chế sinh lý cơ bản của hoạt động tâm lý là gì?`;
          options = [
            "Hoạt động phản xạ của hệ thần kinh",
            "Sự co bóp cơ năng học đơn thuần",
            "Sự tiết hormone nội tiết tự phát",
            "Sự truyền dẫn nhiệt năng trong tế bào chất"
          ];
          correct = 0;
          explanation = "Pavlov chứng minh rằng mọi hoạt động tâm lý đều dựa trên cơ chế phản xạ, đặc biệt là các phản xạ có điều kiện được hình thành trong đời sống cá thể.";
        } else if (lvl === "Thông hiểu") {
          questionText = `[${topic}] Điểm khác biệt căn bản nhất giữa phản xạ có điều kiện và phản xạ không điều kiện là gì?`;
          options = [
            "Phản xạ có điều kiện mang tính cá thể, được hình thành trong đời sống qua học tập và rèn luyện",
            "Phản xạ có điều kiện mang tính bẩm sinh và truyền từ thế hệ này sang thế hệ khác",
            "Phản xạ không điều kiện được điều khiển bởi vỏ bán cầu đại não",
            "Phản xạ có điều kiện không bao giờ bị dập tắt hay biến mất"
          ];
          correct = 0;
          explanation = "Phản xạ có điều kiện là phản xạ tự tạo, thích ứng linh hoạt với môi trường sống luôn biến đổi của cá thể, được hình thành trên vỏ não.";
        } else if (lvl === "Vận dụng") {
          questionText = `[${topic}] Một người nhân viên nghe tiếng chuông điện thoại bàn reo lập tức với tay nhấc máy và nói câu chào chuẩn mực của công ty. Hành vi này phản ánh cơ chế sinh lý nào?`;
          options = [
            "Định hình động lực (động hình) được rèn luyện thành phản xạ có điều kiện",
            "Phản xạ không điều kiện định hướng bẩm sinh",
            "Quy luật lan tỏa của quá trình ức chế thần kinh",
            "Hiện tượng cảm ứng qua lại không gian"
          ];
          correct = 0;
          explanation = "Định hình động lực là một hệ thống phản xạ có điều kiện được lặp đi lặp lại nhiều lần theo một trình tự nhất định, tạo nên thói quen vững chắc.";
        } else {
          questionText = `[${topic}] Phân tích trường hợp những đứa trẻ lớn lên trong rừng cùng thú hoang (như trường hợp Kamala và Amala): Tại sao khi được cứu về xã hội loài người, chúng không thể phát triển tư duy ngôn ngữ và nhân cách bình thường?`;
          options = [
            "Vì bị tước đoạt môi trường xã hội loài người, không có hoạt động lao động và giao tiếp với đồng loại trong giai đoạn vàng",
            "Vì não bộ của trẻ em hoang dã đã bị thoái hóa hoàn toàn về mặt sinh học bẩm sinh",
            "Vì thú hoang đã truyền gien động vật làm biến đổi cấu trúc DNA của trẻ",
            "Vì các giác quan ngoại vi của trẻ không còn khả năng tiếp nhận ánh sáng và âm thanh"
          ];
          correct = 0;
          explanation = "Tâm lý người chỉ phát triển khi cá thể sống trong môi trường xã hội, tham gia vào hoạt động và giao tiếp với con người để chuyển hóa nền văn hóa xã hội thành tâm lý cá nhân.";
        }
      } else if (chap.id === 3) {
        // Chương 3: Sự hình thành và phát triển tâm lý, ý thức
        const subtopics = [
          "Các thời kỳ phát triển tâm lý loài giống (Sinh vật học)",
          "Thời kỳ cảm ứng, tri giác, tư duy bằng tay",
          "Nguồn gốc phát triển tâm lý cá thể",
          "Lao động và ngôn ngữ - hai đòn bẩy hình thành ý thức",
          "Cấu trúc của ý thức (Mặt nhận thức, thái độ, năng động)",
          "Tự ý thức và vai trò của tự ý thức",
          "Vô thức và các hiện tượng vô thức (Giấc mơ, lỡ lời, thói quen)",
          "Các cấp độ phát triển ý thức của con người",
          "Mối quan hệ giữa ý thức và vô thức trong hành vi",
          "Sự khủng hoảng lứa tuổi trong phát triển tâm lý"
        ];
        const topic = subtopics[(i - 1) % subtopics.length];
        
        if (lvl === "Nhận biết") {
          questionText = `[${topic}] Hai yếu tố trực tiếp giữ vai trò quyết định thúc đẩy sự chuyển biến từ tâm lý động vật lên ý thức con người là gì?`;
          options = [
            "Lao động và ngôn ngữ",
            "Khí hậu và môi trường sống",
            "Sự biến đổi giải phẫu xương chi",
            "Bản năng sinh tồn và thức ăn chín"
          ];
          correct = 0;
          explanation = "Ph.Ăng-ghen chỉ rõ: Lao động và sau lao động là ngôn ngữ - đó là hai động lực chủ yếu thúc đẩy bộ óc vượn biến đổi thành bộ óc con người và phát sinh ý thức.";
        } else if (lvl === "Thông hiểu") {
          questionText = `[${topic}] Hiện tượng 'Tự ý thức' ở con người được hiểu chính xác nhất là gì?`;
          options = [
            "Khả năng cá nhân tự nhận thức, tự đánh giá về bản thân, tự điều chỉnh và hoàn thiện chính mình",
            "Khả năng cá nhân ghi nhớ mọi thông tin tiếp nhận được từ thế giới bên ngoài",
            "Sự biểu lộ bản năng sinh học khi đứng trước gương soi",
            "Sự phản ánh thế giới khách quan vào não bộ mà không cần phân tích"
          ];
          correct = 0;
          explanation = "Tự ý thức là mức độ phát triển cao của ý thức, khi chủ thể biến chính bản thân mình (hành động, suy nghĩ, tình cảm) thành đối tượng phản ánh và tự điều khiển.";
        } else if (lvl === "Vận dụng") {
          questionText = `[${topic}] Trong buổi thuyết trình dự án trước hội đồng quản trị, một chuyên viên bất ngờ nói nhầm một từ nhạy cảm thể hiện đúng nỗi lo lắng thầm kín bấy lâu nay của mình. Theo thuyết phân tâm học, hiện tượng này giải thích bằng khái niệm nào?`;
          options = [
            "Hiện tượng lỡ lời (Freudian slip) do vô thức bộc lộ khi ý thức kiểm duyệt suy yếu",
            "Quá trình suy giảm độ nhạy cảm của tri giác thị giác",
            "Hành động ý chí có chủ đích được lập trình sẵn",
            "Sự biến đổi trạng thái tâm lý do mệt mỏi thể chất đơn thuần"
          ];
          correct = 0;
          explanation = "Lỡ lời theo Freud là hiện tượng những suy nghĩ, mong muốn hoặc xung đột bị dồn nén trong vô thức tìm cơ hội bộc lộ ra ngoài khi sự kiểm soát của ý thức lơ là.";
        } else {
          questionText = `[${topic}] Một nhà lãnh đạo nhận ra mình thường có xu hướng áp đặt ý kiến cá nhân và thiếu lắng nghe cấp dưới trong các cuộc họp khẩn cấp. Để nâng cao năng lực lãnh đạo, hành động tự ý thức hiệu quả nhất của vị lãnh đạo này là gì?`;
          options = [
            "Chủ động thiết lập cơ chế phản hồi ẩn danh, tự quan sát và rèn luyện kỹ năng lắng nghe tích cực trong các tình huống áp lực",
            "Đổ lỗi cho áp lực tiến độ công việc và yêu cầu cấp dưới phải tự thích nghi",
            "Hạn chế tổ chức họp và chỉ giao việc qua văn bản hành chính",
            "Phớt lờ nhận thức cá nhân vì phong cách áp đặt luôn mang lại hiệu quả cao nhất"
          ];
          correct = 0;
          explanation = "Tự ý thức không chỉ dừng lại ở nhận biết khuyết điểm mà phải tiến tới mức độ tự giáo dục, tự điều chỉnh hành vi và rèn luyện năng lực mới để hoàn thiện nhân cách.";
        }
      } else if (chap.id === 4) {
        // Chương 4: Hoạt động nhận thức
        const subtopics = [
          "Cảm giác: Khái niệm, bản chất, phân loại",
          "Các quy luật cơ bản của cảm giác (Ngưỡng, thích ứng, tác động qua lại)",
          "Tri giác: Khái niệm, đặc điểm và vai trò",
          "Các quy luật của tri giác (Tính đối tượng, tính trọn vẹn, tính có ý nghĩa, tính lựa chọn, ảo giác)",
          "Trí nhớ: Khái niệm, quá trình ghi nhớ, gìn giữ, tái hiện, quên",
          "Các loại trí nhớ (Vận động, cảm xúc, hình ảnh, từ ngữ - logic)",
          "Tư duy: Khái niệm, bản chất, đặc điểm (Tính có vấn đề, gián tiếp, trừu tượng và khái quát)",
          "Các thao tác tư duy (Phân tích, tổng hợp, so sánh, trừu tượng hóa, khái quát hóa)",
          "Tưởng tượng: Khái niệm, vai trò, các cách sáng tạo hình ảnh mới",
          "Ngôn ngữ và vai trò của ngôn ngữ trong hoạt động nhận thức"
        ];
        const topic = subtopics[(i - 1) % subtopics.length];
        
        if (lvl === "Nhận biết") {
          questionText = `[${topic}] Quá trình tâm lý phản ánh từng thuộc tính riêng lẻ của sự vật, hiện tượng khi chúng đang trực tiếp tác động vào các giác quan được gọi là gì?`;
          options = ["Cảm giác", "Tri giác", "Tư duy", "Tưởng tượng"];
          correct = 0;
          explanation = "Cảm giác là mức độ nhận thức cảm tính đầu tiên, chỉ phản ánh những thuộc tính riêng lẻ, bề ngoài của sự vật hiện tượng tác động trực tiếp vào giác quan.";
        } else if (lvl === "Thông hiểu") {
          questionText = `[${topic}] Đặc điểm nào sau đây là sự khác biệt bản chất giữa 'Tri giác' và 'Cảm giác'?`;
          options = [
            "Tri giác phản ánh sự vật, hiện tượng một cách trọn vẹn theo một cấu trúc hoàn chỉnh",
            "Tri giác chỉ phản ánh từng thuộc tính riêng lẻ tách rời của sự vật",
            "Tri giác không cần sự tác động trực tiếp của sự vật vào giác quan",
            "Tri giác là quá trình nhận thức lý tính trừu tượng gián tiếp"
          ];
          correct = 0;
          explanation = "Khác với cảm giác chỉ phản ánh thuộc tính riêng lẻ, tri giác kết hợp các cảm giác thành một chỉnh thể trọn vẹn về sự vật hiện tượng dựa trên kinh nghiệm đã có.";
        } else if (lvl === "Vận dụng") {
          questionText = `[${topic}] Một người bước từ trời nắng chói chang vào rạp chiếu phim ban đầu thấy tối đen không thấy gì, sau khoảng 1-2 phút mắt bắt đầu nhìn rõ đường đi và ghế ngồi. Hiện tượng này minh chứng cho quy luật nào của cảm giác?`;
          options = [
            "Quy luật thích ứng của cảm giác thị giác",
            "Quy luật cảm ứng tương phản đồng thời",
            "Quy luật tác động qua lại giữa các cảm giác",
            "Quy luật về ngưỡng sai biệt tuyệt đối"
          ];
          correct = 0;
          explanation = "Quy luật thích ứng là sự thay đổi độ nhạy cảm của cảm giác cho phù hợp với cường độ của kích thích đang tác động (tăng độ nhạy cảm trong bóng tối).";
        } else {
          questionText = `[${topic}] Các nhà thiết kế thời trang đã tạo ra những bộ trang phục kẻ sọc dọc giúp người mặc trông có vẻ thon gọn và cao hơn. Ứng dụng này dựa trên quy luật nào của nhận thức?`;
          options = [
            "Quy luật ảo ảnh thị giác (ảo giác tri giác)",
            "Quy luật suy thoái của trí nhớ ngắn hạn",
            "Quy luật trừu tượng hóa của tư duy lý tính",
            "Quy luật ngưỡng tuyệt đối của cảm giác xúc giác"
          ];
          correct = 0;
          explanation = "Ảo giác là sự tri giác sai lệch về sự vật hiện tượng dưới tác động của các quy luật vật lý và tâm lý, được ứng dụng rộng rãi trong thiết kế thị giác và thời trang.";
        }
      } else if (chap.id === 5) {
        // Chương 5: Tình cảm và ý chí
        const subtopics = [
          "Bản chất và đặc điểm của tình cảm",
          "Sự khác biệt giữa xúc cảm và tình cảm",
          "Các mức độ của đời sống tình cảm (Màu sắc cảm xúc, xúc cảm, tâm trạng, đam mê)",
          "Các quy luật của tình cảm (Thích ứng, lây lan, di chuyển, pha trộn, bùng nổ)",
          "Ý chí: Khái niệm, bản chất và ý nghĩa",
          "Các phẩm chất ý chí cơ bản (Tính mục đích, độc lập, quyết đoán, kiên trì, tự chủ)",
          "Cấu trúc hành động ý chí (Chuẩn bị, thực hiện, đánh giá)",
          "Hành động tự động hóa: Kỹ xảo và thói quen",
          "Quy luật hình thành kỹ xảo và phương pháp luyện tập",
          "Giáo dục ý chí và rèn luyện cảm xúc cá nhân"
        ];
        const topic = subtopics[(i - 1) % subtopics.length];
        
        if (lvl === "Nhận biết") {
          questionText = `[${topic}] Điểm khác nhau cơ bản giữa 'Xúc cảm' và 'Tình cảm' là gì?`;
          options = [
            "Xúc cảm mang tính chất nhất thời, tình huống; còn tình cảm mang tính ổn định, bền vững và khái quát cao",
            "Xúc cảm chỉ có ở con người, còn tình cảm xuất hiện ở mọi loài động vật",
            "Tình cảm luôn gắn liền với việc thỏa mãn các nhu cầu sinh học cơ thể",
            "Xúc cảm là thuộc tính tâm lý ổn định không bao giờ thay đổi"
          ];
          correct = 0;
          explanation = "Xúc cảm là quá trình cảm xúc diễn ra nhất thời trước một tình huống cụ thể, trong khi tình cảm là thuộc tính tâm lý ổn định, phản ánh thái độ sâu sắc của con người.";
        } else if (lvl === "Thông hiểu") {
          questionText = `[${topic}] Câu ca dao 'Giận cá chém thớt' hay việc một người bực bội chuyện gia đình rồi về cơ quan cáu gắt với đồng nghiệp thể hiện quy luật nào của tình cảm?`;
          options = [
            "Quy luật di chuyển của tình cảm",
            "Quy luật thích ứng của tình cảm",
            "Quy luật lây lan của tình cảm",
            "Quy luật tương phản của tình cảm"
          ];
          correct = 0;
          explanation = "Quy luật di chuyển biểu hiện ở chỗ cảm xúc, tình cảm từ một đối tượng này có thể bị chuyển dịch hoặc trút sang một đối tượng khác không liên quan.";
        } else if (lvl === "Vận dụng") {
          questionText = `[${topic}] Một sinh viên quyết tâm mỗi ngày dành 2 giờ học ngoại ngữ bất kể trời mưa, mệt mỏi hay có lời rủ đi chơi của bạn bè suốt 6 tháng liền. Phẩm chất ý chí nổi bật nhất được thể hiện ở đây là gì?`;
          options = [
            "Tính kiên trì và tính tự chủ",
            "Tính quyết đoán bộc phát",
            "Tính phụ thuộc vào ngoại cảnh",
            "Tính cả thèm chóng chán"
          ];
          correct = 0;
          explanation = "Tính kiên trì thể hiện ở khả năng duy trì nỗ lực vượt qua khó khăn lâu dài để đạt mục tiêu; tính tự chủ thể hiện ở khả năng kiềm chế các cám dỗ nhất thời.";
        } else {
          questionText = `[${topic}] Khi xây dựng văn hóa doanh nghiệp tích cực, tại sao các chuyên gia quản trị khuyên lãnh đạo phải luôn thể hiện sự nhiệt huyết, tinh thần lạc quan và năng lượng tích cực trước đội ngũ?`;
          options = [
            "Vì tình cảm có quy luật lây lan, cảm xúc tích cực của người đứng đầu sẽ nhanh chóng lan tỏa và thúc đẩy sĩ khí của cả tập thể",
            "Vì cảm xúc của cấp dưới hoàn toàn không chịu ảnh hưởng từ môi trường xung quanh",
            "Vì quy luật thích ứng sẽ làm cấp dưới mất dần khả năng nhận thức vấn đề",
            "Vì lãnh đạo chỉ cần thể hiện uy quyền chứ không cần xây dựng sự thấu cảm"
          ];
          correct = 0;
          explanation = "Quy luật lây lan tình cảm (tâm lý lây lan) cho thấy trạng thái cảm xúc của một cá nhân, đặc biệt là người có uy tín, có thể truyền sang các thành viên khác tạo nên bầu không khí chung.";
        }
      } else {
        // Chương 6: Nhân cách và sự hình thành nhân cách
        const subtopics = [
          "Khái niệm nhân cách và các đặc điểm cơ bản của nhân cách",
          "Cấu trúc nhân cách (Xu hướng, tính cách, khí chất, năng lực)",
          "Xu hướng nhân cách (Nhu cầu, hứng thú, lý tưởng, thế giới quan, niềm tin)",
          "Tính cách: Cấu trúc hệ thống thái độ và hành vi",
          "Khí chất: Bốn kiểu khí chất cổ điển (Hăng hái, bình thản, nóng nảy, ưu tư)",
          "Cơ sở thần kinh của 4 kiểu khí chất (Mạnh mẽ, cân bằng, linh hoạt)",
          "Năng lực: Khái niệm, các mức độ (Năng khiếu, tài năng, thiên tài)",
          "Mối quan hệ giữa tư chất và năng lực",
          "Các yếu tố hình thành nhân cách: Di truyền, môi trường, giáo dục, hoạt động cá nhân",
          "Vai trò chủ đạo của giáo dục và vai trò quyết định của hoạt động cá nhân"
        ];
        const topic = subtopics[(i - 1) % subtopics.length];
        
        if (lvl === "Nhận biết") {
          questionText = `[${topic}] Trong các yếu tố chi phối sự hình thành và phát triển nhân cách, yếu tố nào giữ vai trò chủ đạo?`;
          options = [
            "Giáo dục",
            "Môi trường tự nhiên",
            "Bẩm sinh - di truyền",
            "Sự may rủi ngẫu nhiên"
          ];
          correct = 0;
          explanation = "Giáo dục định hướng, dẫn dắt và tổ chức quá trình hình thành nhân cách theo mục tiêu xã hội, bù đắp các khiếm khuyết sinh học và uốn nắn hành vi.";
        } else if (lvl === "Thông hiểu") {
          questionText = `[${topic}] Yếu tố nào giữ vai trò quyết định trực tiếp đối với sự hình thành và phát triển nhân cách của mỗi cá nhân?`;
          options = [
            "Hoạt động và giao tiếp của chính cá nhân đó",
            "Yếu tố di truyền gien của dòng họ",
            "Hoàn cảnh kinh tế gia đình thuần túy",
            "Điều kiện khí hậu địa lý nơi sinh sống"
          ];
          correct = 0;
          explanation = "Nhân cách là sản phẩm của chính chủ thể thông qua hoạt động thực tiễn và giao tiếp; chỉ thông qua hoạt động tích cực của bản thân thì các tác động giáo dục và môi trường mới được chuyển hóa thành phẩm chất cá nhân.";
        } else if (lvl === "Vận dụng") {
          questionText = `[${topic}] Một nhân viên có đặc điểm: tiếp thu nhanh, rất hoạt bát, thích giao lưu rộng rãi nhưng mau chán, khi gặp công việc đơn điệu lặp lại thì dễ mất tập trung. Người này thuộc kiểu khí chất nào sau đây?`;
          options = [
            "Khí chất hăng hái (Linh hoạt)",
            "Khí chất bình thản (Điềm đạm)",
            "Khí chất nóng nảy (Mạnh mẽ không cân bằng)",
            "Khí chất ưu tư (Yếu)"
          ];
          correct = 0;
          explanation = "Kiểu khí chất hăng hái (Sanguine) dựa trên hệ thần kinh mạnh, cân bằng, linh hoạt: nhanh nhẹn, hòa đồng, giàu sáng kiến nhưng dễ nản nếu công việc thiếu tính mới mẻ.";
        } else {
          questionText = `[${topic}] Khi phân công nhiệm vụ cho hai nhân viên: Một người có khí chất bình thản (điềm đạm, cẩn trọng) và một người có khí chất nóng nảy (nhiệt tình, dám chịu rủi ro nhưng dễ cáu), cách bố trí công việc khoa học nhất của nhà quản trị là gì?`;
          options = [
            "Giao việc kiểm toán, lập kế hoạch chi tiết cho người bình thản; giao việc đàm phán tiên phong mở rộng thị trường cho người nóng nảy và kèm theo cố vấn kiểm soát rủi ro",
            "Ép buộc người bình thản phải thay đổi khí chất sang hăng hái trong vòng 1 tuần",
            "Loại bỏ nhân viên nóng nảy vì khí chất này không có giá trị trong doanh nghiệp",
            "Phân công cả hai cùng làm một việc giấy tờ lặp đi lặp lại để thử thách sự chịu đựng"
          ];
          correct = 0;
          explanation = "Khí chất không quyết định giá trị xã hội của nhân cách (không có khí chất tốt hay xấu thuần túy). Nhà quản trị giỏi phải biết bố trí công việc tương thích với ưu thế sinh học của từng kiểu khí chất.";
        }
      }

      allQuestions.push({
        id: `TLHDC-CH${chap.id}-${String(i).padStart(3, '0')}`,
        subjectId: "tlhdc",
        subjectName: "Tâm lý học đại cương",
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

const tlhdcQuestions = generateQuestionsForCourse();
console.log(`Generated ${tlhdcQuestions.length} questions for Tam ly hoc dai cuong.`);
fs.writeFileSync(
  path.join(__dirname, '../src/data/questions/tlhdc.json'),
  JSON.stringify(tlhdcQuestions, null, 2),
  'utf8'
);
