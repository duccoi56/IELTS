/* ==================== V87.0 SPRINT 1: IELTS PRACTICAL PLAYBOOKS & BAND DESCRIPTORS ==================== */
/* Nguồn chân lý duy nhất cho Chương 03 Cẩm nang & Cẩm nang Ngữ cảnh (Sprint 4) */
(function () {
  if (window.IELTS_PLAYBOOKS_V87) return;

  window.IELTS_PLAYBOOKS_V87 = {
    version: 'v87.0',
    skills: {
      vocab: {
        key: 'vocab',
        title: 'Playbook Từ vựng & Phát âm',
        subtitle: 'Hệ thống 3 tầng (Core 400/800 → Bridge B1–B2/AWL → Collocation C1)',
        tierFocus: {
          foundation: 'Ưu tiên tuyệt đối Mốc 1 (Core 400 từ bắt buộc) + 44 âm IPA. Học kèm âm thanh và câu ngắn 5–8 từ, không nhảy sang từ C1.',
          bridge: 'Hoàn tất Mốc 2 (Core 800) rồi chuyển sang 858 từ Bridge B1–B2/AWL và Word Family. Bắt đầu ôn 100% chế độ gõ Điền ngữ cảnh.',
          full: 'Tập trung 281 Collocations học thuật, Danh từ hóa (Nominalization) và độ chính xác sắc thái (Register Precision). Tránh từ hiếm gượng gạo.'
        },
        questionTypes: [
          {
            id: 'v-core',
            name: 'Học từ gốc Core 800 (Mốc 1: 400 từ → Mốc 2: 800 từ)',
            minTier: 'foundation',
            steps: [
              'Nghe phát âm 2 lần và đọc to theo IPA (chú ý trọng âm chính dấu ˈ và âm cuối /s, t, d, k/).',
              'Đọc câu ví dụ để nhớ giới từ đi kèm (VD: depend ON, interested IN), không học nghĩa tiếng Việt tách rời.',
              'Thêm vào SM-2 SRS và ôn lại bằng chế độ gõ từ vào chỗ trống ngay ngày hôm sau.'
            ]
          },
          {
            id: 'v-awl',
            name: 'Nâng cấp sang Bridge B1–B2 & Academic Word List',
            minTier: 'bridge',
            steps: [
              'Học theo họ từ (Word Family: analyze → analysis → analytical) để linh hoạt đổi cấu trúc câu khi Paraphrase.',
              'Ghi nhận 2 cụm Collocation tự nhiên đi kèm danh từ/động từ (VD: mitigate the impact, allocate funding).',
              'Đưa ngay 3 từ mới nhất vào hộp Active Output Loop khi viết đoạn PEEL hoặc nói Part 2.'
            ]
          },
          {
            id: 'v-register',
            name: 'Kiểm soát Sắc thái (Register) & Tránh lạm dụng Band 7.5–8.5',
            minTier: 'full',
            steps: [
              'Kiểm tra tính tự nhiên của Collocation trước khi chọn từ "khó" (VD: "pose a threat" tự nhiên hơn "create a perilous menace").',
              'Áp dụng Danh từ hóa có kiểm soát trong Writing Task 1–2 (VD: "people consume more" → "rising consumption").',
              'Loại bỏ các cụm cliché sáo rỗng ("a double-edged sword", "play an indispensable role") bằng diễn đạt cụ thể theo chủ đề.'
            ]
          }
        ],
        decisionMatrix: [
          {
            pair: 'Từ vựng Nhận diện (Passive) vs. Từ vựng Sản sinh (Active)',
            left: 'Nhìn thấy trong Reading hiểu nghĩa, nhưng khi nói/viết không tự gọi ra được.',
            right: 'Gọi ra tức thì trong Writing/Speaking đúng ngữ cảnh, đúng giới từ và collocation.',
            example: 'Biết từ "alleviate" khi đọc là Passive; tự viết được "alleviate traffic congestion" mới là Active.'
          },
          {
            pair: 'Từ C1 tự nhiên vs. Từ C2 gượng gạo (Overuse)',
            left: 'Chính xác về sắc thái (register), ghép cụm tự nhiên theo chuẩn bản xứ.',
            right: 'Nhồi từ hiếm sai ngữ cảnh làm câu tối nghĩa, bị trừ điểm Lexical Resource.',
            example: 'Nên: "widespread access to smartphones" • Tránh: "the ubiquitous plethora of smartphones".'
          }
        ],
        vnTraps: [
          { wrong: 'I very like learning English.', right: 'I really enjoy learning English.', why: 'Không dùng "very" trực tiếp trước động từ thường; dùng "really/greatly" + động từ tự nhiên.' },
          { wrong: 'Make a research about climate change.', right: 'Conduct / carry out research into climate change.', why: 'Sai Collocation động từ ("research" đi với conduct/carry out, không đi với make) và "research" là danh từ không đếm được.' },
          { wrong: 'Open the light / Close the TV.', right: 'Turn on the light / Switch off the TV.', why: 'Dịch thẳng từ tiếng Việt ("mở đèn / tắt TV"); thiết bị điện dùng turn on/off hoặc switch on/off.' }
        ],
        templates: [
          { name: 'Quy trình 3 chạm khóa từ vào trí nhớ dài hạn', body: 'Chạm 1 (Input): Nghe IPA + đọc câu ví dụ → Chạm 2 (Recall): Gõ Điền ngữ cảnh SM-2 sau 24h → Chạm 3 (Output): Dùng thật trong 1 câu Writing/Speaking qua Active Output Loop.' }
        ]
      },

      grammar: {
        key: 'grammar',
        title: 'Playbook Ngữ pháp Ứng dụng',
        subtitle: 'Xây câu sạch lỗi (Error-Free Sentences) từ Chặng 0 đến Đảo ngữ C1',
        tierFocus: {
          foundation: 'Làm chủ 12 chuyên đề Chặng 0 + 48 câu Dịch ngược để dứt điểm lỗi mất động từ "to be", sai thì đơn giản và sai trật tự S-V-O.',
          bridge: 'Thành thạo câu ghép/phức (Relative Clauses, Adverbial Clauses, Passive Voice, Conditionals) để đạt GRA ≥ 6.5 với tỷ lệ câu sạch lỗi cao.',
          full: 'Tập trung 10 bài Proofreading & 22 bài Upgrade Lab: rút gọn mệnh đề, cấu trúc phân từ, đảo ngữ có chọn lọc và độ chính xác mạo từ/giới từ.'
        },
        questionTypes: [
          {
            id: 'g-stage0',
            name: 'Xây khung câu Chặng 0 (S–V–O & Dịch ngược Việt → Anh)',
            minTier: 'foundation',
            steps: [
              'Xác định rõ Chủ ngữ (S) và Động từ chính (V) trước khi dịch; mọi câu tiếng Anh bắt buộc có động từ chia thì.',
              'Kiểm tra sự hòa hợp Chủ ngữ – Động từ (số ít thêm -s/-es ở hiện tại đơn) và mốc thời gian.',
              'Đối chiếu lại với câu gốc tiếng Việt để loại bỏ từ thừa ("because... so", "although... but").'
            ]
          },
          {
            id: 'g-complex',
            name: 'Nâng cấp câu đơn lên câu phức tự nhiên (Band 6.5–7.5)',
            minTier: 'bridge',
            steps: [
              'Gộp 2 câu đơn cùng chủ ngữ bằng mệnh đề quan hệ (which/who/that) hoặc cụm phân từ (V-ing / V3).',
              'Dùng mệnh đề nhượng bộ (While / Although / Whereas) để so sánh số liệu Task 1 hoặc phản biện Task 2.',
              'Giữ độ dài mỗi câu ở mức 15–28 từ; tuyệt đối không nối dài 40–50 từ dễ gãy cấu trúc.'
            ]
          },
          {
            id: 'g-proof',
            name: 'Quy trình tự soát lỗi 3 phút cuối giờ (Proofreading Band 7.5+)',
            minTier: 'full',
            steps: [
              'Lượt 1 (Động từ & Thì): Soát toàn bộ động từ chính xem có chia đúng thì và số ít/nhiều không.',
              'Lượt 2 (Danh từ & Mạo từ): Kiểm tra danh từ đếm được số ít có thiếu a/an/the hoặc -s số nhiều không.',
              'Lượt 3 (Dấu câu & Mệnh đề): Diệt sạch lỗi nối 2 câu bằng dấu phẩy (comma splice) và câu cụt thiếu động từ chính.'
            ]
          }
        ],
        decisionMatrix: [
          {
            pair: 'Câu phức sạch lỗi (7.5+) vs. Câu dài nhồi cấu trúc nhưng sai cơ bản (6.0)',
            left: 'Dùng đa dạng câu đơn, câu ghép, câu phức với trên 70% câu không mắc lỗi ngữ pháp.',
            right: 'Cố nhét đảo ngữ/câu điều kiện loại 3 nhưng sai mạo từ, chia thì và thiếu chủ ngữ.',
            example: 'GRA chấm cao tỷ lệ "error-free sentences", không thưởng điểm cho câu dài rườm rà bị gãy.'
          },
          {
            pair: 'Mệnh đề quan hệ Xác định vs. Không xác định (có dấu phẩy)',
            left: 'Không dấu phẩy (dùng which/that): thông tin bắt buộc để xác định danh từ.',
            right: 'Có dấu phẩy (chỉ dùng which/who, KHÔNG dùng that): thông tin bổ sung.',
            example: '"The policy, which took effect in 2020, reduced emissions." (Không dùng ", that").'
          }
        ],
        vnTraps: [
          { wrong: 'Although the cost is high, but many people still buy it.', right: 'Although the cost is high, many people still buy it.', why: 'Tiếng Anh không bao giờ dùng đồng thời "Although... but" hoặc "Because... so" trong cùng một câu.' },
          { wrong: 'In Vietnam have many motorbikes.', right: 'There are many motorbikes in Vietnam. / Vietnam has many motorbikes.', why: 'Thiếu chủ ngữ giả "There" hoặc đảo sai cấu trúc; giới từ "In Vietnam" không thể làm chủ ngữ.' },
          { wrong: 'Technology is developing fast, it changes how we work.', right: 'Technology is developing fast, which changes how we work.', why: 'Lỗi Comma Splice: không được nối 2 mệnh đề độc lập chỉ bằng một dấu phẩy.' }
        ],
        templates: [
          { name: 'Checklist 5 lỗi GRA kéo tụt Band phổ biến nhất', body: '1) Thiếu -s/-es động từ hoặc danh từ số nhiều • 2) Thiếu a/an/the • 3) Comma splice (nối 2 câu bằng dấu phẩy) • 4) Sai thì giữa câu chủ đề và dẫn chứng • 5) Dùng "Although... but / Because... so".' }
        ]
      },

      listening: {
        key: 'listening',
        title: 'Playbook Listening Thực chiến',
        subtitle: 'Kỹ thuật dự đoán chỗ trống, bắt bẫy Distractor và kiểm soát chính tả',
        tierFocus: {
          foundation: 'Hoàn tất 60 Micro-Dictation + 10 Hội thoại chậm A2→B1 (0.85x) để bắt chính xác âm cuối, số đếm, đánh vần tên riêng và nối âm cơ bản.',
          bridge: 'Luyện 13 bài theo dạng + Full Listening 1–6 ở tốc độ 1.0x đúng 1 lượt nghe. Tập thói quen đọc đề 30 giây trước khi audio chạy.',
          full: 'Tập trung Part 3 (thảo luận học thuật nhiều bẫy đổi ý) & Part 4 (bài giảng tốc độ nhanh 1.0x–1.15x). Đạt ổn định ≥ 35/40 không sai lỗi chính tả/số nhiều.'
        },
        questionTypes: [
          {
            id: 'l-p1',
            name: 'Part 1 — Form / Note Completion (Số, Tên, Địa chỉ, Giá tiền)',
            minTier: 'foundation',
            steps: [
              'Đọc giới hạn từ (VD: ONE WORD AND/OR A NUMBER) và gạch chân từ khóa đứng ngay trước/sau chỗ trống.',
              'Dự đoán loại từ cần điền (số điện thoại, mã bưu điện, ngày tháng, danh từ số ít/nhiều).',
              'Cảnh giác tuyệt đối với pha tự sửa (self-correction: "Oh wait, that was last year, now it is...").'
            ]
          },
          {
            id: 'l-p2',
            name: 'Part 2 — Map / Plan Labelling (Bản đồ & Phương hướng)',
            minTier: 'bridge',
            steps: [
              'Xác định ngay vị trí "You are here / Entrance", la bàn (North/South/East/West) và các mốc đã có tên trên bản đồ.',
              'Đặt bút/mắt đi theo đúng lộ trình người nói mô tả (go past, turn right at, opposite, just beyond, adjacent to).',
              'Không nhìn ngược về câu đã lỡ — nếu mất dấu 1 điểm, bám ngay vào mốc lớn kế tiếp để không hỏng cả chuỗi.'
            ]
          },
          {
            id: 'l-p3',
            name: 'Part 3 — Multiple Choice & Matching Opinions (Bẫy Distractor)',
            minTier: 'bridge',
            steps: [
              'Gạch chân "nhân vật" được hỏi (the tutor, Maya, both students) và điểm khác biệt giữa 3 phương án A/B/C.',
              'Nghe thái độ đồng ý hay phản bác của cả hai người — đáp án đúng thường xuất hiện SAU tín hiệu phủ định ("Actually...", "I used to think...", "Fair point, though...").',
              'Loại trừ phương án chỉ lặp lại nguyên văn từ khóa (word-spotting trap) nhưng sai nghĩa tổng thể.'
            ]
          },
          {
            id: 'l-p4',
            name: 'Part 4 — Academic Lecture (Signposting & Paraphrase)',
            minTier: 'full',
            steps: [
              'Tận dụng 45 giây đọc toàn bộ tiêu đề phụ (subheadings) để nắm mạch chuyển đoạn của bài giảng.',
              'Bắt các từ chỉ dẫn chuyển ý (signposting: "Moving on to...", "Another crucial factor is...", "In contrast...") để không bị lạc câu.',
              'Kiểm tra ngữ pháp chỗ trống sau khi nghe xong: có cần -s số nhiều hay -ed để khớp câu không.'
            ]
          }
        ],
        decisionMatrix: [
          {
            pair: 'Thông tin mồi (Distractor) vs. Đáp án chốt (Final Answer)',
            left: 'Thường được nhắc trước, đi kèm từ do dự ("I thought...", "originally...", "maybe...").',
            right: 'Xuất hiện ngay sau từ chuyển hướng ("actually", "wait", "instead", "we ended up...").',
            example: '"We booked for the 14th—oh sorry, that is full, so the 16th works." → Đáp án: 16th.'
          },
          {
            pair: 'Luyện nghe Chậm/Dictation vs. Luyện phòng thi 1 lượt',
            left: 'Dùng khi độ chính xác < 65% để sửa lỗi điếc âm cuối, nối âm và chính tả.',
            right: 'Dùng khi ≥ 65%: nghe đúng 1 lần 1.0x rồi mới mở transcript phân tích lỗi.',
            example: 'Bật transcript đọc theo ngay lần nghe đầu sẽ biến bài Nghe thành bài Đọc.'
          }
        ],
        vnTraps: [
          { wrong: 'Viết thiếu -s số nhiều hoặc đơn vị (15 dollar / 2 ticket).', right: '15 dollars / 2 tickets (kiểm tra mạo từ a/an và động từ trước chỗ trống).', why: 'IELTS Listening tính sai hoàn toàn nếu thiếu -s số nhiều khi ngữ pháp câu yêu cầu.' },
          { wrong: 'Nhầm cặp số -teen và -ty (15 vs 50, 13 vs 30).', right: 'Chú ý trọng âm: fifTEEN (âm dài, nhấn âm 2) vs FIFty (nhấn âm 1, âm /t/ nhẹ).', why: 'Người Việt thường nghe theo mặt chữ thay vì nghe nhịp trọng âm.' },
          { wrong: 'Nghe thấy từ giống hệt đáp án A là khoanh ngay.', right: 'Đợi hết lượt nói của cả 2 nhân vật; đáp án đúng trong Part 3 thường được Paraphrase.', why: 'Phương án lặp nguyên từ khóa trong audio đa phần là bẫy nhiễu.' }
        ],
        templates: [
          { name: 'Chu trình 30 giây vàng trước khi bấm Play', body: '1) Khoanh tròn giới hạn từ (1/2/3 words) → 2) Gạch 2 từ khóa neo ở mỗi câu → 3) Ghi nhanh loại từ cần điền (N/Adj/Num) ngay cạnh ô trống.' }
        ]
      },

      reading: {
        key: 'reading',
        title: 'Playbook Reading Học thuật',
        subtitle: 'Đọc định vị (Skim 90s + Margin Notes), xử lý 6 dạng câu hỏi & vượt bẫy TFNG/YNNG',
        tierFocus: {
          foundation: 'Đọc 50 Graded Readers A1–A2 (65–125 từ) để bỏ thói quen dịch từng chữ. Chưa làm bài Academic 800 từ trước khi qua B1 Gate.',
          bridge: 'Luyện Skim 90s + Margin Notes trên bài r0–r26. Phân biệt rạch ròi False vs Not Given và luôn bấm nhảy dẫn chứng sau khi chấm.',
          full: 'Tối ưu tốc độ 18–20 phút/bài trên 27 bài Academic/Cambridge (r24–r50) và 4 Killer Drills ≥ 80%. Tập trung diệt dạng Matching Information, Matching Features và YNNG.'
        },
        questionTypes: [
          {
            id: 'r-tfng',
            name: 'True / False / Not Given & Yes / No / Not Given',
            minTier: 'bridge',
            steps: [
              'Gạch chân 2 phần trong câu hỏi: (1) Từ khóa định vị (tên riêng, năm, thuật ngữ) và (2) Từ khóa kiểm chứng (tính từ so sánh, lượng từ all/only/most, quan hệ nguyên nhân).',
              'Dò đúng 2–3 câu chứa thông tin trong bài (dạng này gần như luôn theo thứ tự từ trên xuống).',
              'So sánh logic trực tiếp: Khớp hoàn toàn = TRUE/YES • Trái ngược trực tiếp = FALSE/NO • Không đủ cơ sở khẳng định hay phủ định = NOT GIVEN.'
            ]
          },
          {
            id: 'r-headings',
            name: 'Matching Headings (Nối tiêu đề đoạn văn)',
            minTier: 'bridge',
            steps: [
              'Đọc câu hỏi TRƯỚC, nhưng đọc đoạn văn ngắn nhất TRƯỚC để chốt các tiêu đề chắc chắn (loại trừ dần).',
              'Tóm tắt ý chính toàn đoạn trong 5–7 từ tiếng Việt/Anh (đọc câu đầu, câu chuyển ý "However/Yet" và câu cuối) — KHÔNG chọn tiêu đề chỉ vì 1 chi tiết phụ trùng từ.',
              'Nếu phân vân 2 tiêu đề, ghi cả 2 bên lề (Margin Notes) rồi quay lại đối chiếu sau khi đọc xong các đoạn còn lại.'
            ]
          },
          {
            id: 'r-matchinfo',
            name: 'Matching Information (Đoạn nào chứa thông tin X?)',
            minTier: 'full',
            steps: [
              'Làm dạng này SAU CÙNG trong bộ câu hỏi của bài đọc (khi bạn đã nắm sơ đồ vị trí các đoạn).',
              'Chú ý danh từ tín hiệu ở đầu câu hỏi: "a comparison of...", "a reason why...", "an example of...", "a criticism of...".',
              'Nhớ rằng đáp án KHÔNG theo thứ tự và một đoạn có thể được chọn hơn 1 lần (nếu đề ghi NB).'
            ]
          },
          {
            id: 'r-matchfeat',
            name: 'Matching Features (Nối tên nhà nghiên cứu / mốc thời gian)',
            minTier: 'full',
            steps: [
              'Scan nhanh toàn bài và khoanh tròn tất cả vị trí xuất hiện của từng tên riêng/tổ chức trong danh sách.',
              'Ưu tiên xử lý tên chỉ xuất hiện 1 lần trước (dễ đối chiếu, ít nhiễu), sau đó mới xét tên xuất hiện nhiều lần.',
              'Đọc kỹ câu trích dẫn trực tiếp hoặc động từ tường thuật (argued, doubted, concluded) đi kèm tên đó.'
            ]
          },
          {
            id: 'r-summary',
            name: 'Summary / Diagram / Flowchart Completion',
            minTier: 'bridge',
            steps: [
              'Kiểm tra giới hạn từ (NO MORE THAN TWO WORDS) và xác định vùng đoạn văn tương ứng bằng từ khóa đầu/cuối đoạn tóm tắt.',
              'Dự đoán từ loại cần điền (danh từ số ít/nhiều, tính từ, động từ) dựa trên ngữ pháp xung quanh chỗ trống.',
              'Chép chính xác từng ký tự từ bài đọc (không tự ý đổi dạng từ nếu đề yêu cầu lấy từ bài).'
            ]
          }
        ],
        decisionMatrix: [
          {
            pair: 'FALSE (Sai / Trái ngược) vs. NOT GIVEN (Không đề cập)',
            left: 'Bài đọc khẳng định điều ĐỐI LẬP trực tiếp với phát biểu (VD: đề nói "only", bài nói "several").',
            right: 'Bài đọc có nhắc chủ đề đó nhưng KHÔNG so sánh, KHÔNG xác nhận đúng hay sai phần lõi của câu hỏi.',
            example: 'Bài: "City A invested heavily in solar power." • Đề: "City A invested more than City B." → NOT GIVEN (không có so sánh với City B).'
          },
          {
            pair: 'Matching Headings vs. Matching Information',
            left: 'Hỏi Ý CHÍNH bao trùm cả đoạn văn (mỗi đoạn 1 tiêu đề).',
            right: 'Hỏi 1 CHI TIẾT CỤ THỂ nằm ẩn trong đoạn (1 đoạn có thể chứa 0, 1 hoặc 2 đáp án).',
            example: 'Đừng chọn Matching Headings dựa vào một ví dụ nhỏ ở giữa đoạn.'
          }
        ],
        vnTraps: [
          { wrong: 'Dịch từng chữ từ đoạn A đến hết bài rồi mới xem câu hỏi.', right: 'Skim 90 giây lập bản đồ đoạn (Margin Notes) → làm theo từng cụm câu hỏi.', why: 'Dịch từng chữ tốn 12–15 phút/bài, chắc chắn không kịp Passage 3.' },
          { wrong: 'Chọn TRUE/FALSE bằng kiến thức đời thực ngoài bài đọc.', right: 'Chỉ dựa 100% vào bằng chứng nguyên văn (Evidence Quote) trong bài.', why: 'Bài đọc IELTS thường trình bày quan điểm trái ngược trực giác phổ thông.' },
          { wrong: 'Bỏ sót các từ giới hạn tuyệt đối (always, never, solely, exclusively).', right: 'Luôn khoanh tròn lượng từ và từ so sánh trong đề trước khi đối chiếu.', why: 'Chỉ cần khác 1 lượng từ ("most" vs "all") đã đổi đáp án từ TRUE sang FALSE.' }
        ],
        templates: [
          { name: 'Phân bổ 60 phút vàng cho 3 Passage Academic', body: 'Passage 1: 15–17 phút (mục tiêu ≥ 11/13) • Passage 2: 20 phút • Passage 3: 23–25 phút. Luôn chốt đáp án từng Passage ngay khi làm xong, không để dồn sang phút cuối.' }
        ]
      },

      writing: {
        key: 'writing',
        title: 'Playbook Writing Học thuật (Task 1 & Task 2)',
        subtitle: 'Tư duy lập dàn ý 5 phút, quy trình Draft 1→2 và Bảng tự chấm Band Descriptors 5.5–8.0',
        tierFocus: {
          foundation: 'Chỉ luyện Sentence Builder & Paragraph Lab (viết đoạn 80–120 từ chuẩn TEE: Topic – Explain – Example). Chưa viết full essay 250 từ.',
          bridge: 'Đi qua Bước đệm 2A→2B (Mini-Essay 120–150 từ), sau đó luyện 13 Task 1 + 12 Task 2 theo đúng vòng Draft 1 → tự sửa ≥ 10% lên Draft 2.',
          full: 'Chinh phục 10 Writing Logic Lab 8.0+ (chống nhảy cóc lập luận, sắc bén hóa phản biện) và đối chiếu trực tiếp bài mẫu 6.0 → 7.0 → 8.0+.'
        },
        questionTypes: [
          {
            id: 'w-t1-chart',
            name: 'Task 1 — Biểu đồ số liệu (Line / Bar / Pie / Table / Mixed)',
            minTier: 'bridge',
            steps: [
              'Mở bài (1 câu): Paraphrase đề bài (đối tượng, đơn vị, địa điểm, khung thời gian).',
              'Overview (2–3 câu, QUAN TRỌNG NHẤT): Nêu 2–3 xu hướng lớn nhất + điểm cao nhất/thấp nhất — TUYỆT ĐỐI không nhét số liệu chi tiết vào Overview.',
              'Body 1 & Body 2: Chia nhóm logic (theo xu hướng tăng/giảm hoặc nhóm dẫn đầu/nhóm sau), luôn so sánh đối chiếu thay vì liệt kê rời rạc.'
            ]
          },
          {
            id: 'w-t1-map-proc',
            name: 'Task 1 — Map (Bản đồ) & Process (Quy trình)',
            minTier: 'bridge',
            steps: [
              'Map: Overview nêu mức độ biến đổi tổng thể (đô thị hóa/hiện đại hóa/xanh hóa). Body chia theo khu vực (Bắc–Nam / Đông–Tây) hoặc theo mốc thời gian, dùng tốt bị động và phương hướng.',
              'Process: Overview nêu tổng số bước, điểm đầu vào – đầu ra và tính chất (tự nhiên hay nhân tạo, tuyến tính hay tuần hoàn).',
              'Dùng động từ chuyển đổi chính xác (be demolished/replaced by/converted into cho Map; undergo, be filtered, culminate in cho Process).'
            ]
          },
          {
            id: 'w-t2-opinion',
            name: 'Task 2 — Opinion (Agree / Disagree) & Discussion (Both Views)',
            minTier: 'bridge',
            steps: [
              'Lập dàn ý 5 phút: Chốt lập trường rõ ràng ngay từ câu Thesis ở Mở bài (không nước đôi mơ hồ).',
              'Mỗi đoạn Body triển khai 1–2 luận điểm sâu theo chuỗi PEEL: Point (Luận điểm) → Explain (Cơ chế tại sao) → Example (Ví dụ cụ thể) → Link (Chốt về đề).',
              'Với dạng Discussion: dành Body 1 cho quan điểm đối lập (giải thích công bằng), Body 2 cho quan điểm bạn ủng hộ kèm lập luận sắc hơn.'
            ]
          },
          {
            id: 'w-t2-prob',
            name: 'Task 2 — Problem–Solution, Adv–Disadv & Two-Part Question',
            minTier: 'bridge',
            steps: [
              'Trả lời CÂN BẰNG cả 2 vế câu hỏi (thiếu 1 vế hoặc viết quá sơ sài sẽ bị kẹt trần TR 5.0–5.5).',
              'Với Problem–Solution: mỗi giải pháp ở Body 2 nên khớp trực tiếp với một nguyên nhân/vấn đề ở Body 1 (tạo mạch liên kết chặt).',
              'Dành 3 phút cuối tự soát lỗi ngữ pháp (động từ, mạo từ, dấu câu) trước khi nộp/khóa Draft 1.'
            ]
          }
        ],
        decisionMatrix: [
          {
            pair: 'Overview chuẩn Band 7.5+ vs. Liệt kê chi tiết (kẹt TA 5.5)',
            left: 'Tóm lược bức tranh tổng thể: xu hướng chung, nhóm nổi trội nhất và sự thay đổi rõ nhất.',
            right: 'Bỏ quên Overview hoặc đưa số liệu lẻ tẻ (15%, 22%, 38%) vào đoạn tổng quan.',
            example: 'Nên: "Overall, renewable energy rose steadily across all regions, whereas coal usage declined sharply."'
          },
          {
            pair: 'Từ nối Tự nhiên (CC 7.5+) vs. Từ nối Máy móc (CC 6.0)',
            left: 'Dùng đại từ tham chiếu (this trend, such measures) và mệnh đề nối mạch tự nhiên.',
            right: 'Mở đầu mọi câu bằng "Firstly, Secondly, Moreover, Furthermore, In conclusion".',
            example: 'Thay vì "Moreover, this causes...", viết: "This shift, in turn, places extra strain on...".'
          }
        ],
        vnTraps: [
          { wrong: 'In modern society, there are many opinions about this issue. (Mở bài học thuộc)', right: 'Đi thẳng vào chủ đề đề bài bằng 1 câu bối cảnh + 1 câu lập trường (Thesis) rõ ràng.', why: 'Câu mở bài rập khuôn (memorised phrases) không ăn điểm và làm loãng trọng tâm TR.' },
          { wrong: 'Viết 3–4 ý nông trong 1 đoạn Body mà không giải thích "tại sao".', right: 'Chỉ chọn 1–2 luận điểm mạnh nhất và đào sâu cơ chế nhân quả + hệ quả cụ thể.', why: 'Tiêu chí TR Band 7.0+ đòi hỏi "fully extended and well-supported ideas", không đếm số lượng ý.' },
          { wrong: 'Using social media brings a lot of bad things for students.', right: 'Excessive social media use can undermine students’ concentration and academic performance.', why: 'Tránh từ mơ hồ ("a lot of bad things"); dùng danh từ cụ thể và động từ học thuật (undermine, hinder).' }
        ],
        templates: [
          { name: 'Khung 4 đoạn chuẩn Task 2 (260–290 từ / 40 phút)', body: 'Intro (35–45 từ: Paraphrase + Thesis) → Body 1 (95–110 từ: PEEL) → Body 2 (95–110 từ: PEEL + nhượng bộ nếu cần) → Conclusion (30–40 từ: Khẳng định lại lập trường, không thêm ý mới).' }
        ],
        bandDescriptors: {
          title: 'Bảng tự chấm Writing (4 Tiêu chí × 4 Ngưỡng Band)',
          criteria: [
            {
              code: 'TA / TR',
              name: 'Đáp ứng đề bài',
              b55: 'Trả lời được đề nhưng còn lệch trọng tâm hoặc thiếu Overview (T1); ý còn chung chung, thiếu dẫn chứng.',
              b65: 'Trả lời đủ các vế đề bài, có Overview rõ (T1) và lập trường rõ (T2); một số luận điểm còn triển khai chưa đều.',
              b75: 'Trình bày lập trường nhất quán xuyên suốt; mọi luận điểm được giải thích logic, có ví dụ cụ thể và liên hệ chặt đề.',
              b80: 'Giải quyết trọn vẹn, sâu sắc mọi sắc thái của đề bài; lập luận thuyết phục, không có điểm yếu hoặc ý thừa.'
            },
            {
              code: 'CC',
              name: 'Mạch lạc & Liên kết',
              b55: 'Chia đoạn chưa hợp lý; lạm dụng hoặc dùng sai từ nối (however, therefore); khó theo dõi mạch ý ở vài chỗ.',
              b65: 'Chia đoạn rõ ràng, mỗi đoạn 1 ý chính; dùng từ nối đúng nhưng đôi lúc còn máy móc ở đầu câu.',
              b75: 'Mạch ý tiến triển tự nhiên, mượt mà; kết hợp tốt phép quy chiếu (this, such, the former) thay vì lặp từ nối cơ học.',
              b80: 'Liên kết tự nhiên gần như vô hình; bố cục đoạn văn sắc nét, quản lý dòng thông tin hoàn hảo.'
            },
            {
              code: 'LR',
              name: 'Vốn từ vựng',
              b55: 'Vốn từ đủ diễn đạt ý cơ bản nhưng lặp nhiều; sai collocation và lỗi chính tả gây khó đọc nhẹ.',
              b65: 'Bắt đầu dùng từ học thuật và paraphrase hợp lý; thỉnh thoảng chọn sai sắc thái từ hoặc giới từ.',
              b75: 'Dùng từ linh hoạt, chính xác theo chủ đề; kiểm soát tốt collocation và phong cách học thuật, rất ít lỗi chọn từ.',
              b80: 'Vốn từ phong phú, tinh tế và tự nhiên; diễn đạt chính xác các sắc thái nghĩa phức tạp mà không gượng gạo.'
            },
            {
              code: 'GRA',
              name: 'Ngữ pháp & Độ chính xác',
              b55: 'Chủ yếu câu đơn/ghép cơ bản; thử viết câu phức nhưng thường sai thì, mạo từ, chủ-vị hoặc dấu câu.',
              b65: 'Kết hợp được câu đơn và câu phức; vẫn còn lỗi ngữ pháp nhưng không cản trở người đọc hiểu ý.',
              b75: 'Đa dạng cấu trúc câu phức với đa số câu sạch lỗi (error-free); kiểm soát tốt dấu câu và mệnh đề.',
              b80: 'Sử dụng linh hoạt, tự nhiên nhiều cấu trúc nâng cao; hầu như toàn bộ bài viết sạch lỗi ngữ pháp.'
            }
          ]
        }
      },

      speaking: {
        key: 'speaking',
        title: 'Playbook Speaking 3 Part',
        subtitle: 'Kỹ thuật 4-3-2 xóa ngập ngừng, mở rộng ý Part 3 và Bảng tự chấm Band Descriptors',
        tierFocus: {
          foundation: 'Làm chủ 15 Bài Nói Sinh tồn A0–A2, ưu tiên phát âm rõ nguyên âm và âm cuối (/s, t, d, k/) ở tốc độ chậm vừa phải.',
          bridge: 'Áp dụng kỹ thuật 4-3-2 (nói cùng 1 chủ đề trong 4 → 3 → 2 phút) trên 52 chủ đề 3-Part để tăng trôi chảy và bỏ dịch nhẩm.',
          full: 'Luyện Part 3 AI Đa lượt (3 vòng hỏi vặn) + 10 phút Shadowing mỗi ngày để nâng độ sâu phản biện và ngữ điệu tự nhiên Band 7.5–8.5.'
        },
        questionTypes: [
          {
            id: 's-p1',
            name: 'Part 1 — Giao tiếp đời thường (Trả lời 2–4 câu / 15–25 giây)',
            minTier: 'foundation',
            steps: [
              'Trả lời trực tiếp câu hỏi ở câu 1 (không lặp nguyên văn câu hỏi của giám khảo).',
              'Mở rộng bằng 1 trong 3 hướng: Lý do (Why), Tần suất/Thói quen (When/How often), hoặc So sánh quá khứ–hiện tại.',
              'Giữ giọng tự nhiên như trò chuyện; không dùng ngôn ngữ quá hàn lâm kiểu bài viết.'
            ]
          },
          {
            id: 's-p2',
            name: 'Part 2 — Cue Card (1 phút chuẩn bị • 1,5–2 phút nói liên tục)',
            minTier: 'bridge',
            steps: [
              'Trong 1 phút ghi chú: chỉ viết 6–8 từ khóa theo trục Quá khứ (Bối cảnh) → Hiện tại (Chi tiết/Cảm xúc) → Tương lai/Bài học (không viết cả câu).',
              'Đi qua 3–4 gạch đầu dòng tự nhiên như kể một câu chuyện thật; nếu còn thời gian, mở rộng cảm xúc và tác động dài hạn.',
              'Nếu bí từ giữa chừng, dùng kỹ thuật diễn giải (paraphrase/circumlocution) thay vì im lặng quá 3 giây.'
            ]
          },
          {
            id: 's-p3',
            name: 'Part 3 — Thảo luận trừu tượng (Trả lời 4–5 câu / 45–60 giây)',
            minTier: 'bridge',
            steps: [
              'Khái quát hóa vấn đề (nói về xã hội/nhóm người, KHÔNG chỉ kể chuyện cá nhân "I think my friend...").',
              'Áp dụng khung P-R-E-N: Point (Nhận định) → Reason (Giải thích) → Example/Contrast (Ví dụ hoặc so sánh nhóm tuổi/đô thị–nông thôn) → Nuance (Mặt hạn chế/điều kiện).',
              'Dùng cụm câu giờ tự nhiên khi gặp câu khó ("That’s a tricky one, off the top of my head...", "It really depends on...").'
            ]
          }
        ],
        decisionMatrix: [
          {
            pair: 'Trôi chảy Tự nhiên (FC 7.5+) vs. Nói nhanh nuốt âm (P 5.5)',
            left: 'Tốc độ ổn định (120–150 từ/phút), ngắt nghỉ theo cụm nghĩa (chunking), tự sửa lỗi mượt.',
            right: 'Cố nói thật nhanh cho giống bản xứ nhưng nuốt hết âm cuối, đứt hơi và đọc đều như máy.',
            example: 'Giám khảo chấm cao độ rõ ràng và nhịp ngắt tự nhiên, không thưởng điểm cho tốc độ WPM cao.'
          },
          {
            pair: 'Từ vựng Nói tự nhiên (Idiomatic) vs. Thành ngữ học vẹt',
            left: 'Cụm động từ và collocation đời thường (wind down, get the hang of, a steep learning curve).',
            right: 'Nhồi thành ngữ cổ/lệch ngữ cảnh ("raining cats and dogs", "every coin has two sides").',
            example: 'Dùng đúng 1 cụm tự nhiên đúng lúc có giá trị hơn nhồi 5 thành ngữ gượng gạo.'
          }
        ],
        vnTraps: [
          { wrong: 'Nuốt sạch âm cuối /s/, /t/, /d/, /k/ ("I like read book" thay vì "I like reading books").', right: 'Chậm lại 10% và nhấn rõ âm cuối của từ mang nghĩa chính khi luyện Shadowing.', why: 'Nuốt âm cuối khiến giám khảo đồng thời trừ điểm Pronunciation và Grammar (không nghe thấy chia thì/số nhiều).' },
          { wrong: 'Lặp từ đệm "uhm, aaa, actually, you know" liên tục ở mỗi câu.', right: 'Thay khoảng lặng bằng nhịp thở ngắn và cụm chuyển ý tự nhiên ("Well, mainly because...", "To be honest...").', why: 'Từ đệm dày đặc làm gián đoạn Fluency & Coherence.' },
          { wrong: 'Trả lời Part 3 chỉ nói 1–2 câu cụt lủn hoặc chỉ kể chuyện của bản thân.', right: 'Mở rộng ra góc nhìn xã hội, so sánh giữa các thế hệ hoặc nêu cả mặt lợi và mặt hại.', why: 'Part 3 kiểm tra năng lực thảo luận trừu tượng ở mức B2–C1.' }
        ],
        templates: [
          { name: 'Khung 4 bước mở rộng Part 3 (P–R–E–N)', body: 'P (Quan điểm khái quát: "Broadly speaking,...") → R (Lý do: "This is largely because...") → E (Ví dụ/Đối chiếu: "For instance, younger generations... whereas...") → N (Sắc thái điều kiện: "That said, it also depends on...").' }
        ],
        bandDescriptors: {
          title: 'Bảng tự chấm Speaking (4 Tiêu chí × 4 Ngưỡng Band)',
          criteria: [
            {
              code: 'FC',
              name: 'Độ trôi chảy & Mạch lạc',
              b55: 'Nói được nhưng hay ngập ngừng tìm từ, lặp ý hoặc tự sửa nhiều; bài Part 2 khó kéo đủ 2 phút.',
              b65: 'Duy trì được mạch nói dài, đôi lúc còn ngập ngừng ở câu Part 3 khó; dùng từ nối tương đối rõ ràng.',
              b75: 'Nói trôi chảy tự nhiên không tốn sức, chỉ dừng nhẹ để suy nghĩ ý tưởng (không phải tìm từ); liên kết mượt.',
              b80: 'Trình bày mạch lạc, phát triển chủ đề sâu và tự nhiên hoàn toàn; rất hiếm khi lặp hay vấp.'
            },
            {
              code: 'LR',
              name: 'Vốn từ vựng',
              b55: 'Đủ vốn từ cho chủ đề quen thuộc nhưng gặp khó khi diễn giải (paraphrase) các chủ đề trừu tượng.',
              b65: 'Paraphrase được phần lớn ý; có sử dụng collocation nhưng đôi khi còn chọn từ chưa thật tự nhiên.',
              b75: 'Linh hoạt diễn đạt nhiều chủ đề, dùng tự nhiên cụm động từ và thành ngữ đời thường đúng ngữ cảnh.',
              b80: 'Vốn từ rộng, sắc sảo, diễn giải mượt mà mọi khái niệm phức tạp với độ chính xác rất cao.'
            },
            {
              code: 'GRA',
              name: 'Ngữ pháp',
              b55: 'Câu đơn tương đối đúng nhưng hay sai thì quá khứ/hiện tại hoàn thành và thiếu -s khi nói câu dài.',
              b65: 'Kết hợp được câu đơn và câu phức; lỗi ngữ pháp vẫn xuất hiện nhưng không gây hiểu nhầm.',
              b75: 'Sử dụng đa dạng câu phức (điều kiện, mệnh đề quan hệ, bị động) với phần lớn câu sạch lỗi.',
              b80: 'Kiểm soát ngữ pháp tự nhiên, ổn định và đa dạng; chỉ còn vài lỗi trượt miệng nhỏ hiếm gặp.'
            },
            {
              code: 'P',
              name: 'Phát âm',
              b55: 'Người nghe hiểu được ý chính nhưng còn lỗi âm cuối, sai trọng âm từ và ngữ điệu khá đều (monotone).',
              b65: 'Phát âm rõ ràng, có nhấn trọng âm câu và ngắt cụm; thỉnh thoảng còn sai một vài âm khó.',
              b75: 'Dễ nghe xuyên suốt; kiểm soát tốt trọng âm, nối âm và ngữ điệu lên xuống thể hiện rõ sắc thái ý.',
              b80: 'Phát âm tự nhiên, sắc thái ngữ điệu linh hoạt giúp nhấn mạnh chính xác thông điệp; gần như không gây gắng sức cho người nghe.'
            }
          ]
        }
      }
    }
  };
})();

/* ==================== V87.0 SPRINT 4: CONTEXTUAL PLAYBOOK DRAWER ==================== */
(function () {
  if (window.openContextPlaybookV87) return;

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function detectActiveSubType(skillKey) {
    try {
      if (skillKey === 'reading') {
        const el = document.getElementById('tab-reading');
        const txt = (el ? el.innerText : '').toLowerCase();
        if (txt.includes('matching headings')) return 'r-headings';
        if (txt.includes('matching information')) return 'r-matchinfo';
        if (txt.includes('matching features')) return 'r-matchfeat';
        if (txt.includes('summary completion') || txt.includes('diagram') || txt.includes('flowchart')) return 'r-summary';
        if (txt.includes('not given')) return 'r-tfng';
      } else if (skillKey === 'listening') {
        const el = document.getElementById('tab-listening');
        const txt = (el ? el.innerText : '').toLowerCase();
        if (txt.includes('map') || txt.includes('plan labelling') || txt.includes('part 2')) return 'l-p2';
        if (txt.includes('part 4') || txt.includes('section 4') || txt.includes('lecture')) return 'l-p4';
        if (txt.includes('part 3') || txt.includes('section 3') || txt.includes('opinion')) return 'l-p3';
        return 'l-p1';
      } else if (skillKey === 'writing') {
        const t1Btn = document.getElementById('writingTask1ModeBtn');
        const isT1 = t1Btn && t1Btn.classList.contains('bg-white');
        const sel = document.getElementById('writingPromptSelect');
        const optTxt = (sel && sel.options && sel.selectedIndex >= 0 ? sel.options[sel.selectedIndex].text : '').toLowerCase();
        if (isT1) {
          if (optTxt.includes('map') || optTxt.includes('process') || optTxt.includes('diagram')) return 'w-t1-map-proc';
          return 'w-t1-chart';
        }
        if (optTxt.includes('problem') || optTxt.includes('solution') || optTxt.includes('advantage') || optTxt.includes('two-part')) return 'w-t2-prob';
        return 'w-t2-opinion';
      } else if (skillKey === 'speaking') {
        const activeTab = document.querySelector('#speakingPartTabs .spk-part-tab.bg-white');
        const p = activeTab ? activeTab.getAttribute('data-spk-part') : '';
        if (p === 'p1') return 's-p1';
        if (p === 'p2') return 's-p2';
        if (p === 'p3') return 's-p3';
        return 's-p2';
      }
    } catch (e) {}
    return '';
  }

  let activeSkill = 'reading';
  let activeTab = 'steps'; // 'steps' | 'matrix' | 'traps' | 'rubric'
  let activeFocusId = '';

  function ensureDrawer() {
    let wrap = document.getElementById('v87ContextPlaybookDrawer');
    if (wrap) return wrap;
    wrap = document.createElement('div');
    wrap.id = 'v87ContextPlaybookDrawer';
    wrap.className = 'fixed inset-0 z-[90] hidden';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.innerHTML =
      '<div data-v87-close="1" class="absolute inset-0 bg-slate-950/60 backdrop-blur-xs"></div>' +
      '<aside class="absolute right-0 top-0 bottom-0 w-full max-w-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-2xl border-l border-slate-200 dark:border-slate-700 flex flex-col">' +
        '<div id="v87DrawerHead" class="px-4 py-3 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2 bg-slate-900 text-white shrink-0"></div>' +
        '<div id="v87DrawerTabs" class="px-3 py-2 border-b border-slate-200 dark:border-slate-700 flex flex-wrap gap-1.5 bg-slate-50 dark:bg-slate-800/80 shrink-0"></div>' +
        '<div id="v87DrawerBody" class="flex-1 overflow-y-auto p-4 space-y-3 text-xs"></div>' +
        '<div class="px-4 py-2.5 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2 bg-slate-50 dark:bg-slate-800/80 shrink-0">' +
          '<button type="button" id="v87OpenFullHbBtn" class="text-xs font-extrabold text-indigo-600 dark:text-indigo-400 hover:underline">Mở trọn bộ Cẩm nang →</button>' +
          '<button type="button" data-v87-close="1" class="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-700 text-white text-xs font-extrabold">Đóng (Esc)</button>' +
        '</div>' +
      '</aside>';
    document.body.appendChild(wrap);
    wrap.addEventListener('click', (e) => {
      if (e.target && e.target.closest && e.target.closest('[data-v87-close]')) closeDrawer();
    });
    wrap.querySelector('#v87OpenFullHbBtn').addEventListener('click', () => {
      closeDrawer();
      if (typeof window.switchTab === 'function') window.switchTab('handbook');
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !wrap.classList.contains('hidden')) closeDrawer();
    });
    return wrap;
  }

  function closeDrawer() {
    const wrap = document.getElementById('v87ContextPlaybookDrawer');
    if (wrap) wrap.classList.add('hidden');
  }

  function renderDrawer() {
    const wrap = ensureDrawer();
    const pb = window.IELTS_PLAYBOOKS_V87 && window.IELTS_PLAYBOOKS_V87.skills && window.IELTS_PLAYBOOKS_V87.skills[activeSkill];
    if (!pb) return;

    const head = wrap.querySelector('#v87DrawerHead');
    const tabsEl = wrap.querySelector('#v87DrawerTabs');
    const body = wrap.querySelector('#v87DrawerBody');

    head.innerHTML =
      '<div class="min-w-0">' +
        '<div class="text-[10.5px] font-extrabold uppercase tracking-wider text-amber-300">💡 Cẩm nang Ngữ cảnh • v87</div>' +
        '<h3 class="text-sm font-extrabold truncate">' + esc(pb.title) + '</h3>' +
      '</div>' +
      '<button type="button" data-v87-close="1" class="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center font-extrabold text-sm" aria-label="Đóng">✕</button>';

    const tabList = [
      { id: 'steps', label: '📘 Quy trình' },
      { id: 'matrix', label: '⚖️ Phân biệt bẫy' },
      { id: 'traps', label: '🇻🇳 Lỗi Việt & Khung' }
    ];
    if (pb.bandDescriptors) tabList.push({ id: 'rubric', label: '🎯 Band 5.5–8.0' });
    if (activeTab === 'rubric' && !pb.bandDescriptors) activeTab = 'steps';

    tabsEl.innerHTML = tabList.map(t =>
      '<button type="button" data-v87-dtab="' + t.id + '" class="px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold transition-colors ' +
      (activeTab === t.id ? 'bg-indigo-600 text-white shadow-2xs' : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100') +
      '">' + t.label + '</button>'
    ).join('');
    tabsEl.querySelectorAll('[data-v87-dtab]').forEach(b => b.addEventListener('click', () => {
      activeTab = b.getAttribute('data-v87-dtab') || 'steps';
      renderDrawer();
    }));

    if (activeTab === 'steps') {
      const sorted = (pb.questionTypes || []).slice().sort((a, b) => (a.id === activeFocusId ? -1 : b.id === activeFocusId ? 1 : 0));
      body.innerHTML = sorted.map(qt => {
        const isHit = qt.id === activeFocusId;
        return '<div class="rounded-xl border ' + (isHit ? 'border-2 border-indigo-400 bg-indigo-50/50 dark:bg-indigo-950/40' : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60') + ' p-3 space-y-1.5">' +
          '<div class="flex items-center justify-between gap-2">' +
            '<div class="font-extrabold text-slate-900 dark:text-white">' + esc(qt.name) + '</div>' +
            (isHit ? '<span class="px-2 py-0.5 rounded-full bg-indigo-600 text-white text-[10px] font-extrabold shrink-0">Đang làm</span>' : '') +
          '</div>' +
          '<ol class="list-decimal pl-4 space-y-1 text-slate-700 dark:text-slate-200 leading-relaxed">' +
            (qt.steps || []).map(s => '<li>' + esc(s) + '</li>').join('') +
          '</ol>' +
        '</div>';
      }).join('');
    } else if (activeTab === 'matrix') {
      body.innerHTML = (pb.decisionMatrix || []).map(dm =>
        '<div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 p-3 space-y-2">' +
          '<div class="font-extrabold text-indigo-800 dark:text-indigo-300">' + esc(dm.pair) + '</div>' +
          '<div class="rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-2"><strong>Vế 1:</strong> ' + esc(dm.left) + '</div>' +
          '<div class="rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 p-2"><strong>Vế 2:</strong> ' + esc(dm.right) + '</div>' +
          '<div class="text-[11px] text-slate-600 dark:text-slate-300 italic">Ví dụ: ' + esc(dm.example) + '</div>' +
        '</div>'
      ).join('');
    } else if (activeTab === 'traps') {
      body.innerHTML =
        (pb.vnTraps || []).map(tr =>
          '<div class="rounded-xl border border-rose-200 dark:border-rose-800 bg-white dark:bg-slate-800/60 p-3 space-y-1">' +
            '<div class="text-rose-700 dark:text-rose-300"><strong>✗ Sai:</strong> ' + esc(tr.wrong) + '</div>' +
            '<div class="text-emerald-800 dark:text-emerald-300"><strong>✓ Chuẩn:</strong> ' + esc(tr.right) + '</div>' +
            '<div class="text-[11px] text-slate-600 dark:text-slate-300">' + esc(tr.why) + '</div>' +
          '</div>'
        ).join('') +
        (pb.templates || []).map(tp =>
          '<div class="rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/70 dark:bg-indigo-950/40 p-3 space-y-1">' +
            '<div class="font-extrabold text-indigo-950 dark:text-indigo-200">🧩 ' + esc(tp.name) + '</div>' +
            '<div class="leading-relaxed text-slate-800 dark:text-slate-200">' + esc(tp.body) + '</div>' +
          '</div>'
        ).join('') +
        ((activeSkill === 'speaking' && window.SPEAKING_RHYTHM_GUIDE_V87)
          ? '<div class="rounded-xl border border-sky-200 dark:border-sky-800 bg-sky-50/70 dark:bg-sky-950/40 p-3 space-y-2">' +
              '<div class="font-extrabold text-sky-950 dark:text-sky-200">🎙️ Minh bạch STT Offline &amp; Luyện Trọng âm / Ngắt nhịp</div>' +
              '<p class="text-[11px] text-slate-700 dark:text-slate-300 leading-relaxed">' + esc(window.SPEAKING_RHYTHM_GUIDE_V87.sttNotice) + '</p>' +
              window.SPEAKING_RHYTHM_GUIDE_V87.samples.map(sm =>
                '<div class="rounded-lg bg-white dark:bg-slate-800 border border-sky-200/80 p-2 space-y-0.5">' +
                  '<div class="text-[10.5px] font-extrabold text-indigo-700 dark:text-indigo-300">' + esc(sm.level) + ' • ' + esc(sm.topic) + '</div>' +
                  '<div class="font-mono text-[11px] text-slate-900 dark:text-slate-100 leading-relaxed">' + esc(sm.rhythm) + '</div>' +
                '</div>'
              ).join('') +
            '</div>'
          : '');
    } else if (activeTab === 'rubric' && pb.bandDescriptors) {
      body.innerHTML = '<div class="text-[11px] font-bold text-slate-600 dark:text-slate-300">' + esc(pb.bandDescriptors.title) + '</div>' +
        pb.bandDescriptors.criteria.map(c =>
          '<div class="rounded-xl border border-amber-200 dark:border-amber-800 bg-white dark:bg-slate-800/60 p-3 space-y-1.5">' +
            '<div class="font-extrabold text-slate-900 dark:text-white">' + esc(c.code) + ' — ' + esc(c.name) + '</div>' +
            '<div><span class="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-700 font-mono font-extrabold text-[10px]">5.5</span> ' + esc(c.b55) + '</div>' +
            '<div><span class="px-1.5 py-0.5 rounded bg-indigo-100 dark:bg-indigo-900 font-mono font-extrabold text-[10px]">6.5</span> ' + esc(c.b65) + '</div>' +
            '<div><span class="px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900 font-mono font-extrabold text-[10px]">7.5</span> ' + esc(c.b75) + '</div>' +
            '<div><span class="px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-900 font-mono font-extrabold text-[10px]">8.0</span> ' + esc(c.b80) + '</div>' +
          '</div>'
        ).join('');
    }
  }

  window.openContextPlaybookV87 = function (skillKey, subType) {
    activeSkill = (skillKey && window.IELTS_PLAYBOOKS_V87 && window.IELTS_PLAYBOOKS_V87.skills[skillKey]) ? skillKey : 'reading';
    activeFocusId = subType || detectActiveSubType(activeSkill);
    activeTab = 'steps';
    const wrap = ensureDrawer();
    renderDrawer();
    wrap.classList.remove('hidden');
  };

  // Event delegation — ZERO MutationObservers!
  document.addEventListener('click', (e) => {
    const btn = e.target && e.target.closest && e.target.closest('[data-v87-playbook]');
    if (!btn) return;
    window.openContextPlaybookV87(btn.getAttribute('data-v87-playbook'), btn.getAttribute('data-v87-subtype') || '');
  });
})();
