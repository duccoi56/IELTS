/* ==================== V91 GÓI 4C: +12 CẶP PARAPHRASE & +10 BÀI VOCAB FILL DRILLS ==================== */
/* Đồng bộ trực tiếp với các chủ đề mới trong Gói 2 & Gói 3:
 * Hybrid Work • Cashless Economy • E-Waste • Overtourism • AI & Copyright • Urban Density.
 * Mở rộng PARAPHRASE_BANK (40 → 52, tổng cùng V52_EXTRA = 64 cặp) & VOCAB_FILL_DRILLS (35 → 45). */
(function () {
  if (window.__CONTENT_ENRICHMENT_V91_VOCAB__) return;
  window.__CONTENT_ENRICHMENT_V91_VOCAB__ = true;

  const PARAPHRASE_V91_EXTRA = [
    {
      cat: 'Công việc & Công nghệ',
      q: 'work from home part of the week',
      p: 'adopt hybrid work arrangements / split time between home and office',
      vi: 'Làm việc kết hợp từ xa & văn phòng (Hybrid Work)'
    },
    {
      cat: 'Công việc & Công nghệ',
      q: 'overwork and stress at work',
      p: 'occupational burnout / chronic workplace exhaustion',
      vi: 'Kiệt sức nghề nghiệp (Gói 2A)'
    },
    {
      cat: 'Kinh tế & Chính sách',
      q: 'leave poor people out of banking',
      p: 'widen financial exclusion / marginalize unbanked residents',
      vi: 'Loại trừ tài chính trong xã hội không tiền mặt'
    },
    {
      cat: 'Kinh tế & Chính sách',
      q: 'transparent record of money',
      p: 'verifiable audit trail / traceable digital ledger',
      vi: 'Dấu vết kiểm toán minh bạch (Cashless Society)'
    },
    {
      cat: 'Môi trường & Đô thị',
      q: 'too many tourists damaging a city',
      p: 'unmanaged overtourism / strain local carrying capacity',
      vi: 'Quá tải du lịch (Gói 2C & Mock)'
    },
    {
      cat: 'Môi trường & Đô thị',
      q: 'turn old traditions into products for tourists',
      p: 'cultural commodification / stage heritage for commercial gain',
      vi: 'Thương mại hóa văn hóa bản địa'
    },
    {
      cat: 'Môi trường & Đô thị',
      q: 'reuse old historic buildings for new purposes',
      p: 'apply adaptive reuse / retrofit heritage structures',
      vi: 'Tái sử dụng thích ứng công trình cổ (Gói 2C & Mock)'
    },
    {
      cat: 'Môi trường & Đô thị',
      q: 'force producers to recycle old electronics',
      p: 'enforce extended producer responsibility / mandate right-to-repair laws',
      vi: 'Trách nhiệm mở rộng của nhà sản xuất & quyền sửa chữa (E-Waste)'
    },
    {
      cat: 'Truyền thông & Nhận thức',
      q: 'short attention span from short videos',
      p: 'attention fragmentation / cognitive superficiality',
      vi: 'Vụn vỡ khả năng tập trung sâu (Short-Form Video)'
    },
    {
      cat: 'Truyền thông & Nhận thức',
      q: 'social media feeds showing only what you agree with',
      p: 'algorithmic curation / partisan echo chambers',
      vi: 'Thuật toán tuyển chọn & buồng vang thông tin'
    },
    {
      cat: 'Công việc & Công nghệ',
      q: 'AI helping rather than replacing artists',
      p: 'creative augmentation / preserve attribution rights',
      vi: 'Tăng cường sáng tạo & bảo vệ quyền ghi công (AI & Art)'
    },
    {
      cat: 'Đô thị & Dân số',
      q: 'skilled workers leaving small towns for big cities',
      p: 'regional brain drain / accelerate polycentric growth',
      vi: 'Chảy máu chất xám vùng & tăng trưởng đa cực'
    }
  ];

  const VOCAB_FILL_V91_EXTRA = [
    {
      id: 'vf-v91-1',
      sentence: 'Without clear after-hours boundaries, hybrid workers face a higher risk of _______ _______.',
      meaning: 'kiệt sức nghề nghiệp (2 từ)',
      answer: 'occupational burnout',
      explain: 'Collocation Band 8.0 chuẩn chủ đề Work-Life Balance & Hybrid Work (Gói 2A).'
    },
    {
      id: 'vf-v91-2',
      sentence: 'Refusing cash altogether can create acute _______ _______ for elderly citizens without smartphones.',
      meaning: 'sự loại trừ tài chính (2 từ)',
      answer: 'financial exclusion',
      explain: 'Thuật ngữ học thuật chính xác khi phân tích mặt trái của xã hội không tiền mặt.'
    },
    {
      id: 'vf-v91-3',
      sentence: 'Electronic payments automatically leave a verifiable _______ _______ that helps deter tax evasion.',
      meaning: 'dấu vết kiểm toán (2 từ)',
      answer: 'audit trail',
      explain: 'Cụm danh từ chuẩn kinh tế – tài chính (Gói 2A: Cashless Society).'
    },
    {
      id: 'vf-v91-4',
      sentence: 'Relying solely on sixty-second clips for daily news often leads to _______ _______.',
      meaning: 'sự vụn vỡ chú ý (2 từ)',
      answer: 'fragmented attention',
      explain: 'Collocation đắt giá cho chủ đề Short-Form Video & Youth Media (Gói 2A & Mock).'
    },
    {
      id: 'vf-v91-5',
      sentence: 'Governments should enact _______ _______ laws so consumers can fix broken laptops instead of discarding them.',
      meaning: 'quyền được sửa chữa (2 từ viết liền hoặc 3 từ: right-to-repair / right to repair — nhập 2 từ có gạch nối)',
      answer: 'right-to-repair laws',
      explain: 'Cụm từ khóa chuẩn chủ đề E-Waste (Gói 2B): dùng right-to-repair hoặc right-to-repair laws.'
    },
    {
      id: 'vf-v91-6',
      sentence: 'Through _______ _______, historic factories can be converted into modern libraries while keeping their original facades.',
      meaning: 'tái sử dụng thích ứng (2 từ)',
      answer: 'adaptive reuse',
      explain: 'Thuật ngữ quy hoạch đô thị chuyên sâu cho đề Historic Buildings (Gói 2C & Mock).'
    },
    {
      id: 'vf-v91-7',
      sentence: 'Staging sacred local rituals purely for souvenir buyers leads to _______ _______.',
      meaning: 'sự thương mại hóa văn hóa (2 từ)',
      answer: 'cultural commodification',
      explain: 'Collocation Band 8.5 chuẩn chủ đề International Tourism & Heritage (Gói 2C).'
    },
    {
      id: 'vf-v91-8',
      sentence: 'Widening urban motorways often fails because faster lanes trigger _______ _______.',
      meaning: 'nhu cầu giao thông phát sinh (2 từ)',
      answer: 'induced demand',
      explain: 'Khái niệm kinh tế – giao thông kinh điển cho đề Congestion & Public Transport (Mock mw2-1).'
    },
    {
      id: 'vf-v91-9',
      sentence: 'Nationwide _______ _______ schemes give shoppers an immediate cash incentive to return plastic bottles.',
      meaning: 'hoàn trả tiền cọc bao bì (2 từ)',
      answer: 'deposit-return schemes',
      explain: 'Giải pháp thực tế giảm rác thải nhựa đô thị (Mock mw2-10), nối gạch giữa deposit và return.'
    },
    {
      id: 'vf-v91-10',
      sentence: 'Expanding high-speed rail and relocating public agencies can curb _______ _______ _______.',
      meaning: 'chảy máu chất xám vùng (3 từ)',
      answer: 'regional brain drain',
      explain: 'Collocation chuẩn cho chủ đề Mega-Cities vs. Regional Towns (Mock mw2-12).'
    }
  ];

  // Fix vf-v91-5 and vf-v91-9 blank counts to strictly match answer word counts
  VOCAB_FILL_V91_EXTRA[4].sentence = 'Governments should enact _______ _______ so consumers can fix broken laptops instead of discarding them.';
  VOCAB_FILL_V91_EXTRA[4].meaning = 'luật quyền sửa chữa (2 cụm từ: right-to-repair laws)';
  VOCAB_FILL_V91_EXTRA[8].sentence = 'Nationwide _______ _______ give shoppers an immediate cash incentive to return plastic bottles.';
  VOCAB_FILL_V91_EXTRA[8].meaning = 'chương trình hoàn tiền cọc (2 cụm từ: deposit-return schemes)';

  if (window.__INLINE_SKILL_DATA__ && typeof window.__INLINE_SKILL_DATA__.vocab === 'function') {
    const origVocab = window.__INLINE_SKILL_DATA__.vocab;
    window.__INLINE_SKILL_DATA__.vocab = function () {
      const data = origVocab.apply(this, arguments);
      if (data && Array.isArray(data.PARAPHRASE_BANK)) {
        const existingQ = new Set(data.PARAPHRASE_BANK.map(x => x && x.q));
        PARAPHRASE_V91_EXTRA.forEach(item => {
          if (!existingQ.has(item.q)) data.PARAPHRASE_BANK.push(item);
        });
      }
      if (data && Array.isArray(data.VOCAB_FILL_DRILLS)) {
        const existingIds = new Set(data.VOCAB_FILL_DRILLS.map(x => x && x.id));
        VOCAB_FILL_V91_EXTRA.forEach(item => {
          if (!existingIds.has(item.id)) data.VOCAB_FILL_DRILLS.push(item);
        });
      }
      return data;
    };
  }
})();
