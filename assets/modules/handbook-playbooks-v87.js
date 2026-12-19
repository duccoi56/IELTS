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
    wrap.className = 'v87-drawer-backdrop hidden';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.innerHTML =
      '<div data-v87-close="1" style="position:absolute;inset:0;"></div>' +
      '<aside class="v87-drawer-panel">' +
        '<div id="v87DrawerHead" class="px-4 py-3 border-b border-slate-700 flex items-center justify-between gap-2 bg-slate-900 text-white shrink-0"></div>' +
        '<div id="v87DrawerTabs" class="px-3 py-2 border-b border-slate-200 flex flex-wrap gap-1.5 bg-slate-50 shrink-0"></div>' +
        '<div id="v87DrawerBody" class="flex-1 overflow-y-auto p-4 space-y-3 text-xs"></div>' +
        '<div class="v87-drawer-footer px-4 py-2.5 border-t border-slate-200 flex items-center justify-between gap-2 bg-slate-50 shrink-0">' +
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
        '<div class="text-[10.5px] font-extrabold uppercase tracking-wider text-amber-300">💡 Cẩm nang Ngữ cảnh • Tương tác</div>' +
        '<h3 class="text-sm font-extrabold truncate">' + esc(pb.title) + '</h3>' +
      '</div>' +
      '<button type="button" data-v87-close="1" class="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center font-extrabold text-sm" aria-label="Đóng">✕</button>';

    const tabList = [
      { id: 'steps', label: 'Quy trình' },
      { id: 'matrix', label: 'Phân biệt bẫy' },
      { id: 'traps', label: 'Lỗi Việt & Khung' }
    ];
    if (pb.bandDescriptors) tabList.push({ id: 'rubric', label: 'Band 5.5–8.0' });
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
          (typeof window.renderPlaybookExtrasV88 === 'function' ? window.renderPlaybookExtrasV88(qt) : '') +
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
          ? '<div class="v88-rhythm-box rounded-xl border border-sky-200 dark:border-sky-800 bg-sky-50/70 dark:bg-sky-950/40 p-3 space-y-2">' +
              '<div class="font-extrabold text-sky-950 dark:text-sky-200">🎙️ Minh bạch STT Offline &amp; Luyện Trọng âm / Ngắt nhịp</div>' +
              '<p class="text-[11px] text-slate-700 dark:text-slate-300 leading-relaxed">' + esc(window.SPEAKING_RHYTHM_GUIDE_V87.sttNotice) + '</p>' +
              window.SPEAKING_RHYTHM_GUIDE_V87.samples.map(sm =>
                '<div class="v88-rhythm-card rounded-lg bg-white dark:bg-slate-800 border border-sky-200/80 p-2 space-y-0.5">' +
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


/* ==================== V88.0 GÓI 2: INTERACTIVE PLAYBOOKS (28 QUY TRÌNH) & WEAKNESS LOOP ==================== */
(function () {
  if (window.__V88_PLAYBOOKS_INTERACTIVE__) return;
  window.__V88_PLAYBOOKS_INTERACTIVE__ = true;

  const root = window.IELTS_PLAYBOOKS_V87;
  if (!root || !root.skills) return;

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  // 1. Biên soạn thủ công Đối chiếu 30s (Sai -> Đúng) & Micro-Check cho đủ 22 sub-ID hiện có
  const EXTRAS_22 = {
    'v-core': {
      beforeAfter: {
        bad: 'Học rời: "depend = phụ thuộc" → viết: "It depends your choice."',
        good: 'Học theo cụm: "depend ON sth" → "It depends on your choice."',
        why: 'Gắn giới từ & ví dụ 5–8 từ giúp dùng đúng ngay khi nói/viết mà không phải dịch từng từ.'
      },
      microCheck: {
        q: 'Cách nào giúp chuyển từ Core 800 sang trí nhớ sản sinh nhanh nhất?',
        opts: [
          'Chép lại nghĩa tiếng Việt 10 lần vào vở',
          'Nghe phát âm, nhớ cả cụm giới từ và gõ lại trong ngữ cảnh SRS hôm sau',
          'Đọc lướt danh sách 50 từ mới mỗi tối trước khi ngủ'
        ],
        ans: 1,
        exp: 'Gọi lại từ trong ngữ cảnh (Active Recall + Collocation) tạo dấu vết trí nhớ dài hạn mạnh gấp nhiều lần việc đọc lướt thụ động.'
      }
    },
    'v-awl': {
      beforeAfter: {
        bad: 'Lặp một dạng từ: "The government should analyze the problem. This analyze is important."',
        good: 'Linh hoạt họ từ: "The government should analyze the issue, as such analysis informs policy."',
        why: 'Chủ động đổi động từ ↔ danh từ ↔ tính từ giúp paraphrase tự nhiên và nâng điểm Lexical Resource.'
      },
      microCheck: {
        q: 'Khi học từ AWL "allocate" (phân bổ), bạn nên lưu thêm thông tin nào vào SRS?',
        opts: [
          'Chỉ cần nghĩa tiếng Việt "phân bổ"',
          'Collocation chuẩn ("allocate funding/resources to") và họ từ ("allocation")',
          '3 từ đồng nghĩa C2 hiếm gặp nhất trong từ điển'
        ],
        ans: 1,
        exp: 'Trong IELTS Writing/Speaking, biết ghép đúng cụm "allocate funding to public transit" ăn điểm hơn hẳn biết nghĩa đơn lẻ.'
      }
    },
    'v-register': {
      beforeAfter: {
        bad: 'Nhồi từ C2 sáo rỗng: "Technology is a double-edged sword with a ubiquitous plethora of pros."',
        good: 'Sắc thái chính xác (Band 8.0): "Digital tools expand access to information, yet they also fragment attention."',
        why: 'Giám khảo trừ điểm cliché học thuộc lòng và từ hiếm dùng sai sắc thái; độ chính xác ngữ cảnh mới là chìa khóa Band 7.5–8.5.'
      },
      microCheck: {
        q: 'Câu nào thể hiện sắc thái học thuật (Academic Register) tự nhiên nhất cho Writing Task 2?',
        opts: [
          'Kids nowadays are totally hooked on gadgets.',
          'Prolonged screen exposure can adversely affect adolescents’ sleep quality.',
          'Juveniles are ubiquitously ensnared by digital contraptions.'
        ],
        ans: 1,
        exp: 'Câu B chính xác, tự nhiên và đúng sắc thái học thuật; câu A quá khẩu ngữ (kids, hooked on), câu C gượng gạo vì nhồi từ hiếm.'
      }
    },
    'g-stage0': {
      beforeAfter: {
        bad: 'Dịch từng chữ Việt → Anh: "In my city have many coffee shops very nice."',
        good: 'Khung S–V–O chuẩn: "There are many pleasant coffee shops in my city."',
        why: 'Tiếng Anh luôn cần chủ ngữ giả ("There is/are") và tính từ đứng trước danh từ thay vì dịch nguyên trật tự tiếng Việt.'
      },
      microCheck: {
        q: 'Câu nào đúng cấu trúc S–V–O chuẩn khi diễn đạt "Ở gần nhà tôi có một công viên lớn"?',
        opts: [
          'Near my house has a big park.',
          'There is a large park near my house.',
          'It have a large park near my house.'
        ],
        ans: 1,
        exp: 'Không bao giờ dùng trạng ngữ nơi chốn ("Near my house") làm chủ ngữ cho động từ "have"; hãy dùng "There is/are".'
      }
    },
    'g-complex': {
      beforeAfter: {
        bad: 'Chuỗi câu đơn rời rạc (Band 5.5): "Traffic is bad. People waste time. Air gets polluted."',
        good: 'Câu phức tự nhiên (Band 7.5): "Severe traffic congestion not only wastes commuting time but also worsens urban air quality."',
        why: 'Gộp ý nhân–quả bằng cấu trúc song song hoặc mệnh đề quan hệ giúp mạch văn chặt và đạt tiêu chí đa dạng cấu trúc (GRA).'
      },
      microCheck: {
        q: 'Lỗi phổ biến nhất khi người học Band 6.0 cố viết câu phức là gì?',
        opts: [
          'Viết câu ghép quá dài thiếu liên từ chuẩn (comma splice) hoặc sai hòa hợp chủ–vị',
          'Dùng quá nhiều dấu chấm câu',
          'Không dùng đảo ngữ trong mọi câu'
        ],
        ans: 0,
        exp: 'Band 7.0+ đòi hỏi phần lớn câu sạch lỗi (error-free sentences). Một câu phức sai ngữ pháp kéo tụt điểm hơn câu ghép gọn mà đúng.'
      }
    },
    'g-proof': {
      beforeAfter: {
        bad: 'Chưa soát lỗi cuối giờ: "The number of student have rise sharply since 2015."',
        good: 'Sau 3 phút soát 5 điểm nóng: "The number of students has risen sharply since 2015."',
        why: '"The number of + N số nhiều + V số ít" và phân từ II "risen" là 2 lỗi mất điểm GRA cực phổ biến.'
      },
      microCheck: {
        q: 'Trong 3 phút cuối giờ Writing, thứ tự soát lỗi nào tiết kiệm điểm nhất?',
        opts: [
          'Đổi toàn bộ từ thường sang từ C2 hiếm gặp',
          'Soát theo checklist: Hòa hợp S–V, thì động từ, số ít/nhiều, mạo từ a/an/the và chính tả',
          'Viết thêm 1 đoạn kết bài thứ hai cho dài hơn'
        ],
        ans: 1,
        exp: 'Rà nhanh 5 nhóm lỗi hệ thống giúp tăng mạnh tỷ lệ câu sạch lỗi — yếu tố quyết định ranh giới Band 6.5 lên 7.0+ ở tiêu chí GRA.'
      }
    },
    'l-p1': {
      beforeAfter: {
        bad: 'Nghe thấy số đầu tiên liền chốt: "It’s 15... oh sorry, 50 pounds" → ghi nhầm 15.',
        good: 'Giữ bút đợi hết cụm câu sửa lại (self-correction) → chốt chuẩn "50" và kiểm tra giới hạn từ.',
        why: 'Part 1 thường cài bẫy tự đính chính (sorry, actually, I mean) ở số nhà, giá tiền và ngày tháng.'
      },
      microCheck: {
        q: 'Khi đề ghi "NO MORE THAN TWO WORDS AND/OR A NUMBER", đáp án nào hợp lệ?',
        opts: [
          '"three big suitcases" (3 từ)',
          '"14 Green Street" (1 số + 2 từ)',
          '"on the 14th of May" (5 từ)'
        ],
        ans: 1,
        exp: '"14 Green Street" gồm đúng 1 số và 2 từ, khớp hoàn toàn giới hạn đề bài; vượt dù chỉ 1 từ cũng bị tính 0 điểm.'
      }
    },
    'l-p2': {
      beforeAfter: {
        bad: 'Nghe từ đầu mà chưa định vị "You are here" → lạc hướng ngay từ ngã rẽ đầu tiên.',
        good: 'Trong 30 giây đầu xác định mốc "Main Entrance", hướng Bắc–Nam và đọc tên các phòng đã có sẵn trên bản đồ.',
        why: 'Bản đồ Part 2 luôn dẫn theo mạch không gian liên tục; nắm vững điểm xuất phát giúp bám sát từng cụm "just past / opposite / on your far left".'
      },
      microCheck: {
        q: 'Cụm "just before you reach the bridge, turn right" chỉ vị trí nào?',
        opts: [
          'Đi qua hẳn cây cầu rồi mới rẽ phải',
          'Rẽ phải ngay trước khi tới cây cầu',
          'Rẽ trái ở phía đối diện cây cầu'
        ],
        ans: 1,
        exp: '"Just before you reach X" nghĩa là chưa đi qua X — một trong những bẫy giới từ không gian kinh điển của Map Labelling.'
      }
    },
    'l-p3': {
      beforeAfter: {
        bad: 'Chọn đáp án A vì nghe thấy nguyên cụm từ khóa giống hệt phương án A.',
        good: 'Nghe hết phản hồi của người thứ hai ("That sounds good in theory, though...") để xác định họ có ĐỒNG Ý hay không.',
        why: 'Part 3 kiểm tra thái độ & sự thống nhất của 2 sinh viên; phương án lặp nguyên từ khóa thường là mồi bị bác bỏ ngay sau đó.'
      },
      microCheck: {
        q: 'Khi người nói A đề xuất ý X và người nói B đáp "Fair enough, I hadn’t thought of that", kết luận đúng là gì?',
        opts: [
          'B phản đối hoàn toàn ý X',
          'B chấp nhận / đồng thuận với ý X',
          'Cả hai quyết định bỏ qua chủ đề này'
        ],
        ans: 1,
        exp: '"Fair enough" trong hội thoại học thuật Anh–Úc mang nghĩa thừa nhận hợp lý và đồng ý với lập luận của đối phương.'
      }
    },
    'l-p4': {
      beforeAfter: {
        bad: 'Mải chép câu 32 bị lỡ, mất tập trung và trôi luôn cả câu 33–35.',
        good: 'Bỏ qua câu lỡ ngay lập tức, nhìn tiêu đề phụ (subheading) tiếp theo và nghe từ báo hiệu chuyển ý ("Turning now to...").',
        why: 'Part 4 đọc một mạch không dừng; các tiêu đề in đậm trên đề bài chính là "phao cứu sinh" để bắt lại nhịp bài giảng.'
      },
      microCheck: {
        q: 'Trước khi audio Part 4 chạy, việc quan trọng nhất cần làm với mỗi chỗ trống là gì?',
        opts: [
          'Đoán trước từ loại (danh từ số ít/nhiều, tính từ, động từ) và gạch từ neo ngay trước/sau chỗ trống',
          'Dịch toàn bộ bài nghe sang tiếng Việt',
          'Đọc ngược từ câu 40 lên câu 31'
        ],
        ans: 0,
        exp: 'Dự đoán trước từ loại giúp tai tự động lọc đúng từ cần điền (ví dụ có "a/an" thì chắc chắn là danh từ số ít đếm được).'
      }
    },
    'r-tfng': {
      beforeAfter: {
        bad: 'Thấy câu đề hợp lý ngoài đời thực (hoặc không có trong bài) liền chọn TRUE hoặc FALSE theo suy đoán.',
        good: 'Đối chiếu đúng 1 câu bằng chứng: Khớp nghĩa = TRUE; Trái ngược trực tiếp = FALSE; Không đủ dữ kiện so sánh = NOT GIVEN.',
        why: 'Lỗi lớn nhất của TFNG là suy diễn bằng kiến thức nền; chỉ chọn FALSE khi có thể chỉ ra chính xác vế phủ định trong bài đọc.'
      },
      microCheck: {
        q: 'Bài đọc ghi: "The museum opened in 1920 and attracted local visitors." Câu hỏi: "The museum was the most popular attraction in the city." Đáp án đúng là:',
        opts: ['TRUE', 'FALSE', 'NOT GIVEN'],
        ans: 2,
        exp: 'Bài đọc chỉ nói bảo tàng thu hút khách địa phương, hoàn toàn không có thông tin so sánh nhất ("most popular") → NOT GIVEN.'
      }
    },
    'r-headings': {
      beforeAfter: {
        bad: 'Thấy một từ trùng ở câu đầu đoạn văn liền chọn tiêu đề đó (word-spotting).',
        good: 'Đọc câu chủ đề + câu chuyển hướng ("However/Yet") + câu chốt để tóm ý chính toàn đoạn rồi mới đối chiếu danh sách tiêu đề.',
        why: 'Tiêu đề đúng phải bao quát ý chính cả đoạn, không phải một ví dụ nhỏ xuất hiện thoáng qua.'
      },
      microCheck: {
        q: 'Khi một đoạn văn mở đầu bằng quan điểm cũ nhưng từ câu 2 dùng "However, recent evidence contradicts this...", ý chính nằm ở đâu?',
        opts: [
          'Ở câu đầu tiên (quan điểm cũ)',
          'Ở phần sau "However" (bằng chứng phản bác mới)',
          'Ở tên tác giả được nhắc trong ví dụ'
        ],
        ans: 1,
        exp: 'Cấu trúc "Quan điểm cũ → However → Luận điểm thật" cực kỳ phổ biến trong IELTS Reading; tiêu đề luôn bám theo vế sau từ chuyển hướng.'
      }
    },
    'r-matchinfo': {
      beforeAfter: {
        bad: 'Làm Matching Information đầu tiên nên phải đọc đi đọc lại cả bài đọc mất 15 phút.',
        good: 'Làm dạng câu theo thứ tự (TFNG/Completion) trước để nắm bản đồ đoạn A–G, rồi mới quay lại giải Matching Information cực nhanh.',
        why: 'Matching Information KHÔNG theo thứ tự bài đọc; để cuối cùng giúp bạn đã nhớ sẵn đoạn nào nói về chủ đề gì.'
      },
      microCheck: {
        q: 'Vì sao nên làm Matching Information SAU các dạng câu hỏi có thứ tự (như TFNG, Summary)?',
        opts: [
          'Vì Matching Information luôn nằm ở đoạn A',
          'Vì lúc đó bạn đã nắm sơ đồ nội dung từng đoạn A–G, giảm một nửa thời gian tìm kiếm',
          'Vì Matching Information ít điểm hơn các câu khác'
        ],
        ans: 1,
        exp: 'Mỗi câu Reading đều có giá trị 1 điểm như nhau; xếp Matching Information sau giúp tận dụng trí nhớ bản đồ đoạn văn.'
      }
    },
    'r-matchfeat': {
      beforeAfter: {
        bad: 'Đọc cả bài từ đầu đến cuối để tìm ý của từng câu hỏi.',
        good: 'Scan và khoanh toàn bộ vị trí xuất hiện của các tên riêng (nhà nghiên cứu/mốc năm) trước, sau đó đọc kỹ vùng xung quanh từng tên.',
        why: 'Tên riêng viết hoa không thể bị paraphrase nên scan cực nhanh, khoanh vùng chính xác nơi chứa đáp án.'
      },
      microCheck: {
        q: 'Một nhà nghiên cứu (ví dụ "Dr. Patel") có thể xuất hiện ở nhiều đoạn khác nhau trong bài. Bạn nên làm gì?',
        opts: [
          'Chỉ đọc lần xuất hiện đầu tiên của tên đó',
          'Đánh dấu tất cả vị trí tên đó xuất hiện (kể cả đại từ thay thế "he/she/the team") trước khi chốt',
          'Bỏ qua tên đó và đoán bằng loại trừ'
        ],
        ans: 1,
        exp: 'Đáp án thường nằm ở lần xuất hiện thứ 2 hoặc câu kế tiếp dùng đại từ thay thế; bỏ sót lần xuất hiện sau rất dễ chọn nhầm.'
      }
    },
    'r-summary': {
      beforeAfter: {
        bad: 'Điền đại một danh từ xuất hiện gần từ khóa mà không kiểm tra ngữ pháp câu tóm tắt.',
        good: 'Xác định chỗ trống cần danh từ/động từ/tính từ, tìm đoạn tương ứng rồi kiểm tra lại câu sau khi điền xem có trơn ngữ pháp không.',
        why: 'Đáp án Summary Completion phải vừa đúng nghĩa, vừa khớp ngữ pháp và đúng giới hạn số từ (ONE WORD ONLY / Word Bank).'
      },
      microCheck: {
        q: 'Trong câu tóm tắt: "The system relies on _____ to prevent overheating." Trước khi tìm trong bài, bạn dự đoán từ loại nào?',
        opts: ['Một trạng từ (adverb)', 'Một danh từ hoặc cụm danh từ (noun/noun phrase)', 'Một động từ nguyên mẫu'],
        ans: 1,
        exp: 'Sau giới từ "on" phải là danh từ / V-ing; xác định trước từ loại giúp loại ngay 70% phương án nhiễu trong Word Bank.'
      }
    },
    'w-t1-chart': {
      beforeAfter: {
        bad: 'Band 5.5 (chép số liệu rời rạc, thiếu Overview): "In 2000 A was 10%. In 2005 A was 20%. In 2010 A was 35%..."',
        good: 'Band 7.5 (Overview rõ xu hướng + nhóm số liệu): "Overall, A rose steadily to overtake B, while C remained the lowest throughout."',
        why: 'Thiếu đoạn Overview rõ xu hướng chính/so sánh nổi bật sẽ bị chặn trần Task Achievement ở Band 5.0–5.5.'
      },
      microCheck: {
        q: 'Đoạn Overview trong Writing Task 1 KHÔNG nên chứa yếu tố nào?',
        opts: [
          'Xu hướng tăng/giảm chủ đạo của biểu đồ',
          'Nhóm cao nhất / thấp nhất nổi bật',
          'Chi tiết số liệu phần trăm cụ thể của từng năm lẻ'
        ],
        ans: 2,
        exp: 'Overview chỉ khái quát bức tranh lớn (xu hướng chính, điểm nổi bật); số liệu chi tiết dành cho 2 đoạn Body.'
      }
    },
    'w-t1-map-proc': {
      beforeAfter: {
        bad: 'Dùng thì chủ động đơn điệu cho Process: "Workers wash the bottles. Then workers crush them."',
        good: 'Kết hợp bị động + từ nối trình tự (Band 7.5): "Once washed and sorted, the bottles are crushed into fine flakes before being melted."',
        why: 'Quy trình nhân tạo (man-made process) cần thể bị động hiện tại đơn + phân từ rút gọn để đạt điểm GRA cao.'
      },
      microCheck: {
        q: 'Khi miêu tả Bản đồ (Map) so sánh năm 1995 và năm 2025 (hiện tại/quá khứ), nên chia cặp thì nào cho chuẩn?',
        opts: [
          'Quá khứ đơn (cho 1995) + Hiện tại đơn / Hiện tại hoàn thành bị động (cho sự thay đổi tới 2025)',
          'Tương lai đơn cho cả hai bản đồ',
          'Hiện tại tiếp diễn cho toàn bài'
        ],
        ans: 0,
        exp: 'Dùng quá khứ đơn tả trạng thái cũ (1995) và hiện tại hoàn thành bị động ("has been replaced by") để nhấn mạnh sự biến đổi.'
      }
    },
    'w-t2-opinion': {
      beforeAfter: {
        bad: 'Lập trường mờ nhạt: "This issue has both advantages and disadvantages, so it depends on each person."',
        good: 'Lập trường nhất quán từ Mở đến Kết: "While free transit strains municipal budgets, I firmly believe its environmental gains outweigh the cost."',
        why: 'Đề Opinion ("To what extent do you agree or disagree?") yêu cầu lập trường xuyên suốt; kết luận nước đôi sẽ bị kéo tụt Task Response.'
      },
      microCheck: {
        q: 'Với đề "Discuss both views and give your own opinion", cấu trúc nào an toàn nhất cho Band 7.0+?',
        opts: [
          'Chỉ viết về quan điểm mình đồng ý để bài sâu hơn',
          'Body 1 phân tích khách quan vế 1, Body 2 phân tích vế 2 (nêu rõ vì sao mình nghiêng về vế này) và chốt nhất quán ở Mở/Kết',
          'Chỉ nêu ý kiến cá nhân ở câu cuối cùng của Kết bài'
        ],
        ans: 1,
        exp: 'Phải phát triển đầy đủ cả 2 vế VÀ thể hiện rõ lập trường cá nhân xuyên suốt (không giấu đến tận kết bài).'
      }
    },
    'w-t2-prob': {
      beforeAfter: {
        bad: 'Liệt kê 4 giải pháp chung chung trong 1 đoạn ("Government should raise awareness, make laws, give money...").',
        good: 'Chọn 2 giải pháp gắn trực tiếp với nguyên nhân đã nêu ở Body 1, giải thích cơ chế tác động (PEEL) và ví dụ cụ thể.',
        why: 'Band 7.5+ ưu tiên 2 ý phát triển sâu, có cơ chế nhân–quả rõ ràng hơn là liệt kê 4–5 ý nông như gạch đầu dòng.'
      },
      microCheck: {
        q: 'Nguyên tắc vàng để đoạn Solutions (Body 2) đạt Task Response ≥ 7.0 là gì?',
        opts: [
          'Càng liệt kê nhiều giải pháp càng tốt (4–5 ý/đoạn)',
          'Mỗi giải pháp phải trả lời trực tiếp cho nguyên nhân đã nêu ở Body 1 và chỉ rõ cách thực thi',
          'Viết ngắn hơn Body 1 một nửa để tiết kiệm thời gian'
        ],
        ans: 1,
        exp: 'Sự tương ứng 1–1 giữa Nguyên nhân (Body 1) và Giải pháp (Body 2) tạo độ mạch lạc rất cao cho bài Problem–Solution.'
      }
    },
    's-p1': {
      beforeAfter: {
        bad: 'Trả lời cụt 1 câu: "Yes, I like reading books because it is interesting."',
        good: 'Trả lời tự nhiên 3 câu: "Definitely—I usually read for twenty minutes before bed. Lately I’ve been into biographies because they help me unwind without looking at a screen."',
        why: 'Công thức Trả lời thẳng → Chi tiết/Tần suất → Lý do cụ thể (15–25 giây) vừa tự nhiên vừa khoe được thì và từ vựng.'
      },
      microCheck: {
        q: 'Độ dài lý tưởng cho mỗi câu trả lời Speaking Part 1 là bao nhiêu?',
        opts: [
          '1 câu ngắn khoảng 5 giây để giám khảo hỏi được nhiều hơn',
          '2–4 câu tự nhiên (khoảng 15–25 giây), đủ ý trực tiếp + 1 chi tiết mở rộng',
          'Độc thoại liên tục hơn 1 phút như Part 2'
        ],
        ans: 1,
        exp: 'Part 1 là hội thoại khởi động tự nhiên; quá ngắn sẽ thiếu dữ liệu chấm điểm, còn quá dài dễ bị giám khảo ngắt lời.'
      }
    },
    's-p2': {
      beforeAfter: {
        bad: 'Chỉ đọc lướt 4 gạch đầu dòng trong 50 giây rồi im lặng nhìn giám khảo.',
        good: 'Chia mạch 3 hồi (Bối cảnh quá khứ 30s → Chi tiết cốt lõi 50s → Cảm xúc & tác động hiện tại 30s) để nói mượt 1,5–2 phút.',
        why: 'Cấu trúc 3 hồi giúp bạn tự động dùng đa dạng thì (Quá khứ – Hiện tại – Điều kiện) và không bao giờ bí ý giữa chừng.'
      },
      microCheck: {
        q: 'Trong 1 phút chuẩn bị Part 2 (Cue Card), cách ghi chú nào hiệu quả nhất?',
        opts: [
          'Viết thành từng câu văn hoàn chỉnh rồi đọc lại',
          'Chỉ ghi 6–8 từ khóa neo theo 3 hồi (Bối cảnh – Chi tiết – Cảm xúc/Bài học) và 2–3 cụm từ đắt',
          'Không ghi gì cả để nói tự nhiên'
        ],
        ans: 1,
        exp: 'Ghi từ khóa neo giúp giữ giao tiếp mắt và giọng nói tự nhiên, đồng thời đảm bảo đủ ý để nói trọn vẹn 1,5–2 phút.'
      }
    },
    's-p3': {
      beforeAfter: {
        bad: 'Kể chuyện cá nhân như Part 1: "In my family, my dad always cooks dinner because he likes it."',
        good: 'Khái quát xã hội theo P–R–E–N: "Broadly speaking, younger couples tend to share chores more equally, largely because both partners work full-time..."',
        why: 'Part 3 kiểm tra khả năng thảo luận trừu tượng ở tầm xã hội/thế hệ; cần tránh sa đà vào câu chuyện cá nhân nhỏ lẻ.'
      },
      microCheck: {
        q: 'Trong khung P–R–E–N cho Speaking Part 3, chữ "N" (Nuance — Sắc thái/Điều kiện) giúp ăn điểm ở tiêu chí nào?',
        opts: [
          'Giúp kéo dài thời gian bằng cách lặp lại ý cũ',
          'Thể hiện tư duy phản biện, ngôn ngữ nhượng bộ ("That said, it depends on...") nâng điểm FC và GRA lên 7.5–8.0',
          'Giúp tránh phải trả lời trực tiếp câu hỏi của giám khảo'
        ],
        ans: 1,
        exp: 'Thêm một vế nhượng bộ/điều kiện ở cuối câu trả lời cho thấy khả năng phát triển chủ đề sâu và sử dụng câu phức tự nhiên.'
      }
    }
  };

  // Gắn EXTRAS_22 vào đúng từng questionType trong 6 mảng hiện có
  Object.values(root.skills).forEach(sk => {
    (sk.questionTypes || []).forEach(qt => {
      if (EXTRAS_22[qt.id]) {
        qt.beforeAfter = EXTRAS_22[qt.id].beforeAfter;
        qt.microCheck = EXTRAS_22[qt.id].microCheck;
      }
    });
  });

  // 2. Bổ sung 2 Playbook mới biên soạn thủ công: Tiền IELTS (preielts) & Phòng thi CD-IELTS (exam)
  root.skills.preielts = {
    key: 'preielts',
    title: 'Playbook Tiền IELTS & Mất gốc (A0 → B1)',
    subtitle: 'Trị lỗi phát âm người Việt, quy trình Micro-Dictation 4 bước và chốt cổng Core 400 / B1 Gate',
    tierFocus: {
      foundation: 'Đây là kim chỉ nam trực tiếp cho Tầng 1: học đồng bộ Âm – Từ – Nghe – Câu trong 4 Cụm Xoắn ốc, tuyệt đối không nhảy cóc sang giải đề Academic.',
      bridge: 'Dùng để vá nhanh lỗi âm cuối, nối âm cơ bản hoặc khoảng trống Core 400 nếu Listening vẫn dưới 5.5.',
      full: 'Tham khảo nhanh phần lỗi phát âm người Việt (/θ-ð/, âm cuối -s/-ed) để làm sạch tiêu chí Pronunciation.'
    },
    questionTypes: [
      {
        id: 'pre-phonics',
        name: 'Phonics & Trị 5 lỗi âm cuối người Việt (/s-z/, /t-d/, /θ-ð/, /tʃ-ʃ/)',
        minTier: 'foundation',
        steps: [
          'Luyện theo cặp tối thiểu (Minimal Pairs: ship/sheep, think/sink, back/bag) — nghe 2 lượt trước khi nhại lại.',
          'Ghi âm 5 từ có âm đuôi rõ (/k, t, s, d, z/) rồi nghe lại để kiểm tra xem mình có vô thức nuốt âm cuối không.',
          'Đặt tay lên cổ họng để phân biệt âm hữu thanh (rung: /z, d, v, ð/) và vô thanh (chỉ ra hơi: /s, t, f, θ/).'
        ],
        beforeAfter: {
          bad: 'Đọc nuốt âm cuối: "five rice" nghe thành "fai rai", "think" đọc thành "thinh".',
          good: 'Bật nhẹ âm đuôi đúng vị trí lưỡi: /faɪv/ (răng trên chạm môi dưới) và /θɪŋk/ (đầu lưỡi giữa hai răng + bật /k/).',
          why: 'Sửa đúng âm gốc ngay từ A0 giúp tai tự nghe ra được âm cuối khi làm Listening và tránh mất điểm Pronunciation về sau.'
        },
        microCheck: {
          q: 'Vì sao người Việt mất gốc thường nghe không ra các từ đơn giản trong câu tiếng Anh tự nhiên?',
          opts: [
            'Vì vốn từ C1 chưa đủ nhiều',
            'Vì trong đầu lưu sai âm phát âm (thiếu âm cuối, sai trọng âm) nên não không khớp được với âm thanh bản xứ',
            'Vì chưa học thuộc 12 thì ngữ pháp'
          ],
          ans: 1,
          exp: 'Nghe và Phát âm là hai mặt của cùng một kỹ năng; chuẩn hóa 44 âm IPA & trọng âm sớm giúp tốc độ tiến bộ Listening tăng gấp đôi.'
        }
      },
      {
        id: 'pre-dictation',
        name: 'Quy trình 4 bước Micro-Dictation A0–A2 không lệ thuộc Transcript',
        minTier: 'foundation',
        steps: [
          'Lượt 1 (Không nhìn chữ): Nghe trọn câu ở tốc độ 0.85x–1.0x để nắm ý tổng thể.',
          'Lượt 2–3: Nghe lại và gõ toàn bộ những từ bắt được; chỗ không nghe ra để dấu gạch ngang thay vì mở đáp án ngay.',
          'Lượt 4: Đối chiếu đáp án, khoanh đúng 1–2 chỗ bị trượt (thường là nối âm hoặc từ chức năng a/the/to/of) rồi đọc to lại theo audio.'
        ],
        beforeAfter: {
          bad: 'Mở sẵn transcript đọc theo audio ngay từ đầu → tưởng mình hiểu nhưng tắt chữ đi lại không nghe được.',
          good: 'Ép tai tự giải mã 2–3 lượt rồi mới đối chiếu transcript để phát hiện đúng điểm mù âm thanh của bản thân.',
          why: 'Chính khoảnh khắc phát hiện "à, cụm *want to* họ đọc nối thành *wanna*" mới giúp não nâng cấp khả năng nghe thật.'
        },
        microCheck: {
          q: 'Khi chép chính tả gặp 1 từ nghe 3 lần vẫn không ra, bước xử lý đúng nhất là gì?',
          opts: [
            'Nghe lặp lại 20 lần cho tới khi đoán ra',
            'Mở đối chiếu, xem nguyên nhân (từ mới hay nối âm), đọc to lại cụm đó theo audio rồi chuyển câu tiếp theo',
            'Bỏ luôn bài Dictation chuyển sang học Reading'
          ],
          ans: 1,
          exp: 'Quá 3 lượt mà không nhận ra nghĩa là từ đó nằm ngoài kho âm thanh hiện tại — đối chiếu nhanh và nhại lại là cách nạp mới hiệu quả nhất.'
        }
      },
      {
        id: 'pre-core400',
        name: 'Chốt mốc Core 400 & Khung câu S–V–O sạch lỗi trước khi lên Cầu nối',
        minTier: 'foundation',
        steps: [
          'Học mỗi ngày đúng 10 từ Core 800 theo phiên tập trung (nghe → đọc câu ví dụ → gõ lại vào SRS), chốt mốc 400 từ đầu tiên trong 6–7 tuần.',
          'Mỗi khi học xong 1 chuyên đề Ngữ pháp Chặng 0, tự viết 3 câu ngắn 6–10 từ dùng chính từ Core vừa học.',
          'Chỉ chuyển sang Tầng Cầu nối khi đạt B1 Gate (Graded Readers ≥ 66%, Ngữ pháp Chặng 0 ≥ 80%, Core 400).'
        ],
        beforeAfter: {
          bad: 'Cố học 50 từ/ngày không ôn SRS, sau 1 tuần quên 85% và vẫn không viết nổi 1 câu hoàn chỉnh.',
          good: 'Duy trì đều 10 từ/ngày + ôn SRS đến hạn + ghép ngay thành câu S–V–O ngắn trong Sentence Builder.',
          why: '400 từ cốt lõi kết hợp khung câu S–V–O sạch lỗi đã đủ phủ hơn 70% giao tiếp và bài đọc trình độ A2–B1.'
        },
        microCheck: {
          q: 'Tốc độ nạp từ Core 800 bền vững nhất cho người mất gốc bận rộn là bao nhiêu?',
          opts: [
            '50 từ mới/ngày để xong trong 16 ngày',
            '8–12 từ mới/ngày kèm ôn SRS đều đặn và đặt câu ngắn',
            'Chỉ học từ khi nào rảnh cuối tuần'
          ],
          ans: 1,
          exp: 'Đều đặn 10 từ/ngày giữ tải ôn SRS trong ngưỡng dễ chịu (10–15 phút/ngày), tránh dồn ứ gây bỏ cuộc.'
        }
      }
    ],
    decisionMatrix: [
      {
        pair: 'Học Xoắn ốc (Spiral) vs. Học Tuyến tính cứng (Linear)',
        left: 'Kết hợp song song Âm – Từ – Nghe – Đọc ngắn – Nói A0 ngay từ tuần đầu theo 4 cụm.',
        right: 'Cày hết 100% Phonics/Ngữ pháp trong nhiều tuần mới được nghe/nói → dễ chán và thiếu phản xạ.',
        example: 'Tuần 1: 10 bài Phonics + 100 từ Core + 15 câu Dictation + 3 bài Nói A0 giúp thấy tiến bộ thực ngay lập tức.'
      }
    ],
    vnTraps: [
      { wrong: 'Nhảy thẳng sang giải đề Cambridge khi chưa có Core 400 và khung câu S–V–O.', right: 'Đi qua 4 Cụm Xoắn ốc (A0 → B1) với cổng 75–80% rồi mới vào Cầu nối.', why: 'Giải đề quá sớm khi nền từ/âm rỗng chỉ tạo cảm giác đoán mò và kẹt cứng ở Band 4.0–4.5.' }
    ],
    templates: [
      { name: 'Công thức phiên học 45 phút cho người mất gốc', body: '10\' Ôn SRS Core 800 → 15\' Phonics/IPA hoặc Micro-Dictation → 10\' Graded Reader / Ngữ pháp Chặng 0 → 10\' Đọc to & ghi âm 1 bài Nói A0–A2.' }
    ]
  };

  root.skills.exam = {
    key: 'exam',
    title: 'Playbook Chiến thuật Phòng thi CD-IELTS 180 phút',
    subtitle: 'Quản lý thời gian 3 kỹ năng liên tục, tận dụng công cụ máy tính và quy trình cấp cứu khi gặp sự cố',
    tierFocus: {
      foundation: 'Đọc lướt để biết trước cấu trúc phòng thi máy tính; chưa cần áp dụng bấm giờ 180 phút ở Tầng 1.',
      bridge: 'Áp dụng từ Mock 1–3: làm quen nhịp chia thời gian Reading 17–20–23 phút và tắt spellcheck khi gõ Writing.',
      full: 'Thực hành nghiêm ngặt 100% quy trình này trong Mock 4–12 buổi sáng ở chế độ Toàn màn hình.'
    },
    questionTypes: [
      {
        id: 'ex-pacing',
        name: 'Phân bổ 180 phút thực chiến (L 30\'+2\' • R 17\'/20\'/23\' • W 20\'/40\')',
        minTier: 'bridge',
        steps: [
          'Listening CD-IELTS chỉ có 2 phút kiểm tra cuối giờ (không phải 10 phút như thi giấy): gõ thẳng đáp án vào ô ngay khi nghe.',
          'Reading chia cứng 17 phút (Passage 1) – 20 phút (Passage 2) – 23 phút (Passage 3); hết mốc là đánh cờ Review và chuyển bài, không sa lầy 1 câu khó.',
          'Writing luôn giữ cứng 5 phút lập dàn ý + 3 phút cuối giờ soát lỗi; không bao giờ để Task 1 lấn quá phút thứ 22 làm hụt thời gian Task 2 (chiếm 2/3 số điểm).'
        ],
        beforeAfter: {
          bad: 'Dành 30 phút cho Writing Task 1 rồi cuống cuồng viết Task 2 trong 25 phút, bỏ dở kết bài.',
          good: 'Dừng Task 1 đúng phút thứ 20 (đủ 160–180 từ + Overview rõ), dành trọn 40 phút cho Task 2 (265–290 từ + 3 phút soát lỗi).',
          why: 'Task 2 chiếm gấp đôi trọng số Task 1; bỏ dở Task 2 hoặc thiếu kết bài gây thiệt hại điểm nặng hơn rất nhiều.'
        },
        microCheck: {
          q: 'Trên kỳ thi IELTS trên máy tính (CD-IELTS), bạn có bao nhiêu thời gian kiểm tra đáp án sau khi audio Listening kết thúc?',
          opts: ['10 phút như thi giấy', 'Chỉ khoảng 2 phút', 'Không có giây nào, nộp bài ngay lập tức'],
          ans: 1,
          exp: 'CD-IELTS chỉ cho ~2 phút rà chính tả/số ít–nhiều sau khi hết audio; vì vậy phải gõ trực tiếp đáp án vào ô trong lúc nghe.'
        }
      },
      {
        id: 'ex-cdtools',
        name: 'Khai thác công cụ CD-IELTS (Highlight, Note, Flag Review & Không Spellcheck)',
        minTier: 'bridge',
        steps: [
          'Trong Reading, chỉ Highlight 2 thứ: từ khóa định vị (tên riêng, năm, thuật ngữ) và từ chuyển hướng (however, despite, although) — tránh bôi vàng cả đoạn làm rối mắt.',
          'Dùng cờ Review cho câu phân vân quá 45 giây để quay lại sau bằng thanh số câu phía dưới.',
          'Luyện gõ Writing với chế độ tắt tự sửa lỗi chính tả (spellcheck off) giống 100% phần mềm phòng thi thật.'
        ],
        beforeAfter: {
          bad: 'Bôi vàng gần như cả đoạn văn Reading và phụ thuộc gạch đỏ kiểm tra chính tả khi luyện Writing.',
          good: 'Chỉ đánh dấu 2–3 từ neo/đoạn để mắt quét lại trong 2 giây; tự rà chính tả bằng mắt ở 3 phút cuối Writing.',
          why: 'Highlight có kỷ luật biến màn hình 50/50 thành bản đồ trực quan, tiết kiệm 5–7 phút quý giá ở Passage 3.'
        },
        microCheck: {
          q: 'Khi luyện Reading trên máy tính, nguyên tắc Highlight nào giúp tăng tốc tìm bằng chứng tốt nhất?',
          opts: [
            'Bôi vàng toàn bộ những câu có vẻ quan trọng',
            'Chỉ bôi vàng tên riêng, mốc số liệu và từ khóa chuyển hướng lập luận',
            'Không bao giờ dùng Highlight vì tốn thời gian'
          ],
          ans: 1,
          exp: 'Highlight chọn lọc giúp mắt định vị ngay ranh giới ý chính và mốc thông tin mà không gây nhiễu thị giác.'
        }
      },
      {
        id: 'ex-recovery',
        name: 'Quy trình cấp cứu khi "trôi" câu Listening hoặc bí ý Writing phút thứ 10',
        minTier: 'bridge',
        steps: [
          'Nếu bị trôi 1 câu Listening: bỏ ngay câu đó (không hối tiếc), lập tức nhìn câu kế tiếp + tiêu đề mục kế tiếp để bắt lại mạch audio.',
          'Nếu bí ý Writing Task 2: áp dụng trục P–E–S–T (Cá nhân – Kinh tế – Xã hội – Công nghệ/Môi trường) để chọn nhanh 2 góc nhìn đối lập trong 60 giây.',
          'Nếu Speaking Part 2 hết ý ở giây thứ 75: mở rộng bằng 1 câu so sánh quá khứ–hiện tại hoặc 1 câu giả định ("If I had the chance again...").'
        ],
        beforeAfter: {
          bad: 'Hoảng loạn khi lỡ câu 24 Listening → mất tập trung kéo theo sai dây chuyền câu 25–28.',
          good: 'Chấp nhận bỏ 1 câu (vẫn đạt 39/40 = Band 8.5–9.0), giữ bình tĩnh bám ngay câu 25.',
          why: 'Trong IELTS, sai 1–2 câu hầu như không đổi Band, nhưng hoảng loạn dây chuyền mất 5–6 câu sẽ làm rớt 1.0–1.5 Band.'
        },
        microCheck: {
          q: 'Đang làm Listening Part 3 thì bạn nhận ra mình đã bỏ lỡ đáp án câu 23. Hành động đúng nhất ngay giây đó là gì?',
          opts: [
            'Cố nhớ lại câu vừa nghe trong 10 giây xem có đoán ra câu 23 không',
            'Bỏ qua câu 23 ngay lập tức, chuyển mắt sang từ khóa câu 24–25 để bám kịp audio, cuối giờ quay lại đoán hợp lý',
            'Tạm dừng làm bài để ghi chú phàn nàn'
          ],
          ans: 1,
          exp: 'Cắt lỗ ngay lập tức bảo vệ toàn bộ các câu phía sau — kỹ năng tâm lý sống còn giúp giữ vững phong độ Band 7.5–8.5.'
        }
      }
    ],
    decisionMatrix: [
      {
        pair: 'Quản lý thời gian cứng (Time-boxing) vs. Làm xong tuyệt đối từng câu',
        left: 'Chấp nhận đánh cờ bỏ qua 1 câu quá khó sau 45s để ăn trọn 10 câu dễ phía sau.',
        right: 'Cố giải bằng được 1 câu Passage 2 trong 5 phút → thiếu giờ phải đánh lụi cả nửa Passage 3.',
        example: 'Bỏ 1 câu khó ở P2 giúp bạn đủ thời gian ăn thêm 4–5 câu đúng ở P3.'
      }
    ],
    vnTraps: [
      { wrong: 'Luyện đề rời từng kỹ năng nhưng chưa bao giờ ngồi liền 2 tiếng 40 phút trước ngày thi.', right: 'Thi tối thiểu 3–4 buổi Full Mock (L→R→W liền mạch) vào khung giờ 9h sáng trước kỳ thi 3 tuần.', why: 'Sức bền tập trung ở giờ thứ 3 (Writing Task 2) chỉ có được nhờ rèn luyện thể lực trí não trước đó.' }
    ],
    templates: [
      { name: 'Checklist 5 phút trước khi bấm Start phòng thi', body: '1) Kiểm tra tai nghe & âm lượng chuẩn • 2) Đặt nhịp thở chậm 4–4–4 • 3) Nhớ mốc Reading 17–20–23 phút • 4) Nhớ 2 phút rà Listening cuối giờ • 5) Nhớ 5\' lập dàn ý + 3\' soát lỗi Writing.' }
    ]
  };

  // ==================== V90.1: PLAYBOOK MASTERY PERSISTENCE & 1-CLICK DRILL DEEP-LINKS ====================
  const LS_PB_MASTERY_V90 = 'ielts_pb_mastery_v90';

  function getAllPlaybookIdsV90() {
    const ids = [];
    Object.values(root.skills || {}).forEach(sk => {
      (sk && sk.questionTypes || []).forEach(qt => {
        if (qt && qt.id) ids.push(qt.id);
      });
    });
    return ids;
  }

  window.getPlaybookMasteryV90 = function () {
    const allIds = getAllPlaybookIdsV90();
    const map = {};
    try {
      const raw = localStorage.getItem(LS_PB_MASTERY_V90);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') Object.assign(map, parsed);
      }
    } catch (e) {}
    if (window.appState && window.appState.playbookMasteryV90 && typeof window.appState.playbookMasteryV90 === 'object') {
      Object.assign(map, window.appState.playbookMasteryV90);
    }
    const doneCount = allIds.filter(id => map[id] && map[id].ok).length;
    const totalCount = allIds.length || 28;
    const pct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;
    return { map, doneCount, totalCount, pct };
  };

  function markPlaybookMasteredV90(qtId) {
    if (!qtId) return { firstTime: false, stats: window.getPlaybookMasteryV90() };
    const cur = window.getPlaybookMasteryV90();
    const firstTime = !(cur.map[qtId] && cur.map[qtId].ok);
    const entry = { ok: true, at: Date.now() };
    cur.map[qtId] = entry;
    try { localStorage.setItem(LS_PB_MASTERY_V90, JSON.stringify(cur.map)); } catch (e) {}
    if (window.appState && typeof window.appState === 'object') {
      if (!window.appState.playbookMasteryV90 || typeof window.appState.playbookMasteryV90 !== 'object') {
        window.appState.playbookMasteryV90 = {};
      }
      Object.assign(window.appState.playbookMasteryV90, cur.map);
      if (firstTime) {
        if (typeof window.awardDailyXp === 'function') {
          try { window.awardDailyXp(5); } catch (e) {}
        } else {
          window.appState.xp = (Number(window.appState.xp) || 0) + 5;
        }
      }
      if (typeof window.saveState === 'function') {
        try { window.saveState({ silentSync: !firstTime }); } catch (e) {}
      } else if (typeof window.saveProgress === 'function') {
        try { window.saveProgress(); } catch (e) {}
      }
    }
    const stats = window.getPlaybookMasteryV90();
    // Cập nhật trực tiếp thanh tiến độ Chương 03 (0 MutationObserver)
    const strip = document.getElementById('v90PbMasteryStrip');
    if (strip) {
      const cntEl = strip.querySelector('[data-v90-pb-count]');
      const pctEl = strip.querySelector('[data-v90-pb-pct]');
      const barEl = strip.querySelector('[data-v90-pb-bar]');
      if (cntEl) cntEl.textContent = stats.doneCount + '/' + stats.totalCount;
      if (pctEl) pctEl.textContent = stats.pct + '%';
      if (barEl) barEl.style.width = stats.pct + '%';
    }
    return { firstTime, stats };
  }

  const PB_DRILL_MAP_V90 = {
    'v-core': { label: 'Luyện 10 từ Core 800 →', tab: 'vocab', fn: () => { document.getElementById('vocabModeCore800Btn')?.click(); } },
    'v-awl': { label: 'Mở kho Bridge & AWL →', tab: 'vocab', minBridge: true, fn: () => { document.getElementById('vocabModeBridgeBtn')?.click(); } },
    'v-register': { label: 'Luyện Register & Paraphrase →', tab: 'vocab', minBridge: true, fn: () => { document.getElementById('vocabModeDrillBtn')?.click(); } },
    'g-stage0': { label: 'Luyện Ngữ pháp Chặng 0 →', tab: 'grammar', fn: () => { document.getElementById('gramModeStudyBtn')?.click(); } },
    'g-complex': { label: 'Mở Upgrade Lab câu phức →', tab: 'grammar', minBridge: true, fn: () => { document.querySelector('#gramModeUpgradeBtn, [data-gmode="upgrade"]')?.click(); } },
    'g-proof': { label: 'Mở phòng Soát lỗi 3 phút →', tab: 'grammar', minBridge: true, fn: () => { document.querySelector('#gramModeProofBtn, [data-gmode="proof"]')?.click(); } },
    'l-p1': { label: 'Luyện Listening Part 1 →', tab: 'listening', listenPart: 1 },
    'l-p2': { label: 'Luyện Listening Map (Part 2) →', tab: 'listening', listenPart: 2 },
    'l-p3': { label: 'Luyện Listening Part 3 →', tab: 'listening', listenPart: 3, minBridge: true },
    'l-p4': { label: 'Luyện Listening Lecture (Part 4) →', tab: 'listening', listenPart: 4, minBridge: true },
    'r-tfng': { label: 'Luyện ngay bài TFNG / YNNG →', tab: 'reading', readFilter: 'q-tfng', minBridge: true },
    'r-headings': { label: 'Luyện ngay Matching Headings →', tab: 'reading', readFilter: 'q-headings', minBridge: true },
    'r-matchinfo': { label: 'Luyện ngay Matching Info / MCQ →', tab: 'reading', readFilter: 'q-matchinfo', minBridge: true },
    'r-matchfeat': { label: 'Luyện ngay Features / Endings →', tab: 'reading', readFilter: 'q-endings', minBridge: true },
    'r-summary': { label: 'Luyện ngay Summary / Diagram →', tab: 'reading', readFilter: 'q-fill', minBridge: true },
    'w-t1-chart': { label: 'Mở đề Writing Task 1 Biểu đồ →', tab: 'writing', writeTask: 1, minBridge: true },
    'w-t1-map-proc': { label: 'Mở đề Task 1 Map & Process →', tab: 'writing', writeTask: 1, minBridge: true },
    'w-t2-opinion': { label: 'Mở đề Writing Task 2 Opinion →', tab: 'writing', writeTask: 2, minBridge: true },
    'w-t2-prob': { label: 'Mở đề Task 2 Problem–Solution →', tab: 'writing', writeTask: 2, minBridge: true },
    's-p1': { label: 'Luyện Speaking Part 1 →', tab: 'speaking', speakPart: 1, minBridge: true },
    's-p2': { label: 'Luyện Cue Card Part 2 →', tab: 'speaking', speakPart: 2, minBridge: true },
    's-p3': { label: 'Luyện Speaking Part 3 →', tab: 'speaking', speakPart: 3, minBridge: true },
    'pre-phonics': { label: 'Mở phòng Phonics 30 bài →', custom: () => { if (window.PreIeltsBridgeV70?.open) window.PreIeltsBridgeV70.open('phonics'); else if (typeof window.switchTab === 'function') window.switchTab('dashboard'); } },
    'pre-dictation': { label: 'Mở Micro-Dictation A0–A2 →', custom: () => { if (typeof window.openPreIeltsHubV66 === 'function') window.openPreIeltsHubV66('dictation', { level: 1 }); else if (typeof window.switchTab === 'function') window.switchTab('listening'); } },
    'pre-core400': { label: 'Học Core 800 (Mốc 400 từ) →', tab: 'vocab', fn: () => { document.getElementById('vocabModeCore800Btn')?.click(); } },
    'ex-pacing': { label: 'Vào phòng Thi thử CD-IELTS →', tab: 'mocktest', minBridge: true },
    'ex-cdtools': { label: 'Thực hành công cụ CD-IELTS →', tab: 'reading', readFilter: 'all', minBridge: true },
    'ex-recovery': { label: 'Luyện Listening thực chiến →', tab: 'listening', listenPart: 3, minBridge: true }
  };

  // ==================== V90.24 (Phase 3): Live Practice Status & Return-to-Handbook Pill ====================
  window.getPlaybookPracticeStatusV91 = function (qtId) {
    const s = (window.appState && typeof window.appState === 'object') ? window.appState : {};
    const mStats = window.getPlaybookMasteryV90();
    const mastered = Boolean(mStats.map[qtId] && mStats.map[qtId].ok);
    const objCnt = (o) => (o && typeof o === 'object') ? Object.keys(o).length : 0;
    const arrCnt = (a) => Array.isArray(a) ? a.length : 0;
    const countListenPart = (partNum) => {
      const scores = (s.listeningScores && typeof s.listeningScores === 'object') ? s.listeningScores : {};
      const rx = new RegExp('(^|[-_])(s|p|part|sec)' + partNum + '(?![0-9])', 'i');
      const exList = Array.isArray(window.LISTENING_EXERCISES) ? window.LISTENING_EXERCISES : [];
      const exMap = Object.create(null);
      for (const ex of exList) { if (ex && ex.id) exMap[ex.id] = ex; }
      return Object.keys(scores).filter(k => {
        if (rx.test(String(k))) return true;
        const ex = exMap[k];
        if (!ex) return false;
        const pStr = String(ex.part || ex.section || ex.title || '');
        if (partNum === 1 && /^l-b1-/.test(String(k))) return true;
        return new RegExp('(Section|Part)\s*' + partNum + '\b', 'i').test(pStr);
      }).length;
    };
    const countVocab = (mode) => {
      const srs = (s.vocabSrs && typeof s.vocabSrs === 'object') ? s.vocabSrs : {};
      const entries = Object.entries(srs).filter(([, v]) => v && typeof v === 'object' && (Number(v.reps || 0) >= 1 || Number(v.interval || 0) >= 1));
      if (mode === 'core') return entries.filter(([k]) => /^c0-/.test(k)).length;
      if (mode === 'adv') return entries.filter(([k]) => !/^c0-/.test(k)).length;
      return entries.length;
    };
    const countReadingByType = (qtKey) => {
      const scores = (s.readingScores && typeof s.readingScores === 'object') ? s.readingScores : {};
      const doneIds = Object.keys(scores);
      if (qtKey === 'all') return doneIds.length + objCnt(s.v757ReadDrills);
      const passages = Array.isArray(window.READING_PASSAGES) ? window.READING_PASSAGES : [];
      if (!passages.length) return doneIds.length;
      const pMap = Object.create(null);
      for (const p of passages) { if (p && p.id) pMap[p.id] = p; }
      const typeMatchers = {
        'r-tfng': /tfng|ynng|true.?false|yes.?no/i,
        'r-headings': /heading/i,
        'r-matchinfo': /match.?info|para.?match|mcq/i,
        'r-matchfeat': /feature|ending/i,
        'r-summary': /fill|summary|diagram|table|flow|note|sentence.?comp/i
      };
      const rx = typeMatchers[qtKey];
      if (!rx) return doneIds.length;
      return doneIds.filter(id => {
        const p = pMap[id];
        if (!p || !Array.isArray(p.questions)) return false;
        return p.questions.some(q => rx.test(String(q.type || q.qType || '')));
      }).length;
    };
    const countWritingByTask = (taskNum) => {
      const isT1 = (id, task) => Number(task) === 1 || /^(wt1|mwt1|t1)/i.test(String(id || ''));
      const isT2 = (id, task) => Number(task) === 2 || /^(wt2|w\d|mw2|t2)/i.test(String(id || ''));
      const match = (id, task) => taskNum === 1 ? isT1(id, task) : isT2(id, task);
      let cnt = 0;
      if (s.v67Drafts && typeof s.v67Drafts === 'object') {
        cnt += Object.keys(s.v67Drafts).filter(k => match(k, null)).length;
      }
      for (const arr of [s.v67RevisionHistory, s.writingHistory, s.essays]) {
        if (Array.isArray(arr)) {
          cnt += arr.filter(item => item && match(item.promptId || item.id, item.task || item.taskType)).length;
        }
      }
      return cnt;
    };
    const countSpeaking = (partNum) => {
      if (partNum === 3) return objCnt(s.v68Part3Sessions) + objCnt(s.speakingDone);
      return objCnt(s.speakingDone) + objCnt(s.v68ShadowDone);
    };
    const countMocks = () => arrCnt(s.mockHistory) + arrCnt(s.mockTests);
    let practiced = 0;
    let unit = 'bài';
    switch (qtId) {
      case 'v-core': case 'pre-core400': practiced = countVocab('core'); unit = 'từ'; break;
      case 'v-awl': case 'v-register': practiced = countVocab('adv'); unit = 'từ'; break;
      case 'g-stage0': practiced = objCnt(s.grammarStage0Done) + objCnt(s.grammarDone); break;
      case 'g-complex': practiced = objCnt(s.grammarUpgradeDoneV78); break;
      case 'g-proof': practiced = objCnt(s.grammarProofDoneV78); break;
      case 'l-p1': practiced = countListenPart(1); break;
      case 'l-p2': practiced = countListenPart(2); break;
      case 'l-p3': case 'ex-recovery': practiced = countListenPart(3); break;
      case 'l-p4': practiced = countListenPart(4); break;
      case 'r-tfng': case 'r-headings': case 'r-matchinfo': case 'r-matchfeat': case 'r-summary':
        practiced = countReadingByType(qtId); break;
      case 'ex-cdtools':
        practiced = countReadingByType('all'); break;
      case 'w-t1-chart': case 'w-t1-map-proc':
        practiced = countWritingByTask(1); break;
      case 'w-t2-opinion': case 'w-t2-prob':
        practiced = countWritingByTask(2); break;
      case 's-p1': practiced = countSpeaking(1); break;
      case 's-p2': practiced = countSpeaking(2); break;
      case 's-p3': practiced = countSpeaking(3); break;
      case 'pre-phonics': practiced = (s.v70A0 && s.v70A0.phonicsDone ? Object.values(s.v70A0.phonicsDone).filter(p => Number(p) >= 66).length : 0) + objCnt(s.phonicsDone); break;
      case 'pre-dictation': practiced = arrCnt(s.v66DictationDone) + objCnt(s.dictationDone); break;
      case 'ex-pacing': practiced = countMocks(); unit = 'đề'; break;
      default: practiced = 0;
    }
    if (mastered && practiced > 0) {
      return { status: 'done', label: '✓ Đã luyện (' + practiced + ' ' + unit + ')', practiced, mastered };
    }
    if (practiced > 0) {
      return { status: 'active', label: '⚡ Đang luyện (' + practiced + ' ' + unit + ')', practiced, mastered };
    }
    if (mastered) {
      return { status: 'active', label: '✓ Đã nắm lý thuyết', practiced: 0, mastered: true };
    }
    return { status: 'new', label: '○ Chưa luyện', practiced: 0, mastered: false };
  };

  window.hideHandbookReturnPillV91 = function () {
    const el = document.getElementById('v91ReturnHandbookPill');
    if (el) el.classList.add('hidden');
  };

  window.showHandbookReturnPillV91 = function (ctx) {
    if (!document.body) return;
    window.__hbReturnCtxV91 = ctx || { source: 'handbook' };
    let el = document.getElementById('v91ReturnHandbookPill');
    if (!el) {
      el = document.createElement('div');
      el.id = 'v91ReturnHandbookPill';
      el.className = 'hidden';
      el.innerHTML =
        '<button type="button" class="v91-ret-go" data-v91-ret-go>← Quay lại Cẩm nang</button>' +
        '<button type="button" class="v91-ret-x" data-v91-ret-close aria-label="Đóng">×</button>';
      document.body.appendChild(el);
    }
    const goBtn = el.querySelector('[data-v91-ret-go]');
    if (goBtn) {
      goBtn.textContent = (ctx && ctx.qtName) ? ('← Quay lại Cẩm nang') : '← Quay lại Cẩm nang';
    }
    el.classList.remove('hidden');
  };

  window.launchPlaybookDrillV90 = function (qtId) {
    const cfg = PB_DRILL_MAP_V90[qtId];
    if (!cfg) return;
    const hbTab = document.getElementById('tab-handbook');
    const fromHandbook = Boolean(hbTab && !hbTab.classList.contains('hidden'));
    // Đóng Contextual Drawer nếu đang mở
    const drawer = document.getElementById('v87ContextPlaybookDrawer') || document.getElementById('v87PlaybookDrawer');
    if (drawer && !drawer.classList.contains('hidden')) {
      drawer.classList.add('hidden');
      if (document.body) document.body.style.overflow = '';
    }
    if (fromHandbook) {
      window.showHandbookReturnPillV91({ source: 'handbook', qtId });
    }
    if (typeof cfg.custom === 'function') {
      cfg.custom();
      return;
    }
    const isFnd = document.body && document.body.classList.contains('foundation-mode-v728');
    const sTiers = (typeof window.getSkillTiersV87 === 'function') ? window.getSkillTiersV87() : { R: 'bridge', L: 'bridge', W: 'bridge', S: 'bridge' };
    const nonFndCnt = ['R', 'L', 'W', 'S'].filter(k => sTiers[k] !== 'foundation').length;
    const skillLockMap = {
      reading: sTiers.R === 'foundation',
      listening: sTiers.L === 'foundation',
      writing: sTiers.W === 'foundation',
      speaking: sTiers.S === 'foundation',
      mocktest: nonFndCnt < 2,
      vocab: nonFndCnt === 0,
      grammar: nonFndCnt === 0
    };
    if (cfg.minBridge && isFnd && skillLockMap[cfg.tab]) {
      if (cfg.tab === 'reading' && window.PreIeltsBridgeV70?.open) {
        window.PreIeltsBridgeV70.open('readers');
        if (typeof window.showToast === 'function') window.showToast('🌱 Đang ở Chế độ Nền tảng — mở Graded Readers tương đương.', 'info');
        return;
      }
      if (cfg.tab === 'listening') {
        if (typeof window.openPreIeltsHubV66 === 'function') window.openPreIeltsHubV66('dictation', { level: 1 });
        else if (typeof window.switchTab === 'function') window.switchTab('listening');
        if (typeof window.showToast === 'function') window.showToast('🌱 Đang ở Chế độ Nền tảng — mở Micro-Dictation A0–A2 trước Listening Part 3/4.', 'info');
        return;
      }
      if (cfg.tab === 'speaking' && typeof window.openSpeakingA0StudioV74 === 'function') {
        window.openSpeakingA0StudioV74();
        if (typeof window.showToast === 'function') window.showToast('🌱 Đang ở Chế độ Nền tảng — mở 15 Bài Nói A0–A2 tương đương.', 'info');
        return;
      }
      if (cfg.tab === 'writing' && window.PreIeltsBridgeV70?.open) {
        window.PreIeltsBridgeV70.open('paragraph');
        if (typeof window.showToast === 'function') window.showToast('🌱 Đang ở Chế độ Nền tảng — mở Paragraph Lab tương đương.', 'info');
        return;
      }
      if (cfg.tab === 'vocab') {
        if (typeof window.switchTab === 'function') window.switchTab('vocab');
        setTimeout(() => { document.getElementById('vocabModeCore800Btn')?.click(); }, 150);
        if (typeof window.showToast === 'function') window.showToast('🌱 Đang ở Chế độ Nền tảng — ưu tiên học Core 800 trước Bridge/Register.', 'info');
        return;
      }
      if (cfg.tab === 'grammar') {
        if (typeof window.switchTab === 'function') window.switchTab('grammar');
        if (typeof window.showToast === 'function') window.showToast('🌱 Đang ở Chế độ Nền tảng — ưu tiên Ngữ pháp Chặng 0 trước Upgrade Lab/Proofreading.', 'info');
        return;
      }
      if (cfg.tab === 'mocktest') {
        if (typeof window.openDiagnosticModal === 'function') window.openDiagnosticModal(15);
        else if (typeof window.switchTab === 'function') window.switchTab('dashboard');
        if (typeof window.showToast === 'function') window.showToast('🌱 Đang ở Chế độ Nền tảng — ưu tiên Test Tầng 1 thay cho Full Mock.', 'info');
        return;
      }
    }
    if (typeof window.switchTab === 'function' && cfg.tab) {
      window.switchTab(cfg.tab);
    }
    setTimeout(() => {
      try {
        if (cfg.readFilter) {
          const sel = document.getElementById('rFilterTypeSelect');
          if (sel) {
            sel.value = cfg.readFilter;
            sel.dispatchEvent(new Event('change', { bubbles: true }));
          }
          // v90.39: Ở tầng Cầu nối / Toàn phần, ưu tiên chọn bài Cambridge Full (>=650w) hoặc Chuyên sâu chưa làm thay vì bài Mini <350w
          setTimeout(() => {
            try {
              const pSel = document.getElementById('readingPassageSelect');
              if (!pSel || !pSel.options || !pSel.options.length) return;
              const wantFull = (!isFnd || sTiers.R !== 'foundation');
              if (!wantFull) return;
              const rScores = (window.appState && window.appState.readingScores) || {};
              const opts = Array.from(pSel.options);
              const isFullOpt = (o) => {
                if (!o || !o.value) return false;
                if (typeof window.isFullAcademicReadingV91 === 'function') {
                  const pObj = (window.READING_PASSAGES || []).find(x => x.id === o.value);
                  if (pObj) return window.isFullAcademicReadingV91(pObj);
                }
                return !/Mini|Nền tảng|<5\.0/i.test(o.text || '');
              };
              const picked = opts.find(o => isFullOpt(o) && !rScores[o.value])
                || opts.find(o => isFullOpt(o))
                || opts.find(o => !/Mini/i.test(o.text || '') && !rScores[o.value]);
              if (picked && pSel.value !== picked.value) {
                pSel.value = picked.value;
                pSel.dispatchEvent(new Event('change', { bubbles: true }));
              }
            } catch (e) {}
          }, 90);
          if (typeof window.showToast === 'function') {
            window.showToast('🎯 Đã lọc bài Reading theo dạng câu hỏi trong Playbook.', 'info');
          }
        }
        if (cfg.writeTask === 1) {
          document.querySelector('#writingTask1ModeBtn, #writingTask1Btn, [data-wtask="1"], [data-writing-task="1"]')?.click();
          setTimeout(() => {
            try {
              const sel = document.getElementById('writingPromptSelect');
              if (!sel || !sel.options || !sel.options.length) return;
              const opts = Array.from(sel.options);
              let picked = null;
              if (qtId === 'w-t1-map-proc') picked = opts.find(o => /map|process|diagram|quy trình|bản đồ/i.test(o.text));
              else if (qtId === 'w-t1-chart') picked = opts.find(o => !/map|process|diagram|quy trình|bản đồ/i.test(o.text));
              if (picked && sel.value !== picked.value) {
                sel.value = picked.value;
                sel.dispatchEvent(new Event('change', { bubbles: true }));
              }
            } catch (e) {}
          }, 140);
        } else if (cfg.writeTask === 2) {
          document.querySelector('#writingTask2ModeBtn, #writingTask2Btn, [data-wtask="2"], [data-writing-task="2"]')?.click();
          setTimeout(() => {
            try {
              const sel = document.getElementById('writingPromptSelect');
              if (!sel || !sel.options || !sel.options.length) return;
              const opts = Array.from(sel.options);
              let picked = null;
              if (qtId === 'w-t2-prob') picked = opts.find(o => /problem|solution|advantage|two-part|nguyên nhân|giải pháp/i.test(o.text));
              else if (qtId === 'w-t2-opinion') picked = opts.find(o => /(opinion|agree|disagree|quan điểm)/i.test(o.text) && !/discuss(ion)?\s*(essay|both)/i.test(o.text)) || opts.find(o => /opinion|agree|quan điểm/i.test(o.text));
              if (picked && sel.value !== picked.value) {
                sel.value = picked.value;
                sel.dispatchEvent(new Event('change', { bubbles: true }));
              }
            } catch (e) {}
          }, 140);
        }
        if (cfg.speakPart) {
          const spkBtn = document.querySelector('.spk-part-tab[data-spk-part="p' + cfg.speakPart + '"]');
          if (spkBtn) spkBtn.click();
        }
        if (cfg.listenPart) {
          try {
            const sel = document.getElementById('listeningExerciseSelect');
            if (sel && sel.options && sel.options.length) {
              const rx = new RegExp('(Section|Part)\\s*' + cfg.listenPart, 'i');
              const scores = (window.appState && window.appState.listeningScores) || {};
              const opts = Array.from(sel.options);
              const isSlow = (o) => /^l-b1-/.test(String(o.value || ''));
              const wantSlow = Boolean(isFnd && sTiers.L === 'foundation' && cfg.listenPart === 1);
              let picked = null;
              if (wantSlow) {
                picked = opts.find(o => isSlow(o) && !scores[o.value]) || opts.find(o => isSlow(o));
              } else {
                picked = opts.find(o => !isSlow(o) && rx.test(o.text) && !scores[o.value])
                  || opts.find(o => !isSlow(o) && rx.test(o.text))
                  || opts.find(o => rx.test(o.text) && !scores[o.value])
                  || opts.find(o => rx.test(o.text));
              }
              if (picked) {
                sel.value = picked.value;
                sel.dispatchEvent(new Event('change', { bubbles: true }));
              }
            }
          } catch (e) {}
          if (typeof window.showToast === 'function') {
            window.showToast('🎧 Đã mở phòng Listening — ưu tiên luyện Part ' + cfg.listenPart + '.', 'info');
          }
        }
        if (typeof cfg.fn === 'function') cfg.fn();
      } catch (e) {}
    }, 180);
  };

  // 3. Shared Minimalist Renderer cho Đối chiếu 30s + Micro-Check + Deep-link 1 chạm (dùng chung ở Cẩm nang & Drawer)
  window.renderPlaybookExtrasV88 = function (qt) {
    if (!qt || (!qt.beforeAfter && !qt.microCheck)) return '';
    const ba = qt.beforeAfter;
    const mc = qt.microCheck;
    const mStats = window.getPlaybookMasteryV90();
    const isMastered = Boolean(mStats.map[qt.id] && mStats.map[qt.id].ok);
    const drillCfg = PB_DRILL_MAP_V90[qt.id];
    const baHtml = ba ? (
      '<div class="v88-ba-grid">' +
        '<div class="v88-ba-bad"><strong>✗ Sai / Band 5.5:</strong> ' + esc(ba.bad) + '</div>' +
        '<div class="v88-ba-good"><strong>✓ Chuẩn / Band 7.5+:</strong> ' + esc(ba.good) + '</div>' +
        '<div class="v88-ba-why">' + esc(ba.why) + '</div>' +
      '</div>'
    ) : '';
    const mcHtml = mc ? (
      '<div class="v88-mc-box" data-v88-mc-id="' + esc(qt.id) + '" data-v88-mc-ans="' + Number(mc.ans) + '">' +
        '<div class="v88-mc-q">⚡ <strong>Kiểm chứng nhanh:</strong> ' + esc(mc.q) + '</div>' +
        '<div class="v88-mc-opts">' +
          (mc.opts || []).map((opt, idx) =>
            '<button type="button" class="v88-mc-opt' + (isMastered && idx === Number(mc.ans) ? ' is-right' : '') + '" data-v88-mc-pick="' + idx + '">' +
              '<span class="v88-mc-letter">' + String.fromCharCode(65 + idx) + '</span>' +
              '<span>' + esc(opt) + '</span>' +
            '</button>'
          ).join('') +
        '</div>' +
        '<div class="v88-mc-fb ' + (isMastered ? 'is-right' : 'hidden') + '" data-v88-mc-fb="' + esc(qt.id) + '" data-v88-mc-exp="' + esc(mc.exp || '') + '">' +
          (isMastered ? '<strong>✓ Đã nắm chiến thuật này!</strong> ' + esc(mc.exp || '') : '') +
        '</div>' +
      '</div>'
    ) : '';
    const drillHtml = drillCfg ? (
      '<div class="v90-pb-drill-row">' +
        '<button type="button" class="v90-pb-drill-btn" data-v90-pb-drill="' + esc(qt.id) + '">' +
          '<span>' + esc(drillCfg.label) + '</span>' +
        '</button>' +
      '</div>'
    ) : '';
    return (
      '<details class="v88-pb-extras">' +
        '<summary class="v88-pb-extras-sum">' +
          '<span class="v90-pb-sum-left">⚖️ Ví dụ 30s (Sai → Đúng) &amp; Kiểm chứng 1 câu' +
            (isMastered ? ' <span class="v90-pb-done-pill" data-v90-done-pill="' + esc(qt.id) + '">✓ Đã nắm</span>' : '') +
          '</span>' +
          '<span class="v88-pb-extras-caret">Mở ▾</span>' +
        '</summary>' +
        '<div class="v88-pb-extras-body">' + baHtml + mcHtml + drillHtml + '</div>' +
      '</details>'
    );
  };

  // Event delegation duy nhất cho Micro-Check & Deep-link Drill (0 MutationObserver!)
  document.addEventListener('click', (e) => {
    const retGo = e.target && e.target.closest && e.target.closest('[data-v91-ret-go]');
    if (retGo) {
      window.hideHandbookReturnPillV91();
      if (typeof window.returnToHandbookV91 === 'function') {
        window.returnToHandbookV91(window.__hbReturnCtxV91 || {});
      } else if (typeof window.switchTab === 'function') {
        window.switchTab('handbook');
      }
      return;
    }
    const retClose = e.target && e.target.closest && e.target.closest('[data-v91-ret-close]');
    if (retClose) {
      window.hideHandbookReturnPillV91();
      return;
    }
    const navHb = e.target && e.target.closest && e.target.closest('[data-tab="handbook"]');
    if (navHb) {
      window.hideHandbookReturnPillV91();
    }
    const drillBtn = e.target && e.target.closest && e.target.closest('[data-v90-pb-drill]');
    if (drillBtn) {
      const qtId = drillBtn.getAttribute('data-v90-pb-drill');
      if (qtId) window.launchPlaybookDrillV90(qtId);
      return;
    }
    const btn = e.target && e.target.closest && e.target.closest('[data-v88-mc-pick]');
    if (!btn) return;
    const box = btn.closest('[data-v88-mc-id]');
    if (!box) return;
    const qtId = box.getAttribute('data-v88-mc-id');
    const pick = Number(btn.getAttribute('data-v88-mc-pick'));
    const ans = Number(box.getAttribute('data-v88-mc-ans'));
    const ok = pick === ans;
    box.querySelectorAll('[data-v88-mc-pick]').forEach(b => {
      const i = Number(b.getAttribute('data-v88-mc-pick'));
      b.classList.remove('is-right', 'is-wrong');
      if (i === ans) b.classList.add('is-right');
      else if (i === pick && !ok) b.classList.add('is-wrong');
    });
    const fb = box.querySelector('[data-v88-mc-fb]');
    if (fb) {
      const exp = fb.getAttribute('data-v88-mc-exp') || '';
      fb.classList.remove('hidden', 'is-right', 'is-wrong');
      fb.classList.add(ok ? 'is-right' : 'is-wrong');
      fb.innerHTML = '<strong>' + (ok ? '✓ Chính xác!' : '✗ Chưa đúng — xem đáp án ' + String.fromCharCode(65 + ans) + ':') + '</strong> ' + esc(exp);
    }
    if (ok && qtId) {
      const res = markPlaybookMasteredV90(qtId);
      // Gắn pill "✓ Đã nắm" tại chỗ vào <summary> nếu chưa có
      const details = box.closest('details.v88-pb-extras');
      const left = details && details.querySelector('.v90-pb-sum-left');
      if (left && !left.querySelector('[data-v90-done-pill]')) {
        const pill = document.createElement('span');
        pill.className = 'v90-pb-done-pill';
        pill.setAttribute('data-v90-done-pill', qtId);
        pill.textContent = '✓ Đã nắm';
        left.appendChild(document.createTextNode(' '));
        left.appendChild(pill);
      }
      if (res.firstTime && typeof window.showToast === 'function') {
        window.showToast('✓ Đã lưu chiến thuật (' + res.stats.doneCount + '/' + res.stats.totalCount + ') • +5 XP', 'success');
      }
    }
  });

  // 4. Vòng lặp khép kín (v90.1): Ánh xạ Sổ lỗi / Weakness Detector theo đúng kỹ năng (R/L/W/S/G/V)
  window.getRecommendedPlaybooksV88 = function () {
    const out = [];
    const seen = new Set();
    const rows = (typeof window.computeQuestionTypeWeaknessesV80 === 'function')
      ? window.computeQuestionTypeWeaknessesV80()
      : [];
    const mapType = (raw, skill) => {
      const t = String(raw || '').toLowerCase();
      const sk = String(skill || '').toUpperCase();

      // Ưu tiên định tuyến theo kỹ năng gốc để không lẫn Reading MCQ <-> Listening Part 3
      if (sk === 'R') {
        if (/true|false|yes|no|not given|tfng|ynng/.test(t)) return { skillKey: 'reading', subId: 'r-tfng', label: 'Reading • TFNG / YNNG' };
        if (/heading/.test(t)) return { skillKey: 'reading', subId: 'r-headings', label: 'Reading • Matching Headings' };
        if (/matching info/.test(t)) return { skillKey: 'reading', subId: 'r-matchinfo', label: 'Reading • Matching Information' };
        if (/matching feat|sentence end/.test(t)) return { skillKey: 'reading', subId: 'r-matchfeat', label: 'Reading • Features / Endings' };
        if (/summary|diagram|flowchart|table|note|short answer|word bank/.test(t)) return { skillKey: 'reading', subId: 'r-summary', label: 'Reading • Summary / Diagram' };
        return { skillKey: 'reading', subId: 'r-matchinfo', label: 'Reading • MCQ / Định vị' };
      }
      if (sk === 'L') {
        if (/map|plan/.test(t)) return { skillKey: 'listening', subId: 'l-p2', label: 'Listening • Map (Part 2)' };
        if (/part 3|opinion|multiple choice|mcq|choose two|attitude|decision|tutor/.test(t)) return { skillKey: 'listening', subId: 'l-p3', label: 'Listening • Part 3 MCQ' };
        if (/part 4|lecture|one word only/.test(t)) return { skillKey: 'listening', subId: 'l-p4', label: 'Listening • Part 4 Lecture' };
        return { skillKey: 'listening', subId: 'l-p1', label: 'Listening • Part 1 Form/Note' };
      }
      if (sk === 'W' || /writing|task 1|task 2|vietlish/.test(t)) {
        if (/map|process|diagram|cycle/.test(t)) return { skillKey: 'writing', subId: 'w-t1-map-proc', label: 'Writing Task 1 (Map/Process)' };
        if (/task 1|chart|graph|table|pie|line|bar|mixed|overview/.test(t)) return { skillKey: 'writing', subId: 'w-t1-chart', label: 'Writing Task 1 (Biểu đồ)' };
        if (/problem|solution|adv|disadv|two-part|double/.test(t)) return { skillKey: 'writing', subId: 'w-t2-prob', label: 'Writing Task 2 (Problem/Adv)' };
        return { skillKey: 'writing', subId: 'w-t2-opinion', label: 'Writing Task 2 (Opinion)' };
      }
      if (sk === 'S' || /speaking/.test(t)) {
        if (/part 1/.test(t)) return { skillKey: 'speaking', subId: 's-p1', label: 'Speaking Part 1' };
        if (/part 2|cue/.test(t)) return { skillKey: 'speaking', subId: 's-p2', label: 'Speaking Part 2' };
        return { skillKey: 'speaking', subId: 's-p3', label: 'Speaking Part 3' };
      }

      // Fallback tương thích ngược khi bản ghi cũ chưa có trường skill
      if (/true|false|yes|no|not given|tfng|ynng/.test(t)) return { skillKey: 'reading', subId: 'r-tfng', label: 'TFNG / YNNG' };
      if (/heading/.test(t)) return { skillKey: 'reading', subId: 'r-headings', label: 'Matching Headings' };
      if (/matching info/.test(t)) return { skillKey: 'reading', subId: 'r-matchinfo', label: 'Matching Information' };
      if (/matching feat|sentence end/.test(t)) return { skillKey: 'reading', subId: 'r-matchfeat', label: 'Matching Features' };
      if (/summary|diagram|flowchart|short answer|word bank/.test(t)) return { skillKey: 'reading', subId: 'r-summary', label: 'Summary / Diagram' };
      if (/map|plan/.test(t)) return { skillKey: 'listening', subId: 'l-p2', label: 'Listening Map (Part 2)' };
      if (/part 3|opinion|attitude|decision|tutor/.test(t)) return { skillKey: 'listening', subId: 'l-p3', label: 'Listening Part 3' };
      if (/part 4|lecture|one word only/.test(t)) return { skillKey: 'listening', subId: 'l-p4', label: 'Listening Part 4' };
      if (/form|part 1|listen|dictation/.test(t)) return { skillKey: 'listening', subId: 'l-p1', label: 'Listening Part 1' };
      if (/multiple choice|mcq|choose two/.test(t)) return { skillKey: 'reading', subId: 'r-matchinfo', label: 'Reading MCQ / Choose TWO' };
      if (/table|note/.test(t)) return { skillKey: 'reading', subId: 'r-summary', label: 'Table / Note Completion' };
      if (/grammar|tense|clause|passive|inversion|conditional|article|preposition|verb/.test(t)) return { skillKey: 'grammar', subId: 'g-proof', label: 'Soát lỗi Ngữ pháp' };
      if (/vocab|collocation|paraphrase|word family|register/.test(t)) return { skillKey: 'vocab', subId: 'v-register', label: 'Sắc thái Từ vựng' };
      return null;
    };
    rows.forEach(r => {
      if (!r || (r.total < 2 && r.pct >= 70)) return;
      if (r.pct >= 75) return;
      const hit = mapType(r.type, r.skill);
      if (hit && !seen.has(hit.subId)) {
        seen.add(hit.subId);
        out.push({ skillKey: hit.skillKey, subId: hit.subId, label: hit.label, pct: r.pct, total: r.total });
      }
    });
    return out.slice(0, 4);
  };
})();
