/* ==================== V91 GÓI 5B: 10 BÀI GRAMMAR C1 PRODUCTION + PHIẾU TỰ CHẤM SPEAKING OFFLINE ==================== */
/* 1. Bổ sung 10 bài viết lại câu C1 (up-v91-1..10) vào GRAMMAR_UPGRADE_LAB (22 → 32 bài):
 *    Đảo ngữ, Rút gọn phân từ, Danh từ hóa học thuật, Hedging C1 — khớp 100% Playbook g-complex.
 * 2. Gắn Phiếu tự chấm Speaking 4 tiêu chí rút gọn (Fluency, Lexical, Grammar, Pronunciation) + checklist
 *    nhận diện lỗi ngập ngừng/âm cuối ngay dưới trình phát lại <audio id="speakingAudioPlayback">. */
(function () {
  if (window.__CONTENT_ENRICHMENT_V91_GS__) return;
  window.__CONTENT_ENRICHMENT_V91_GS__ = true;

  const GRAMMAR_UPGRADE_V91_EXTRA = [
    {
      id: 'up-v91-1',
      targetBand: 'Band 7.0 → 8.5 (Negative Inversion — Not only... but also)',
      source: 'Hybrid schedules reduce urban traffic emissions. They also help companies retain experienced employees.',
      task: 'Gộp 2 câu trên dùng đảo ngữ phủ định đầu câu ("Not only do/does ... but ... also ..."):',
      mustInclude: ['not only'],
      model: 'Not only do hybrid schedules reduce urban traffic emissions, but they also help companies retain experienced employees.',
      tip: 'Đặt "Not only" ở đầu câu → bắt buộc đảo trợ động từ ("do hybrid schedules reduce") trước chủ ngữ để ăn điểm GRA 8.0+.'
    },
    {
      id: 'up-v91-2',
      targetBand: 'Band 7.0 → 8.5 (Conditional Inversion — Were ... to V)',
      source: 'If governments enforced right-to-repair laws, consumers could keep their smartphones for five years.',
      task: 'Viết lại câu điều kiện loại 2 bằng đảo ngữ học thuật ("Were governments to ..."):',
      mustInclude: ['were governments to'],
      model: 'Were governments to enforce right-to-repair laws, consumers could keep their smartphones for five years.',
      tip: 'Bỏ "If", đảo "Were" lên đầu và đổi động từ thường thành "to V" ("Were governments to enforce...") — cực kỳ tự nhiên trong Body 2 Task 2.'
    },
    {
      id: 'up-v91-3',
      targetBand: 'Band 7.0 → 8.5 (Only by + V-ing Inversion)',
      source: 'Cities can curb plastic packaging waste only by holding producers financially accountable.',
      task: 'Nhấn mạnh giải pháp bằng đảo ngữ "Only by + V-ing ... can ...":',
      mustInclude: ['only by'],
      model: 'Only by holding producers financially accountable can cities curb plastic packaging waste.',
      tip: 'Khi đưa cụm "Only by + V-ing" lên đầu câu, mệnh đề chính phía sau bắt buộc đảo trợ động từ ("can cities curb") trước chủ ngữ.'
    },
    {
      id: 'up-v91-4',
      targetBand: 'Band 7.0 → 8.5 (Past Participle Clause — Faced with / Driven by)',
      source: 'Because young graduates are faced with soaring urban rents, they increasingly opt to live in smaller satellite towns.',
      task: 'Rút gọn mệnh đề nguyên nhân bằng cụm quá khứ phân từ đầu câu ("Faced with ..."):',
      mustInclude: ['faced with'],
      model: 'Faced with soaring urban rents, young graduates increasingly opt to live in smaller satellite towns.',
      tip: 'Rút gọn "Because S are faced with..." thành "Faced with..." — đảm bảo hai vế chung chủ ngữ ("young graduates") để tránh lỗi Dangling Modifier.'
    },
    {
      id: 'up-v91-5',
      targetBand: 'Band 7.0 → 8.5 (Perfect Participle — Having + V3)',
      source: 'Australia trailed the United Kingdom in 2015, and then it advanced to 54% in 2025.',
      task: 'Nâng cấp câu Task 1 dùng phân từ hoàn thành ("Having trailed..., Australia ..."):',
      mustInclude: ['having'],
      model: 'Having trailed the United Kingdom in 2015, Australia advanced strongly to 54% in 2025.',
      tip: '"Having + V3" diễn đạt hành động xảy ra trước mốc so sánh rất mượt trong Writing Task 1 biến thiên theo thời gian.'
    },
    {
      id: 'up-v91-6',
      targetBand: 'Band 7.0 → 8.5 (Academic Nominalisation — Verb → Noun Phrase)',
      source: 'Because people adopt digital payments rapidly, small retailers can process transactions much faster.',
      task: 'Danh từ hóa vế nguyên nhân ("The rapid adoption of ...") để tăng sắc thái học thuật C1:',
      mustInclude: ['adoption'],
      model: 'The rapid adoption of digital payments enables small retailers to process transactions far more swiftly.',
      tip: 'Chuyển mệnh đề "Because people adopt... rapidly" thành cụm danh từ "The rapid adoption of..." giúp câu gọn, chắc và chuẩn văn phong học thuật.'
    },
    {
      id: 'up-v91-7',
      targetBand: 'Band 7.0 → 8.5 (Academic Hedging — Cautious Claim)',
      source: 'Short-form videos definitely destroy teenagers’ ability to read long books.',
      task: 'Giảm tuyệt đối hóa (Hedging) dùng "tend to" hoặc "appear to" kết hợp trạng từ học thuật:',
      mustInclude: ['tends to', 'tend to', 'appears to', 'appear to', 'likely'],
      model: 'Habitual consumption of short-form videos tends to weaken teenagers’ capacity to sustain focus on long-form reading.',
      tip: 'Giám khảo IELTS trừ điểm lập luận cực đoan ("definitely destroy"). Dùng hedging ("tends to", "is likely to") tăng độ tin cậy học thuật ngay lập tức.'
    },
    {
      id: 'up-v91-8',
      targetBand: 'Band 7.0 → 8.5 (Concession with Albeit / Despite + Noun)',
      source: 'Staff salaries increased by 15% over the decade, although this growth was slower than digital spending.',
      task: 'Rút gọn mệnh đề nhượng bộ bằng từ nối C1 "albeit" (mặc dù — đi trực tiếp với cụm tính từ/trạng từ):',
      mustInclude: ['albeit'],
      model: 'Staff salaries expanded by 15% over the decade, albeit at a far slower pace than digital spending.',
      tip: '"albeit" không đi với mệnh đề đầy đủ (S + V) mà nối trực tiếp với cụm giới từ/tính từ ("albeit at a slower pace") — vũ khí gọn đẹp cho cả Task 1 & 2.'
    },
    {
      id: 'up-v91-9',
      targetBand: 'Band 7.0 → 8.5 (Comparative Correlative — The more..., the harder...)',
      source: 'When viewers become more accustomed to rapid visual stimulation, they find it harder to concentrate deeply.',
      task: 'Viết lại bằng cấu trúc so sánh kép ("The more ..., the harder ..."):',
      mustInclude: ['the harder'],
      model: 'The more accustomed viewers become to rapid visual stimulation, the harder they find it to sustain deep concentration.',
      tip: 'Lưu ý hai vế đều dùng so sánh hơn ("The more ... , the harder ..."), tránh lỗi dùng nhầm so sánh nhất ("the hardest").'
    },
    {
      id: 'up-v91-10',
      targetBand: 'Band 7.5 → 8.5 (Inversion with Rarely / Seldom)',
      source: 'Voluntary consumer campaigns rarely solve systemic plastic waste without binding laws.',
      task: 'Đưa trạng từ phủ định "Rarely" lên đầu câu kèm đảo trợ động từ ("Rarely do ..."):',
      mustInclude: ['rarely'],
      model: 'Rarely do voluntary consumer campaigns resolve systemic plastic waste without binding producer regulations.',
      tip: 'Đặt "Rarely / Seldom / Little" ở đầu câu giúp tạo câu mở đoạn Topic Sentence sắc nét ở mức Band 8.0–8.5.'
    }
  ];

  // 1. Hook into window.__INLINE_SKILL_DATA__.grammar cleanly before legacy-runtime initializes
  if (window.__INLINE_SKILL_DATA__ && typeof window.__INLINE_SKILL_DATA__.grammar === 'function') {
    const origGrammar = window.__INLINE_SKILL_DATA__.grammar;
    window.__INLINE_SKILL_DATA__.grammar = function () {
      const data = origGrammar.apply(this, arguments);
      if (data && Array.isArray(data.GRAMMAR_UPGRADE_LAB)) {
        const existingIds = new Set(data.GRAMMAR_UPGRADE_LAB.map(x => x && x.id));
        GRAMMAR_UPGRADE_V91_EXTRA.forEach(item => {
          if (!existingIds.has(item.id)) data.GRAMMAR_UPGRADE_LAB.push(item);
        });
      }
      return data;
    };
  }

  // 2. IELTS Speaking half-band rounding helper (exported for unit tests & UI)
  function calcIeltsSpeakingBandV91(fc, lr, gra, pr) {
    const avg = (Number(fc) + Number(lr) + Number(gra) + Number(pr)) / 4;
    // Standard IELTS rounding: .25 rounds up to .5, .75 rounds up to next whole band
    return Math.round(avg * 2 + 1e-9) / 2;
  }
  window.calcIeltsSpeakingBandV91 = calcIeltsSpeakingBandV91;

  // 3. Speaking Offline 4-Criteria Self-Check Widget under <audio id="speakingAudioPlayback">
  function mountSpeakingSelfCheckV91() {
    if (typeof document === 'undefined') return;
    const audioEl = document.getElementById('speakingAudioPlayback');
    if (!audioEl || document.getElementById('v91SpkSelfCheckCard')) return;

    const opts = ['4.5', '5.0', '5.5', '6.0', '6.5', '7.0', '7.5', '8.0', '8.5', '9.0']
      .map(v => `<option value="${v}"${v === '6.5' ? ' selected' : ''}>${v}</option>`)
      .join('');

    const card = document.createElement('div');
    card.id = 'v91SpkSelfCheckCard';
    card.className = 'mt-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/90 dark:bg-slate-800/70 p-3.5 space-y-3 text-xs';
    card.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="font-extrabold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
          <span>📋 Phiếu tự chấm Speaking Offline (4 tiêu chí IELTS)</span>
        </div>
        <span id="v91SpkBandBadge" class="px-2.5 py-0.5 rounded-full bg-brand-600 text-white font-extrabold text-[11px]">Ước tính: Band 6.5</span>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <label class="flex flex-col gap-1">
          <span class="font-bold text-slate-600 dark:text-slate-300">Fluency (Độ trôi chảy)</span>
          <select id="v91SpkFC" class="rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 px-2 py-1 font-bold">${opts}</select>
        </label>
        <label class="flex flex-col gap-1">
          <span class="font-bold text-slate-600 dark:text-slate-300">Lexical (Từ vựng)</span>
          <select id="v91SpkLR" class="rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 px-2 py-1 font-bold">${opts}</select>
        </label>
        <label class="flex flex-col gap-1">
          <span class="font-bold text-slate-600 dark:text-slate-300">Grammar (Ngữ pháp)</span>
          <select id="v91SpkGRA" class="rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 px-2 py-1 font-bold">${opts}</select>
        </label>
        <label class="flex flex-col gap-1">
          <span class="font-bold text-slate-600 dark:text-slate-300">Pronunciation (Phát âm)</span>
          <select id="v91SpkPR" class="rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 px-2 py-1 font-bold">${opts}</select>
        </label>
      </div>
      <div class="space-y-1.5">
        <div class="font-bold text-slate-600 dark:text-slate-300">Nghe lại bản ghi và đánh dấu lỗi cần sửa ngay:</div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-slate-700 dark:text-slate-200">
          <label class="flex items-center gap-1.5 cursor-pointer"><input type="checkbox" class="v91-spk-flag rounded" data-tip="Thay 'uh/um' bằng cụm đệm tự nhiên (Well, honestly / Off the top of my head...)."><span>Ngập ngừng nhiều (uh, um, lặp từ)</span></label>
          <label class="flex items-center gap-1.5 cursor-pointer"><input type="checkbox" class="v91-spk-flag rounded" data-tip="Đọc chậm 0.85x và nhấn rõ âm cuối -s/-z/-t/-d ở các danh từ số nhiều & quá khứ."><span>Nuốt âm cuối (-s / -ed / -t)</span></label>
          <label class="flex items-center gap-1.5 cursor-pointer"><input type="checkbox" class="v91-spk-flag rounded" data-tip="Thay good/bad/very bằng 1–2 cụm idioms/collocations có sẵn trong hộp bên phải."><span>Dùng nhiều từ cơ bản (good, bad, very)</span></label>
          <label class="flex items-center gap-1.5 cursor-pointer"><input type="checkbox" class="v91-spk-flag rounded" data-tip="Mở rộng theo khung: Trả lời trực tiếp → Lý do → 1 ví dụ cụ thể (20–30s cho Part 1)."><span>Câu trả lời còn ngắn, thiếu ví dụ</span></label>
        </div>
      </div>
      <div id="v91SpkHintBox" class="rounded-lg bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 px-3 py-2 text-[11px] text-slate-600 dark:text-slate-300">
        Gợi ý: Nghe lại bản ghi âm của bạn, chấm 4 tiêu chí và đánh dấu lỗi để nhận hướng sửa nhanh cho lượt thu thứ 2.
      </div>
      <div class="flex items-center justify-between gap-2">
        <span id="v91SpkSaveStatus" class="text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold"></span>
        <button type="button" id="v91SpkSaveBtn" class="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-900 dark:bg-brand-600 dark:hover:bg-brand-700 text-white font-bold text-[11px]">Lưu kết quả tự chấm</button>
      </div>
    `;

    audioEl.insertAdjacentElement('afterend', card);

    const refresh = () => {
      const fcEl = document.getElementById('v91SpkFC');
      const lrEl = document.getElementById('v91SpkLR');
      const graEl = document.getElementById('v91SpkGRA');
      const prEl = document.getElementById('v91SpkPR');
      if (!fcEl || !lrEl || !graEl || !prEl) return { fc: 6.5, lr: 6.5, gra: 6.5, pr: 6.5, overall: 6.5, flags: 0 };
      const fc = fcEl.value;
      const lr = lrEl.value;
      const gra = graEl.value;
      const pr = prEl.value;
      const overall = calcIeltsSpeakingBandV91(fc, lr, gra, pr).toFixed(1);
      const badge = document.getElementById('v91SpkBandBadge');
      if (badge) badge.textContent = `Ước tính: Band ${overall}`;
      const tips = Array.from(card.querySelectorAll('.v91-spk-flag:checked')).map(cb => cb.getAttribute('data-tip'));
      const hintBox = document.getElementById('v91SpkHintBox');
      if (hintBox) {
        hintBox.innerHTML = tips.length
          ? '<strong>Ưu tiên sửa ở lượt thu tiếp theo:</strong><ul class="list-disc pl-4 mt-1 space-y-0.5">' + tips.map(t => `<li>${t}</li>`).join('') + '</ul>'
          : 'Gợi ý: Nghe lại bản ghi âm của bạn, chấm 4 tiêu chí và đánh dấu lỗi để nhận hướng sửa nhanh cho lượt thu thứ 2.';
      }
      return { fc: Number(fc), lr: Number(lr), gra: Number(gra), pr: Number(pr), overall: Number(overall), flags: tips.length };
    };

    // Restore last saved self-check if available
    try {
      const saved = JSON.parse(localStorage.getItem('v91_spk_selfcheck_last') || 'null');
      if (saved && saved.fc) {
        ['FC', 'LR', 'GRA', 'PR'].forEach((k, i) => {
          const val = [saved.fc, saved.lr, saved.gra, saved.pr][i];
          const el = document.getElementById('v91Spk' + k);
          if (el && val) el.value = Number(val).toFixed(1);
        });
      }
    } catch (_) {}

    refresh();
    card.addEventListener('change', refresh);
    const saveBtn = document.getElementById('v91SpkSaveBtn');
    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        const res = refresh();
        try {
          localStorage.setItem('v91_spk_selfcheck_last', JSON.stringify({ ...res, ts: Date.now() }));
        } catch (_) {}
        const status = document.getElementById('v91SpkSaveStatus');
        if (status) status.textContent = `Đã lưu tự chấm Band ${res.overall.toFixed(1)}!`;
      });
    }
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', mountSpeakingSelfCheckV91);
    } else {
      mountSpeakingSelfCheckV91();
    }
  }
})();
