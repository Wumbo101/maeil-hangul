import { jamoById, type Jamo } from "./jamo"

export type Vocab = {
  hangul: string
  romanization: string
  meaning: string
}

export type BuildTarget = {
  hangul: string
  /** English gloss. Syllables that aren't full words still get an honest reading gloss. */
  meaning: string
  lexical: boolean
}

export type ConceptCard = {
  title: string
  body: string
  examples?: { hangul: string; caption: string }[]
  table?: { label: string; value: string }[]
}

export type Lesson = {
  boss?: boolean
  listening?: boolean
  sprint?: boolean
  id: string
  section: string
  title: string
  blurb: string
  hero: string
  minutes: number
  newJamo: string[]
  concept?: ConceptCard
  words: Vocab[]
  builds: BuildTarget[]
}

import { sets } from "./sets"
import { romanize } from "../lib/hangul"
const originals: Lesson[] = [
  {
    id: "four-vowels",
    section: "Vowels",
    title: "Basic vowels",
    blurb: "Listen to four vowel sounds and learn which way each stroke points.",
    hero: "ㅏ",
    minutes: 4,
    newJamo: ["a", "eo", "o", "u"],
    words: [],
    builds: [],
  },
  {
    id: "line-vowels",
    section: "Vowels",
    title: "Line vowels",
    blurb: "One tall line, one flat line.",
    hero: "ㅣ",
    minutes: 3,
    newJamo: ["i", "eu"],
    words: [],
    builds: [],
  },
  {
    id: "silent-ieung",
    section: "Vowels",
    title: "Silent ㅇ",
    blurb: "How a vowel gets a block of its own.",
    hero: "ㅇ",
    minutes: 5,
    newJamo: ["ieung"],
    concept: {
      title: "One block per syllable",
      body: "A Korean syllable starts with a consonant letter. A syllable that begins with a vowel sound starts with silent ㅇ. A vertical vowel goes on the right (ㅇ + ㅏ → 아). A horizontal vowel goes below (ㅇ + ㅗ → 오).",
      examples: [
        { hangul: "아", caption: "a · ah!" },
        { hangul: "어", caption: "eo · uh…" },
        { hangul: "오", caption: "o · five" },
        { hangul: "이", caption: "i · tooth; this" },
      ],
    },
    words: [
      { hangul: "오", romanization: "o", meaning: "five (Sino-Korean)" },
      { hangul: "아이", romanization: "ai", meaning: "child" },
      { hangul: "오이", romanization: "oi", meaning: "cucumber" },
    ],
    builds: [
      { hangul: "아", meaning: "a", lexical: false },
      { hangul: "어", meaning: "eo", lexical: false },
      { hangul: "오", meaning: "five (Sino-Korean)", lexical: true },
      { hangul: "우", meaning: "u", lexical: false },
      { hangul: "으", meaning: "eu", lexical: false },
      { hangul: "이", meaning: "tooth; this", lexical: true },
    ],
  },
  {
    id: "g-n-m",
    section: "Consonants",
    title: "First consonants",
    blurb: "g, n, and m — three consonants you can already read words with.",
    hero: "ㄱ",
    minutes: 5,
    newJamo: ["g", "n", "m"],
    words: [
      { hangul: "나무", romanization: "namu", meaning: "tree" },
      { hangul: "어머니", romanization: "eomeoni", meaning: "mother" },
      { hangul: "누구", romanization: "nugu", meaning: "who" },
      { hangul: "아기", romanization: "agi", meaning: "baby" },
      { hangul: "고구마", romanization: "goguma", meaning: "sweet potato" },
      { hangul: "누나", romanization: "nuna", meaning: "older sister (male speaker)" },
      { hangul: "이모", romanization: "imo", meaning: "aunt (mother’s sister)" },
    ],
    builds: [
      { hangul: "가", meaning: "go (informal)", lexical: true },
      { hangul: "나", meaning: "I; me", lexical: true },
      { hangul: "무", meaning: "radish", lexical: true },
    ],
  },
  {
    id: "d-r-b-s",
    section: "Consonants",
    title: "Four more consonants",
    blurb: "Practice ㄷ, ㄹ, ㅂ and ㅅ in words like 바다 (sea).",
    hero: "ㄹ",
    minutes: 6,
    newJamo: ["d", "r", "b", "s"],
    words: [
      { hangul: "바다", romanization: "bada", meaning: "sea" },
      { hangul: "나라", romanization: "nara", meaning: "country" },
      { hangul: "나비", romanization: "nabi", meaning: "butterfly" },
      { hangul: "다리", romanization: "dari", meaning: "leg; bridge" },
      { hangul: "머리", romanization: "meori", meaning: "head; hair" },
      { hangul: "우리", romanization: "uri", meaning: "we; our" },
      { hangul: "비", romanization: "bi", meaning: "rain" },
      { hangul: "소", romanization: "so", meaning: "cow" },
      { hangul: "버스", romanization: "beoseu", meaning: "bus" },
      { hangul: "바나나", romanization: "banana", meaning: "banana" },
      { hangul: "소리", romanization: "sori", meaning: "sound" },
      { hangul: "비누", romanization: "binu", meaning: "soap" },
      { hangul: "도시", romanization: "dosi", meaning: "city" },
      { hangul: "미소", romanization: "miso", meaning: "smile" },
    ],
    builds: [
      { hangul: "비", meaning: "rain", lexical: true },
      { hangul: "소", meaning: "cow", lexical: true },
      { hangul: "다", meaning: "all", lexical: true },
    ],
  },
  {
    id: "j-h",
    section: "Consonants",
    title: "ㅈ and ㅎ",
    blurb: "Meet ㅈ and ㅎ in words for family, animals and everyday things.",
    hero: "ㅈ",
    minutes: 5,
    newJamo: ["j", "h"],
    words: [
      { hangul: "모자", romanization: "moja", meaning: "hat; cap" },
      { hangul: "아버지", romanization: "abeoji", meaning: "father" },
      { hangul: "하나", romanization: "hana", meaning: "one (native Korean)" },
      { hangul: "주스", romanization: "juseu", meaning: "juice" },
      { hangul: "사자", romanization: "saja", meaning: "lion" },
      { hangul: "호수", romanization: "hosu", meaning: "lake" },
      { hangul: "오후", romanization: "ohu", meaning: "afternoon" },
      { hangul: "하마", romanization: "hama", meaning: "hippo" },
    ],
    builds: [
      { hangul: "하", meaning: "verb stem in 하다 (to do)", lexical: true },
      { hangul: "주", meaning: "week", lexical: true },
    ],
  },
  {
    id: "aspirated",
    section: "Consonants",
    title: "Airy consonants",
    blurb: "ㅊ ㅋ ㅌ ㅍ — the same family, with a puff of air.",
    hero: "ㅋ",
    minutes: 5,
    newJamo: ["ch", "k", "t", "p"],
    words: [
      { hangul: "코", romanization: "ko", meaning: "nose" },
      { hangul: "차", romanization: "cha", meaning: "tea; car" },
      { hangul: "커피", romanization: "keopi", meaning: "coffee" },
      { hangul: "포도", romanization: "podo", meaning: "grapes" },
      { hangul: "피자", romanization: "pija", meaning: "pizza" },
      { hangul: "기차", romanization: "gicha", meaning: "train" },
      { hangul: "키", romanization: "ki", meaning: "height; key" },
      { hangul: "파", romanization: "pa", meaning: "green onion" },
      { hangul: "아파트", romanization: "apateu", meaning: "apartment" },
      { hangul: "카드", romanization: "kadeu", meaning: "card" },
      { hangul: "고추", romanization: "gochu", meaning: "chili pepper" },
    ],
    builds: [
      { hangul: "코", meaning: "nose", lexical: true },
      { hangul: "차", meaning: "tea; car", lexical: true },
      { hangul: "키", meaning: "height; key", lexical: true },
      { hangul: "파", meaning: "green onion", lexical: true },
    ],
  },
  {
    id: "ae-e",
    section: "Combinations",
    title: "ㅐ and ㅔ",
    blurb: "Two spellings that often sound alike in Seoul.",
    hero: "ㅐ",
    minutes: 5,
    newJamo: ["ae", "e"],
    words: [
      { hangul: "개", romanization: "gae", meaning: "dog" },
      { hangul: "새", romanization: "sae", meaning: "bird; new" },
      { hangul: "네", romanization: "ne", meaning: "yes" },
      { hangul: "해", romanization: "hae", meaning: "sun; year" },
      { hangul: "노래", romanization: "norae", meaning: "song" },
      { hangul: "가게", romanization: "gage", meaning: "shop" },
      { hangul: "케이크", romanization: "keikeu", meaning: "cake" },
      { hangul: "배", romanization: "bae", meaning: "pear; boat; belly" },
      { hangul: "고래", romanization: "gorae", meaning: "whale" },
      { hangul: "개미", romanization: "gaemi", meaning: "ant" },
      { hangul: "카메라", romanization: "kamera", meaning: "camera" },
    ],
    builds: [
      { hangul: "개", meaning: "dog", lexical: true },
      { hangul: "새", meaning: "bird; new", lexical: true },
      { hangul: "네", meaning: "yes", lexical: true },
      { hangul: "해", meaning: "sun; year", lexical: true },
    ],
  },
  {
    id: "y-vowels",
    section: "Combinations",
    title: "Y vowels",
    blurb: "Add a tick, add a y.",
    hero: "ㅛ",
    minutes: 6,
    newJamo: ["ya", "yeo", "yo", "yu", "yae", "ye"],
    words: [
      { hangul: "여우", romanization: "yeou", meaning: "fox" },
      { hangul: "여자", romanization: "yeoja", meaning: "woman" },
      { hangul: "이야기", romanization: "iyagi", meaning: "story" },
      { hangul: "야구", romanization: "yagu", meaning: "baseball" },
      { hangul: "자유", romanization: "jayu", meaning: "freedom" },
      { hangul: "교사", romanization: "gyosa", meaning: "teacher" },
      { hangul: "표", romanization: "pyo", meaning: "ticket" },
      { hangul: "세계", romanization: "segye", meaning: "world" },
      { hangul: "혀", romanization: "hyeo", meaning: "tongue" },
      { hangul: "이유", romanization: "iyu", meaning: "reason" },
      { hangul: "유리", romanization: "yuri", meaning: "glass" },
    ],
    builds: [
      { hangul: "표", meaning: "ticket", lexical: true },
      { hangul: "혀", meaning: "tongue", lexical: true },
      { hangul: "야", meaning: "hey", lexical: true },
    ],
  },
  {
    id: "w-vowels",
    section: "Combinations",
    title: "Vowel pairs",
    blurb: "ㅗ or ㅜ fused with another vowel, plus ㅢ.",
    hero: "ㅘ",
    minutes: 6,
    newJamo: ["wa", "wae", "oe", "wo", "we", "wi", "ui"],
    words: [
      { hangul: "사과", romanization: "sagwa", meaning: "apple; apology" },
      { hangul: "과자", romanization: "gwaja", meaning: "snack" },
      { hangul: "뭐", romanization: "mwo", meaning: "what" },
      { hangul: "왜", romanization: "wae", meaning: "why" },
      { hangul: "귀", romanization: "gwi", meaning: "ear" },
      { hangul: "의자", romanization: "uija", meaning: "chair" },
      { hangul: "돼지", romanization: "dwaeji", meaning: "pig" },
      { hangul: "회사", romanization: "hoesa", meaning: "company" },
      { hangul: "뒤", romanization: "dwi", meaning: "behind" },
      { hangul: "의사", romanization: "uisa", meaning: "doctor" },
      { hangul: "위", romanization: "wi", meaning: "above; stomach" },
    ],
    builds: [
      { hangul: "왜", meaning: "why", lexical: true },
      { hangul: "뭐", meaning: "what", lexical: true },
      { hangul: "귀", meaning: "ear", lexical: true },
      { hangul: "와", meaning: "wow", lexical: true },
    ],
  },
  {
    id: "batchim",
    section: "Finals",
    title: "Batchim",
    blurb: "Learn the seven sounds of final consonants.",
    hero: "한",
    minutes: 7,
    newJamo: [],
    concept: {
      title: "A consonant underneath",
      body: "A consonant at the bottom of a block is called 받침 (batchim). At a pause, a final consonant has one of seven sounds. Only k, t and p stop without a puff of air. Keep n, m, ng and l audible. A following syllable can change the sound.",
      examples: [
        { hangul: "국", caption: "guk · soup" },
        { hangul: "눈", caption: "nun · eye; snow" },
        { hangul: "물", caption: "mul · water" },
        { hangul: "집", caption: "jip · house" },
      ],
      table: [
        { label: "ㄱ ㅋ ㄲ", value: "k" },
        { label: "ㄴ", value: "n" },
        { label: "ㄷ ㅅ ㅆ ㅈ ㅊ ㅌ ㅎ", value: "t" },
        { label: "ㄹ", value: "l" },
        { label: "ㅁ", value: "m" },
        { label: "ㅂ ㅍ", value: "p" },
        { label: "ㅇ", value: "ng" },
      ],
    },
    words: [
      { hangul: "물", romanization: "mul", meaning: "water" },
      { hangul: "불", romanization: "bul", meaning: "fire" },
      { hangul: "눈", romanization: "nun", meaning: "eye; snow" },
      { hangul: "손", romanization: "son", meaning: "hand" },
      { hangul: "발", romanization: "bal", meaning: "foot" },
      { hangul: "산", romanization: "san", meaning: "mountain" },
      { hangul: "달", romanization: "dal", meaning: "moon; month" },
      { hangul: "집", romanization: "jip", meaning: "house; home" },
      { hangul: "밥", romanization: "bap", meaning: "cooked rice; meal" },
      { hangul: "입", romanization: "ip", meaning: "mouth" },
      { hangul: "강", romanization: "gang", meaning: "river" },
      { hangul: "방", romanization: "bang", meaning: "room" },
      { hangul: "책", romanization: "chaek", meaning: "book" },
      { hangul: "국", romanization: "guk", meaning: "soup" },
      { hangul: "한국", romanization: "Hanguk", meaning: "Korea" },
      { hangul: "사람", romanization: "saram", meaning: "person" },
      { hangul: "사랑", romanization: "sarang", meaning: "love" },
      { hangul: "오늘", romanization: "oneul", meaning: "today" },
      { hangul: "친구", romanization: "chingu", meaning: "friend" },
      { hangul: "아침", romanization: "achim", meaning: "morning" },
      { hangul: "이름", romanization: "ireum", meaning: "name" },
      { hangul: "마음", romanization: "maeum", meaning: "heart; feelings" },
      { hangul: "학생", romanization: "haksaeng", meaning: "student" },
      { hangul: "옷", romanization: "ot", meaning: "clothes" },
      { hangul: "낮", romanization: "nat", meaning: "daytime" },
    ],
    builds: [
      { hangul: "국", meaning: "soup", lexical: true },
      { hangul: "눈", meaning: "eye; snow", lexical: true },
      { hangul: "물", meaning: "water", lexical: true },
      { hangul: "집", meaning: "house; home", lexical: true },
      { hangul: "강", meaning: "river", lexical: true },
      { hangul: "산", meaning: "mountain", lexical: true },
    ],
  },
  {
    id: "doubles",
    section: "Finals",
    title: "Tense doubles",
    blurb: "Compare plain consonants with ㄲ, ㄸ, ㅃ, ㅆ and ㅉ.",
    hero: "ㄲ",
    minutes: 5,
    newJamo: ["kk", "tt", "pp", "ss", "jj"],
    concept: {
      title: "Tense twins",
      body: "Say a tense consonant with a firm onset. Compare 가, 카 and 까. Listen for the burst of air in 카 and the tight start in 까. In 있어요, final ㅆ links to the next vowel, so you hear [이써요].",
      examples: [
        { hangul: "가", caption: "ga · plain" },
        { hangul: "카", caption: "ka · aspirated" },
        { hangul: "까", caption: "kka · tense" },
        { hangul: "있어요", caption: "isseoyo · there is" },
      ],
    },
    words: [
      { hangul: "빵", romanization: "ppang", meaning: "bread" },
      { hangul: "꿈", romanization: "kkum", meaning: "dream" },
      { hangul: "꽃", romanization: "kkot", meaning: "flower" },
      { hangul: "딸", romanization: "ttal", meaning: "daughter" },
      { hangul: "쌀", romanization: "ssal", meaning: "uncooked rice" },
      { hangul: "떡", romanization: "tteok", meaning: "rice cake" },
      { hangul: "꼬리", romanization: "kkori", meaning: "tail" },
      { hangul: "있어요", romanization: "isseoyo", meaning: "there is / I have" },
      { hangul: "아저씨", romanization: "ajeossi", meaning: "middle-aged man" },
    ],
    builds: [
      { hangul: "빵", meaning: "bread", lexical: true },
      { hangul: "꿈", meaning: "dream", lexical: true },
      { hangul: "꽃", meaning: "flower", lexical: true },
      { hangul: "떡", meaning: "rice cake", lexical: true },
    ],
  },
  {
    id: "real-words",
    section: "Reading",
    title: "Real words",
    blurb: "Greetings, places, food, and the name of the alphabet.",
    hero: "한",
    minutes: 6,
    newJamo: [],
    concept: {
      title: "You can read this",
      body: "Letters can change sound between blocks. In 감사합니다, ㅂ before ㄴ sounds like ㅁ, so you hear [감사함니다]. In 학교, the second ㄱ sounds tense [학꾜].",
      examples: [
        { hangul: "감사합니다", caption: "gamsahamnida · thank you" },
        { hangul: "학교", caption: "hakgyo · school" },
        { hangul: "한글", caption: "hangeul · Hangul" },
        { hangul: "안녕하세요", caption: "annyeonghaseyo · hello" },
      ],
    },
    words: [
      { hangul: "안녕하세요", romanization: "annyeonghaseyo", meaning: "hello" },
      { hangul: "감사합니다", romanization: "gamsahamnida", meaning: "thank you" },
      { hangul: "서울", romanization: "Seoul", meaning: "Seoul" },
      { hangul: "내일", romanization: "naeil", meaning: "tomorrow" },
      { hangul: "어제", romanization: "eoje", meaning: "yesterday" },
      { hangul: "고양이", romanization: "goyangi", meaning: "cat" },
      { hangul: "강아지", romanization: "gangaji", meaning: "puppy" },
      { hangul: "비빔밥", romanization: "bibimbap", meaning: "bibimbap (mixed rice)" },
      { hangul: "김치", romanization: "gimchi", meaning: "kimchi" },
      { hangul: "선생님", romanization: "seonsaengnim", meaning: "teacher (respectful)" },
      { hangul: "학교", romanization: "hakgyo", meaning: "school" },
      { hangul: "한글", romanization: "hangeul", meaning: "Hangul, the Korean alphabet" },
      { hangul: "둘", romanization: "dul", meaning: "two" },
      { hangul: "셋", romanization: "set", meaning: "three" },
    ],
    builds: [
      { hangul: "한", meaning: "one (before a noun or counter)", lexical: true },
      { hangul: "글", meaning: "writing", lexical: true },
    ],
  },
]

const stages = ["Beginner", "Foundations", "Intermediate", "Advanced", "Reading", "Mastery"]
const anchors = [1, 2, 3, 4, 6, 7, 8, 9, 13, 14, 21, 31, 41]
const checkpoints = [
  "First sounds",
  "Letter mix",
  "Vowel pairs",
  "Block reader",
  "Final sounds",
  "Sound changes",
  "Tense sounds",
  "Sound detective",
  "Out and about",
  "Everyday reading",
  "Quick recognition",
  "Final challenge",
]
export const LESSONS: Lesson[] = Array.from({ length: 60 }, (_, i) => {
  const n = i + 1,
    section = stages[Math.floor(i / 10)]
  const original = originals[anchors.indexOf(n)]
  if (original) return { ...original, section }
  const base = { section, minutes: 4, newJamo: [], builds: [] }
  if (n % 5 === 0) {
    const body =
      "Score at least 8 out of 10 on your first tries to unlock the next step. Questions cover the previous four lessons. You can retry as often as you like."
    return {
      ...base,
      id: "boss-" + n,
      boss: true,
      title: "Boss · " + checkpoints[n / 5 - 1],
      hero: "★",
      blurb: body,
      concept: { title: "Ready for the challenge?", body },
      words: [],
    }
  }
  const [, title, blurb, list] = sets.find((row) => row.startsWith(n + "|"))!.split("|")
  const words = list.split(" ").map((pair) => {
    const [hangul, meaning] = pair.replaceAll("_", " ").split("=")
    return { hangul, meaning, romanization: romanize(hangul) }
  })
  const sprint = [52, 54, 57].includes(n)
  return {
    ...base,
    id: "reading-" + n,
    title,
    blurb,
    hero: words[0].hangul[0],
    concept: {
      title,
      body: blurb + (sprint ? " Try to finish in 45 seconds. Take longer if you need to." : ""),
    },
    words,
    sprint,
    listening: [27, 28, 29, 32, 34, 37, 38, 51, 53, 56, 58, 59].includes(n),
  }
})

export function lessonById(id: string): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.id === id)
}

export function lessonIndex(id: string): number {
  return LESSONS.findIndex((lesson) => lesson.id === id)
}

export function learnedJamo(throughIndex: number): Jamo[] {
  const ids: string[] = []
  for (let i = 0; i <= throughIndex && i < LESSONS.length; i++) {
    ids.push(...LESSONS[i].newJamo)
  }
  return ids.map((id) => jamoById(id))
}

export function taughtChars(throughIndex: number): Set<string> {
  return new Set(learnedJamo(throughIndex).map((jamo) => jamo.char))
}

export function isLessonUnlocked(completedIds: readonly string[], lessonId: string): boolean {
  const index = lessonIndex(lessonId)
  if (index < 0) return false
  return completedIds.includes(lessonId) || nextLesson(completedIds)?.id === lessonId
}

export function nextLesson(completedIds: readonly string[]): Lesson | null {
  return LESSONS.find((lesson) => !completedIds.includes(lesson.id)) ?? null
}
