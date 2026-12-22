export type JamoKind = "vowel" | "consonant"

export type Jamo = {
  id: string
  char: string
  romanization: string
  kind: JamoKind
  /** English sound comparison. Shown with the letter. */
  hint: string
  detail: string
}

export const JAMO: Jamo[] = [
  {
    id: "a",
    char: "ㅏ",
    romanization: "a",
    kind: "vowel",
    hint: "a in father",
    detail:
      "Hangul is the Korean alphabet. Open your mouth and say “ah”. In 아, the vowel ㅏ sits to the right of a silent ㅇ.",
  },
  {
    id: "eo",
    char: "ㅓ",
    romanization: "eo",
    kind: "vowel",
    hint: "roughly like the u in up",
    detail:
      "Try the vowel in “up” as a starting point. Your mouth is more open than for ㅗ, and your lips stay relaxed.",
  },
  {
    id: "o",
    char: "ㅗ",
    romanization: "o",
    kind: "vowel",
    hint: "o in go",
    detail: "A pure “oh”, shorter than English and without a “w” at the end. ㅗ sits under the consonant.",
  },
  {
    id: "u",
    char: "ㅜ",
    romanization: "u",
    kind: "vowel",
    hint: "oo in moon",
    detail: "Round your lips and say “oo” as in “moon”. ㅜ also sits under the consonant.",
  },
  {
    id: "eu",
    char: "ㅡ",
    romanization: "eu",
    kind: "vowel",
    hint: "oo said with flat lips",
    detail:
      "Keep your tongue high as for “oo” and relax your lips so they aren’t rounded. English has no exact match. ㅡ is a flat horizontal line.",
  },
  {
    id: "i",
    char: "ㅣ",
    romanization: "i",
    kind: "vowel",
    hint: "ee in see",
    detail: "Smile and say “ee”. ㅣ is a tall stroke on the right.",
  },
  {
    id: "ae",
    char: "ㅐ",
    romanization: "ae",
    kind: "vowel",
    hint: "an open “eh” sound",
    detail:
      "Open a little wider than for ㅔ. Many Seoul speakers pronounce both alike. Remember the shape as ㅏ plus ㅣ.",
  },
  {
    id: "e",
    char: "ㅔ",
    romanization: "e",
    kind: "vowel",
    hint: "e in bed",
    detail:
      "Try a steady “eh” with your tongue a little higher than for ㅐ. Remember the shape as ㅓ plus ㅣ.",
  },
  {
    id: "ya",
    char: "ㅑ",
    romanization: "ya",
    kind: "vowel",
    hint: "ya in yacht",
    detail: "ㅏ plus a y-glide. One extra tick turns “a” into “ya”.",
  },
  {
    id: "yeo",
    char: "ㅕ",
    romanization: "yeo",
    kind: "vowel",
    hint: "yu in yuck",
    detail: "Add a quick y sound to ㅓ, as at the start of “young”.",
  },
  {
    id: "yo",
    char: "ㅛ",
    romanization: "yo",
    kind: "vowel",
    hint: "yo in yoga",
    detail: "ㅗ with a y-glide. Add a second stroke to ㅗ to make ㅛ.",
  },
  {
    id: "yu",
    char: "ㅠ",
    romanization: "yu",
    kind: "vowel",
    hint: "the word you",
    detail: "Add a quick y sound to ㅜ. Listen for 유 at the start of 유리 (yuri), meaning glass.",
  },
  {
    id: "yae",
    char: "ㅒ",
    romanization: "yae",
    kind: "vowel",
    hint: "y + an open “eh”",
    detail: "ㅐ with a y-glide. Rare on its own. Recognize the extra tick and read it “yae”.",
  },
  {
    id: "ye",
    char: "ㅖ",
    romanization: "ye",
    kind: "vowel",
    hint: "ye in yes",
    detail: "ㅔ with a y-glide. In 세계 (segye), meaning world, 계 can sound like 게.",
  },
  {
    id: "wa",
    char: "ㅘ",
    romanization: "wa",
    kind: "vowel",
    hint: "w + ah",
    detail: "ㅗ and ㅏ written together. Say “wa”.",
  },
  {
    id: "wae",
    char: "ㅙ",
    romanization: "wae",
    kind: "vowel",
    hint: "we in wet, from o + ae",
    detail: "ㅗ plus ㅐ. Most speakers today say it like “we” in “wet”, same as ㅚ and ㅞ.",
  },
  {
    id: "oe",
    char: "ㅚ",
    romanization: "oe",
    kind: "vowel",
    hint: "we in wet, from o + i",
    detail: "ㅗ plus ㅣ. Older textbooks describe a rounded “eh”. Today it is usually “we” in “wet”.",
  },
  {
    id: "wo",
    char: "ㅝ",
    romanization: "wo",
    kind: "vowel",
    hint: "w + ㅓ",
    detail: "ㅜ plus ㅓ. Glide quickly from rounded lips into ㅓ, all in one syllable.",
  },
  {
    id: "we",
    char: "ㅞ",
    romanization: "we",
    kind: "vowel",
    hint: "we in wet, from u + e",
    detail: "ㅜ plus ㅔ. Also “we” in “wet” for most speakers now.",
  },
  {
    id: "wi",
    char: "ㅟ",
    romanization: "wi",
    kind: "vowel",
    hint: "wee in week",
    detail: "Say “wee”. You’ll hear it in 귀 (gwi), ear.",
  },
  {
    id: "ui",
    char: "ㅢ",
    romanization: "ui",
    kind: "vowel",
    hint: "eu sliding into ee",
    detail: "Start at ㅡ and slide into ㅣ. In 의자 (uija), chair, you can hear both parts.",
  },
  {
    id: "ieung",
    char: "ㅇ",
    romanization: "silent / ng",
    kind: "consonant",
    hint: "silent, or ng in sing",
    detail:
      "At the start of 아, ㅇ is silent. At the bottom of 강, it sounds like the “ng” in “sing”. Listen to both examples.",
  },
  {
    id: "g",
    char: "ㄱ",
    romanization: "g",
    kind: "consonant",
    hint: "plain g, often k-like at first",
    detail:
      "At the start of a word, ㄱ can sound closer to k. Between vowels it often sounds like g. At the end of a word, stop the k without a burst of air.",
  },
  {
    id: "n",
    char: "ㄴ",
    romanization: "n",
    kind: "consonant",
    hint: "n in no",
    detail: "Touch the ridge behind your upper teeth. Let air flow through your nose.",
  },
  {
    id: "d",
    char: "ㄷ",
    romanization: "d",
    kind: "consonant",
    hint: "plain d, often t-like at first",
    detail:
      "ㄷ can sound like t at the start of a word and more like d between vowels. A final ㄷ ends in an unreleased t.",
  },
  {
    id: "r",
    char: "ㄹ",
    romanization: "r/l",
    kind: "consonant",
    hint: "American tt in butter, or l",
    detail:
      "Between vowels, a quick flap — the American “tt” in “butter”, or a Spanish r. At the end of a word, keep your tongue tip at the ridge behind your upper teeth for a light l.",
  },
  {
    id: "m",
    char: "ㅁ",
    romanization: "m",
    kind: "consonant",
    hint: "m in mom",
    detail: "Bring your lips together and let air flow through your nose.",
  },
  {
    id: "b",
    char: "ㅂ",
    romanization: "b",
    kind: "consonant",
    hint: "plain b, often p-like at first",
    detail:
      "ㅂ can sound like p at the start of a word and more like b between vowels. A final ㅂ ends in an unreleased p.",
  },
  {
    id: "s",
    char: "ㅅ",
    romanization: "s",
    kind: "consonant",
    hint: "s in sun",
    detail:
      "A relaxed s. Before ㅣ it sounds like “sh”, so 시 is written si and sounds like “shee”. At the end of a word, ㅅ is an unreleased t.",
  },
  {
    id: "j",
    char: "ㅈ",
    romanization: "j",
    kind: "consonant",
    hint: "plain j, often ch-like at first",
    detail:
      "Listen for a softer onset than ㅊ. Between vowels it often sounds like j. At the end of a word it sounds like an unreleased t.",
  },
  {
    id: "h",
    char: "ㅎ",
    romanization: "h",
    kind: "consonant",
    hint: "h in hat",
    detail: "A light h, as in “hat”. It often softens between vowels.",
  },
  {
    id: "ch",
    char: "ㅊ",
    romanization: "ch",
    kind: "consonant",
    hint: "ch in chop",
    detail: "Like ㅈ, but with a clear puff of air. Feel it on your hand.",
  },
  {
    id: "k",
    char: "ㅋ",
    romanization: "k",
    kind: "consonant",
    hint: "k in kite",
    detail: "Like ㄱ, but with a puff of air. Stronger, and you can feel the breath.",
  },
  {
    id: "t",
    char: "ㅌ",
    romanization: "t",
    kind: "consonant",
    hint: "t in top",
    detail: "Like ㄷ, but with a puff of air.",
  },
  {
    id: "p",
    char: "ㅍ",
    romanization: "p",
    kind: "consonant",
    hint: "p in pop",
    detail: "Like ㅂ, but with a puff of air.",
  },
  {
    id: "kk",
    char: "ㄲ",
    romanization: "kk",
    kind: "consonant",
    hint: "tense kk, little air",
    detail:
      "Start with a firm closure and release straight into the vowel. The k in “ski” is a rough guide to how little air comes out.",
  },
  {
    id: "tt",
    char: "ㄸ",
    romanization: "tt",
    kind: "consonant",
    hint: "tense tt, little air",
    detail:
      "A tense ㄷ. Press the tip of your tongue firmly behind your upper teeth, then release with very little air.",
  },
  {
    id: "pp",
    char: "ㅃ",
    romanization: "pp",
    kind: "consonant",
    hint: "tense pp, little air",
    detail: "A tense ㅂ. Press your lips firmly together and release with very little air.",
  },
  {
    id: "ss",
    char: "ㅆ",
    romanization: "ss",
    kind: "consonant",
    hint: "a sharp, tense s",
    detail: "A tighter hiss than ㅅ. Your tongue presses harder.",
  },
  {
    id: "jj",
    char: "ㅉ",
    romanization: "jj",
    kind: "consonant",
    hint: "a tense j",
    detail: "A tense ㅈ, sharper and tighter than a plain j, with no puff of air.",
  },
]

const byId = new Map(JAMO.map((jamo) => [jamo.id, jamo]))
const byChar = new Map(JAMO.map((jamo) => [jamo.char, jamo]))

export function jamoById(id: string): Jamo {
  const jamo = byId.get(id)
  if (!jamo) throw new Error(`Unknown jamo id: ${id}`)
  return jamo
}

export function jamoByChar(char: string): Jamo | undefined {
  return byChar.get(char)
}
