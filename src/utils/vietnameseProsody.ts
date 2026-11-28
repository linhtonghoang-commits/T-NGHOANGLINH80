export type ToneName = 'ngang' | 'huyen' | 'sac' | 'hoi' | 'nga' | 'nang';
export type BangTrac = 'B' | 'T';

export interface AnalyzedSyllable {
  raw: string;
  clean: string;
  tone: ToneName;
  toneLabel: string;
  bangTrac: BangTrac;
  rime: string;
}

export interface LineCheckResult {
  lineIndex: number;
  expectedCount: 6 | 8;
  syllables: AnalyzedSyllable[];
  countOk: boolean;
  pos4Ok: boolean;
  pos6Ok: boolean;
  pos8Ok: boolean | null; // null for 6-syllable lines
  pos6vs8AlternationOk: boolean | null; // null for 6-syllable lines
  rhymeWithPrevOk: boolean | null; // null for line 0
  rhymeTargetWord: string | null;
  rhymeSourceWord: string | null;
  issues: string[];
}

const TONE_MARKS: Record<string, { tone: ToneName; label: string; bt: BangTrac }> = {
  '\u0300': { tone: 'huyen', label: 'Thanh huyền', bt: 'B' }, // grave
  '\u0301': { tone: 'sac', label: 'Thanh sắc', bt: 'T' },   // acute
  '\u0309': { tone: 'hoi', label: 'Thanh hỏi', bt: 'T' },   // hook above
  '\u0303': { tone: 'nga', label: 'Thanh ngã', bt: 'T' },   // tilde
  '\u0323': { tone: 'nang', label: 'Thanh nặng', bt: 'T' }, // dot below
};

const TONE_COMBINING_REGEX = /[\u0300\u0301\u0309\u0303\u0323]/g;

export function cleanWord(token: string): string {
  return token
    .trim()
    .replace(/^[.,!?;:"'“”‘’()[\]…—–-]+|[.,!?;:"'“”‘’()[\]…—–-]+$/g, '');
}

export function detectTone(word: string): { tone: ToneName; label: string; bt: BangTrac } {
  const cleaned = cleanWord(word).toLowerCase();
  if (!cleaned) {
    return { tone: 'ngang', label: 'Thanh ngang', bt: 'B' };
  }
  const nfd = cleaned.normalize('NFD');
  for (const ch of nfd) {
    if (TONE_MARKS[ch]) {
      return TONE_MARKS[ch];
    }
  }
  return { tone: 'ngang', label: 'Thanh ngang', bt: 'B' };
}

export function stripToneMarks(word: string): string {
  const nfd = word.toLowerCase().normalize('NFD');
  const withoutTone = nfd.replace(TONE_COMBINING_REGEX, '');
  return withoutTone.normalize('NFC');
}

const ONSETS_ORDERED = [
  'ngh',
  'ng',
  'nh',
  'ch',
  'gh',
  'kh',
  'ph',
  'th',
  'tr',
  'qu',
  'gi',
  'b',
  'c',
  'd',
  'đ',
  'g',
  'h',
  'k',
  'l',
  'm',
  'n',
  'p',
  'r',
  's',
  't',
  'v',
  'x',
];

const VOWELS = new Set([
  'a', 'ă', 'â', 'e', 'ê', 'i', 'o', 'ô', 'ơ', 'u', 'ư', 'y',
]);

export function extractVietnameseRhyme(word: string): string {
  const cleaned = cleanWord(word);
  if (!cleaned) return '';
  const base = stripToneMarks(cleaned);
  if (!base) return '';

  // Special case: "gì" or "gi" -> rime is "i"
  if (base === 'gi') return 'i';

  // Check multi-character onsets first
  for (const onset of ONSETS_ORDERED) {
    if (base.startsWith(onset)) {
      const rest = base.slice(onset.length);
      if (!rest) return base;
      // For "gi", if rest starts with a vowel (e.g. "gió" -> "o", "giang" -> "ang"), onset is "gi".
      // If rest starts with a consonant (e.g. "giữ" -> "ư", "gìn" -> "in"), onset is "g" and "i" belongs to rime!
      if (onset === 'gi') {
        if (VOWELS.has(rest[0])) {
          return rest;
        }
        return base.slice(1); // drop only 'g', keep 'i...'
      }
      // For "qu" (e.g. "quê" -> "ê", "quanh" -> "anh"), "qu" is the onset, except "quốc" -> "uốc"?
      // Actually in Vietnamese prosody, "qua" rhymes with "ta"/"nhà" (rime 'a'), "quê" rhymes with "về" (rime 'ê'), "quanh" rhymes with "xanh" (rime 'anh').
      if (onset === 'qu') {
        return rest;
      }
      return rest;
    }
  }

  return base;
}

export function doRhymesMatch(word1: string, word2: string): { match: boolean; exact: boolean } {
  const r1 = extractVietnameseRhyme(word1);
  const r2 = extractVietnameseRhyme(word2);
  if (!r1 || !r2) return { match: false, exact: false };
  if (r1 === r2) return { match: true, exact: true };

  // Equivalent final vowel spellings: i <-> y (e.g. "thì" / "kỳ", "mai" / "hay" -> wait ai vs ay are different in strict rhyme, only standalone i/y or uy/ui? No, standalone i == y)
  const norm = (r: string) => (r === 'y' ? 'i' : r);
  if (norm(r1) === norm(r2)) return { match: true, exact: true };

  return { match: false, exact: false };
}

export function analyzeLine(lineText: string): AnalyzedSyllable[] {
  const rawTokens = lineText
    .trim()
    .split(/\s+/)
    .filter((t) => cleanWord(t).length > 0);

  return rawTokens.map((raw) => {
    const clean = cleanWord(raw);
    const { tone, label, bt } = detectTone(clean);
    const rime = extractVietnameseRhyme(clean);
    return {
      raw,
      clean,
      tone,
      toneLabel: label,
      bangTrac: bt,
      rime,
    };
  });
}

export function analyzeLucBatPoem(lines: string[]): LineCheckResult[] {
  const results: LineCheckResult[] = [];

  for (let i = 0; i < lines.length; i++) {
    const expectedCount: 6 | 8 = i % 2 === 0 ? 6 : 8;
    const syllables = analyzeLine(lines[i]);
    const countOk = syllables.length === expectedCount;
    const issues: string[] = [];

    if (!countOk) {
      issues.push(`Dòng ${i + 1} cần đúng ${expectedCount} tiếng (hiện có ${syllables.length} tiếng).`);
    }

    const s4 = syllables[3];
    const s6 = syllables[5];
    const s8 = expectedCount === 8 ? syllables[7] : undefined;

    const pos4Ok = s4 ? s4.bangTrac === 'T' : false;
    if (s4 && !pos4Ok) {
      issues.push(`Tiếng thứ 4 ("${s4.clean}") nên mang thanh Trắc (sắc, hỏi, ngã, nặng).`);
    }

    const pos6Ok = s6 ? s6.bangTrac === 'B' : false;
    if (s6 && !pos6Ok) {
      issues.push(`Tiếng thứ 6 ("${s6.clean}") phải mang thanh Bằng (ngang hoặc huyền).`);
    }

    let pos8Ok: boolean | null = null;
    let pos6vs8AlternationOk: boolean | null = null;

    if (expectedCount === 8) {
      pos8Ok = s8 ? s8.bangTrac === 'B' : false;
      if (s8 && !pos8Ok) {
        issues.push(`Tiếng thứ 8 ("${s8.clean}") phải mang thanh Bằng (ngang hoặc huyền).`);
      }

      if (s6 && s8 && s6.bangTrac === 'B' && s8.bangTrac === 'B') {
        pos6vs8AlternationOk =
          (s6.tone === 'huyen' && s8.tone === 'ngang') ||
          (s6.tone === 'ngang' && s8.tone === 'huyen');
        if (!pos6vs8AlternationOk) {
          issues.push(
            `Trong dòng 8, tiếng 6 ("${s6.clean}") và tiếng 8 ("${s8.clean}") cần đối nhau giữa thanh huyền và thanh ngang.`
          );
        }
      } else {
        pos6vs8AlternationOk = false;
      }
    }

    // Rhyme check with previous line
    let rhymeWithPrevOk: boolean | null = null;
    let rhymeTargetWord: string | null = null;
    let rhymeSourceWord: string | null = null;

    if (i > 0 && s6) {
      const prevSyllables = results[i - 1]?.syllables ?? [];
      const prevExpected: 6 | 8 = (i - 1) % 2 === 0 ? 6 : 8;
      const prevAnchor = prevExpected === 6 ? prevSyllables[5] : prevSyllables[7];
      if (prevAnchor) {
        rhymeTargetWord = prevAnchor.clean;
        rhymeSourceWord = s6.clean;
        const match = doRhymesMatch(prevAnchor.clean, s6.clean);
        rhymeWithPrevOk = match.match;
        if (!rhymeWithPrevOk) {
          issues.push(
            `Tiếng thứ 6 ("${s6.clean}", vần "-${s6.rime}") chưa hiệp vần với tiếng cuối dòng trên ("${prevAnchor.clean}", vần "-${prevAnchor.rime}").`
          );
        }
      }
    }

    results.push({
      lineIndex: i,
      expectedCount,
      syllables,
      countOk,
      pos4Ok,
      pos6Ok,
      pos8Ok,
      pos6vs8AlternationOk,
      rhymeWithPrevOk,
      rhymeTargetWord,
      rhymeSourceWord,
      issues,
    });
  }

  return results;
}
