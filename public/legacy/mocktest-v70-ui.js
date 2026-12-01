/* ============================================================================
 * IELTS MASTERY STUDIO v70.0 — BAND 8.0+ READING, SPEAKING & 12 MOCK TESTS WIRING
 * Merges:
 *   - 24 new Cambridge-length Reading passages (r27–r50, 750–950w each) -> READING_PASSAGES
 *   - 32 new Speaking topics (s21–s52) -> SPEAKING_TOPICS (total 52 topics)
 *   - 8 new Full Mock Tests (mock5–mock12) -> MOCK_TESTS & #mockTestSelect (total 12 Full Mock Tests)
 * ============================================================================ */
(function () {
  'use strict';

  if (window.__V70_BAND8_SCRIPT_LOADED__) {
    if (typeof window.mergeV70Band8Expansion === 'function') window.mergeV70Band8Expansion();
    return;
  }
  window.__V70_BAND8_SCRIPT_LOADED__ = true;

  function mergeV70Band8Expansion() {
    // 1. Merge 24 new Reading passages (Mock 5–12)
    const batches = [
      window.READING_V70_M5, window.READING_V70_M6, window.READING_V70_M7, window.READING_V70_M8,
      window.READING_V70_M9, window.READING_V70_M10, window.READING_V70_M11, window.READING_V70_M12
    ];
    if (typeof READING_PASSAGES !== 'undefined' && Array.isArray(READING_PASSAGES)) {
      const existingR = new Set(READING_PASSAGES.map(p => p.id));
      batches.forEach(arr => {
        if (!Array.isArray(arr)) return;
        arr.forEach(p => {
          if (p && !existingR.has(p.id)) {
            READING_PASSAGES.push(p);
            existingR.add(p.id);
          }
        });
      });
      try { if (typeof renderReadingSelect === 'function') renderReadingSelect(); } catch (e) {}
    }

    // 2. Merge 32 new Speaking topics (s21–s52 -> 52 total)
    if (typeof SPEAKING_TOPICS !== 'undefined' && Array.isArray(SPEAKING_TOPICS) && Array.isArray(window.SPEAKING_V70_EXTRA)) {
      const existingS = new Set(SPEAKING_TOPICS.map(t => t.id));
      window.SPEAKING_V70_EXTRA.forEach(t => {
        if (t && !existingS.has(t.id)) {
          SPEAKING_TOPICS.push(t);
          existingS.add(t.id);
        }
      });
      try { if (typeof renderSpeakingSelect === 'function') renderSpeakingSelect(); } catch (e) {}
    }

    // 3. Register Mock Tests 5–12 (total 12 Full-Length Mock Tests)
    const newMocks = [
      { id: 'mock5',  name: 'Đề Thi thử số 5 — Band 7.5–8.5+ Cambridge Full-Length (40R ~2.460 từ + 40L)', readingIds: ['r27','r28','r29'], listeningIds: ['l-full-s1','l-full-s2','l-full-s3','l-full-s4'], writingTask1Id: 'wt1-2',  writingTask2Id: 'w3' },
      { id: 'mock6',  name: 'Đề Thi thử số 6 — Band 7.5–8.5+ Cambridge Full-Length (40R ~2.460 từ + 40L)', readingIds: ['r30','r31','r32'], listeningIds: ['l-full2-s1','l-full2-s2','l-full2-s3','l-full2-s4'], writingTask1Id: 'wt1-3',  writingTask2Id: 'w4' },
      { id: 'mock7',  name: 'Đề Thi thử số 7 — Band 7.5–8.5+ Cambridge Full-Length (40R ~2.460 từ + 40L)', readingIds: ['r33','r34','r35'], listeningIds: ['l-full3-s1','l-full3-s2','l-full3-s3','l-full3-s4'], writingTask1Id: 'wt1-4',  writingTask2Id: 'w5' },
      { id: 'mock8',  name: 'Đề Thi thử số 8 — Band 7.5–8.5+ Cambridge Full-Length (40R ~2.460 từ + 40L)', readingIds: ['r36','r37','r38'], listeningIds: ['l-full4-s1','l-full4-s2','l-full4-s3','l-full4-s4'], writingTask1Id: 'wt1-5',  writingTask2Id: 'w6' },
      { id: 'mock9',  name: 'Đề Thi thử số 9 — Band 7.5–8.5+ Cambridge Full-Length (40R ~2.460 từ + 40L)', readingIds: ['r39','r40','r41'], listeningIds: ['l-full-s1','l-full-s2','l-full-s3','l-full-s4'], writingTask1Id: 'wt1-6',  writingTask2Id: 'w7' },
      { id: 'mock10', name: 'Đề Thi thử số 10 — Band 7.5–8.5+ Cambridge Full-Length (40R ~2.460 từ + 40L)', readingIds: ['r42','r43','r44'], listeningIds: ['l-full2-s1','l-full2-s2','l-full2-s3','l-full2-s4'], writingTask1Id: 'wt1-7',  writingTask2Id: 'w8' },
      { id: 'mock11', name: 'Đề Thi thử số 11 — Band 7.5–8.5+ Cambridge Full-Length (40R ~2.460 từ + 40L)', readingIds: ['r45','r46','r47'], listeningIds: ['l-full3-s1','l-full3-s2','l-full3-s3','l-full3-s4'], writingTask1Id: 'wt1-10', writingTask2Id: 'w9' },
      { id: 'mock12', name: 'Đề Thi thử số 12 — Band 7.5–8.5+ Cambridge Full-Length (40R ~2.460 từ + 40L)', readingIds: ['r48','r49','r50'], listeningIds: ['l-full4-s1','l-full4-s2','l-full4-s3','l-full4-s4'], writingTask1Id: 'wt1-11', writingTask2Id: 'w10' }
    ];

    if (typeof MOCK_TESTS !== 'undefined' && MOCK_TESTS) {
      const sel = document.getElementById('mockTestSelect');
      newMocks.forEach(m => {
        if (!MOCK_TESTS[m.id] || !MOCK_TESTS[m.id]._v70Cambridge) {
          MOCK_TESTS[m.id] = {
            id: m.id,
            name: m.name,
            readingIds: m.readingIds,
            readingMinutes: 60,
            listeningIds: m.listeningIds,
            listeningMinutes: 30,
            writingT1Id: m.writingTask1Id,
            writingTask1Id: m.writingTask1Id,
            writingT2Id: m.writingTask2Id,
            writingTask2Id: m.writingTask2Id,
            writingMinutes: 60,
            _v70Cambridge: true
          };
        }
        if (sel) {
          let opt = sel.querySelector(`option[value="${m.id}"]`);
          if (!opt) {
            opt = document.createElement('option');
            opt.value = m.id;
            sel.appendChild(opt);
          }
          opt.textContent = m.name;
        }
      });
    }
  }

  window.mergeV70Band8Expansion = mergeV70Band8Expansion;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(mergeV70Band8Expansion, 40));
  } else {
    setTimeout(mergeV70Band8Expansion, 40);
  }
})();
