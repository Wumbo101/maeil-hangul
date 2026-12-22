import { jamoByChar, jamoById, type Jamo } from "../data/jamo"
import { learnedJamo, lessonIndex, LESSONS, type BuildTarget, type Lesson, type Vocab } from "../data/lessons"
import { composeSyllable, decomposeSyllable, isValidFinal, romanize } from "./hangul"
import { hashSeed, mulberry32, shuffle } from "./rng"
import { jamoCardId, syllableCardId, wordCardId, type SrsCard } from "./srs"

export type Choice = {
  id: string
  title: string
  detail?: string
  hangul?: boolean
}

export type BuildSpec = {
  initial: string
  medial: string
  final: string
  initialChoices: string[]
  medialChoices: string[]
  finalChoices: string[]
}

export type Exercise = {
  id: string
  listen?: string
  kind: "listen" | "match" | "char-to-sound" | "sound-to-char" | "build" | "read"
  prompt: string
  note?: string
  character?: string
  romanization?: string
  meaning?: string
  choices?: Choice[]
  answerId?: string
  build?: BuildSpec
  explain: string
  focusIds: string[]
}

function pickChoices(answer: string, pool: string[], count: number, rng: () => number): string[] {
  const unique = [...new Set(pool.filter((item) => item && item !== answer))]
  return shuffle([answer, ...shuffle(unique, rng).slice(0, Math.max(0, count - 1))], rng)
}

function sameKindFirst(jamo: Jamo, pool: Jamo[], rng: () => number, count: number): Jamo[] {
  const same = pool.filter((item) => item.id !== jamo.id && item.kind === jamo.kind)
  const other = pool.filter((item) => item.id !== jamo.id && item.kind !== jamo.kind)
  const distractors = [...shuffle(same, rng), ...shuffle(other, rng)].slice(0, count - 1)
  return shuffle([jamo, ...distractors], rng)
}

function charToSound(jamo: Jamo, pool: Jamo[], rng: () => number, id: string): Exercise {
  const options = sameKindFirst(jamo, pool, rng, 4)
  return {
    id,
    kind: "char-to-sound",
    prompt: "Which guide matches this letter?",
    character: jamo.char,
    romanization: jamo.romanization,
    choices: options.map((item) => ({
      id: item.id,
      title: item.romanization,
      detail: item.hint,
    })),
    answerId: jamo.id,
    explain: `${jamo.char} is ${jamo.romanization} — ${jamo.hint}.`,
    focusIds: [jamoCardId(jamo.id)],
  }
}

function soundToChar(jamo: Jamo, pool: Jamo[], rng: () => number, id: string): Exercise {
  const options = sameKindFirst(jamo, pool, rng, 4)
  return {
    id,
    kind: "sound-to-char",
    prompt: `Which letter is “${jamo.romanization}”?`,
    note: jamo.hint,
    romanization: jamo.romanization,
    choices: options.map((item) => ({
      id: item.id,
      title: item.char,
      hangul: true,
    })),
    answerId: jamo.id,
    explain: `${jamo.romanization} (${jamo.hint}) is written ${jamo.char}.`,
    focusIds: [jamoCardId(jamo.id)],
  }
}

function buildExercise(target: BuildTarget, pool: Jamo[], rng: () => number, id: string): Exercise {
  const parts = decomposeSyllable(target.hangul)
  if (!parts || [...target.hangul].length !== 1) {
    throw new Error(`Build target must be one syllable: ${target.hangul}`)
  }
  const consonants = pool.filter((item) => item.kind === "consonant").map((item) => item.char)
  const vowels = pool.filter((item) => item.kind === "vowel").map((item) => item.char)
  const finals = consonants.filter((char) => isValidFinal(char))
  const bits = [parts.initial, parts.medial, parts.final].filter(Boolean)
  const gloss = target.lexical ? `It means ${target.meaning}.` : `Read it as “${target.meaning}”.`
  return {
    id,
    kind: "build",
    prompt: target.lexical ? "Build this word" : "Build this syllable",
    character: target.hangul,
    romanization: romanize(target.hangul),
    meaning: target.meaning,
    note: target.lexical ? target.meaning : "Start with silent ㅇ",
    build: {
      initial: parts.initial,
      medial: parts.medial,
      final: parts.final,
      initialChoices: pickChoices(parts.initial, consonants, 5, rng),
      medialChoices: pickChoices(parts.medial, vowels, 6, rng),
      finalChoices: parts.final ? pickChoices(parts.final, finals, 5, rng) : [],
    },
    explain: `${target.hangul} is ${bits.join(" + ")}. ${gloss}`,
    focusIds: [syllableCardId(target.hangul)],
  }
}

function readingPool(words: Vocab[], pool: Jamo[], rng: () => number): string[] {
  const readings = new Set(words.map((word) => word.romanization))
  const consonants = pool.filter((item) => item.kind === "consonant")
  const vowels = pool.filter((item) => item.kind === "vowel")
  if (consonants.length === 0 || vowels.length === 0) return [...readings]
  for (let n = 0; n < 24; n++) {
    const initial = consonants[Math.floor(rng() * consonants.length)]
    const medial = vowels[Math.floor(rng() * vowels.length)]
    readings.add(romanize(composeSyllable(initial.char, medial.char)))
  }
  return [...readings]
}

function readExercise(word: Vocab, bank: string[], rng: () => number, id: string): Exercise {
  const distractors = shuffle(
    bank.filter((reading) => reading.toLowerCase() !== word.romanization.toLowerCase()),
    rng,
  ).slice(0, 3)
  return {
    id,
    kind: "read",
    prompt: "Which romanization matches this word?",
    character: word.hangul,
    romanization: word.romanization,
    meaning: word.meaning,
    note: word.meaning,
    choices: shuffle([word.romanization, ...distractors], rng).map((reading) => ({
      id: reading,
      title: reading,
    })),
    answerId: word.romanization,
    explain: `${word.hangul} is read ${word.romanization}. It means ${word.meaning}.`,
    focusIds: [wordCardId(word.hangul)],
  }
}

function takeBalanced(items: Exercise[], count: number, rng: () => number, newLetters: string[]): Exercise[] {
  const groups = new Map<Exercise["kind"], Exercise[]>()
  for (const item of items) {
    const list = groups.get(item.kind) ?? []
    list.push(item)
    groups.set(item.kind, list)
  }
  const picked: Exercise[] = []
  const seen = new Set<string>()
  // Reserve one question for each new letter before sampling extra vocabulary.
  for (const [index, id] of shuffle(newLetters, rng).entries()) {
    const kind = index % 2 === 0 ? "char-to-sound" : "sound-to-char"
    const question = groups.get(kind)?.find((item) => item.focusIds.includes(jamoCardId(id)))
    if (question) {
      picked.push(question)
      seen.add(question.id)
    }
  }
  for (const kind of shuffle([...groups.keys()], rng)) {
    if (picked.some((item) => item.kind === kind)) continue
    const group = shuffle(groups.get(kind) ?? [], rng)
    const first = group[0]
    if (!first) continue
    picked.push(first)
    seen.add(first.id)
  }
  for (const item of shuffle(items, rng)) {
    if (picked.length >= count) break
    if (seen.has(item.id)) continue
    picked.push(item)
    seen.add(item.id)
  }
  return shuffle(picked, rng).slice(0, count)
}

function match(word: Vocab, words: Vocab[], rng: () => number, id: string, listen = false): Exercise {
  const reverse = listen || rng() < 0.5
  const options = pickChoices(
    word.hangul,
    words.filter((w) => w.meaning !== word.meaning).map((w) => w.hangul),
    4,
    rng,
  )
  return {
    id,
    kind: listen ? "listen" : "match",
    prompt: listen
      ? "Which one do you hear?"
      : reverse
        ? "Find the Korean for “" + word.meaning + "”"
        : "What does this mean?",
    character: reverse ? undefined : word.hangul,
    listen: listen ? word.hangul : undefined,
    meaning: word.meaning,
    choices: options.map((h) => ({
      id: h,
      title: reverse ? h : words.find((w) => w.hangul === h)!.meaning,
      hangul: reverse,
    })),
    answerId: word.hangul,
    explain: word.hangul + " · " + word.meaning,
    focusIds: [wordCardId(word.hangul)],
  }
}

function hearLetter(j: Jamo, pool: Jamo[], rng: () => number, id: string): Exercise {
  const similar = ["ㅐㅔ", "ㅒㅖ", "ㅚㅙㅞ", "ㅏㅇ"]
  const options = sameKindFirst(
    j,
    pool.filter((k) => !similar.some((group) => group.includes(j.char) && group.includes(k.char))),
    rng,
    4,
  )
  return {
    id,
    kind: "listen",
    prompt:
      j.kind === "consonant" ? "Which consonant starts this block?" : "Which vowel is in the first block?",
    note:
      j.kind === "consonant"
        ? "The vowel is ㅏ. If you hear only the vowel, choose silent ㅇ."
        : "Listen only to the first syllable.",
    listen: j.char,
    choices: options.map((k) => ({ id: k.id, title: k.char, hangul: true })),
    answerId: j.id,
    explain:
      j.char === "ㅇ"
        ? "아 begins with silent ㅇ."
        : j.char === "ㅠ"
          ? "유리 starts with 유, which uses ㅠ."
          : "The example uses " + j.char + ".",
    focusIds: [jamoCardId(j.id)],
  }
}

export function buildLessonExercises(lesson: Lesson, attempt: number): Exercise[] {
  const index = lessonIndex(lesson.id)
  const pool = learnedJamo(index)
  const rng = mulberry32(hashSeed(`${lesson.id}:${attempt}`))
  const made: Exercise[] = []
  let n = 0
  const nextId = (kind: string) => `${lesson.id}-${kind}-${n++}`

  if (lesson.boss) {
    const recent = LESSONS.slice(index - 4, index).map((l) => shuffle(buildLessonExercises(l, attempt), rng))
    return shuffle([0, 1, 2].flatMap((i) => recent.map((row) => row[i])).slice(0, 10), rng)
  }
  if (lesson.id.startsWith("reading-") || lesson.id === "real-words") {
    return shuffle(lesson.words, rng)
      .slice(0, 10)
      .map((w, i) =>
        match(w, lesson.words, rng, nextId("word"), lesson.listening || (!lesson.sprint && i % 4 === 3)),
      )
  }

  for (const id of lesson.newJamo) {
    const jamo = jamoById(id)
    made.push(charToSound(jamo, pool, rng, nextId("sound")))
    made.push(soundToChar(jamo, pool, rng, nextId("char")))
  }

  for (const target of lesson.builds) {
    made.push(buildExercise(target, pool, rng, nextId("build")))
  }

  const earlierWords = LESSONS.slice(0, Math.min(index, 10)).flatMap((item) => item.words)
  const bank = readingPool([...lesson.words, ...earlierWords], pool, rng)
  for (const word of lesson.words) {
    made.push(
      index >= 10
        ? match(word, lesson.words, rng, nextId("match"))
        : readExercise(word, bank, rng, nextId("read")),
    )
  }

  let picked = takeBalanced(made, Math.max(8, lesson.newJamo.length + 2), rng, lesson.newJamo)

  if (picked.length < 6) {
    const review = pool.filter((jamo) => !lesson.newJamo.includes(jamo.id))
    for (const jamo of shuffle(review, rng)) {
      if (picked.length >= 8) break
      const exercise =
        rng() > 0.5
          ? charToSound(jamo, pool, rng, nextId("review-sound"))
          : soundToChar(jamo, pool, rng, nextId("review-char"))
      picked.push(exercise)
    }
    picked = shuffle(picked, rng)
  }

  return picked
}

function wordByHangul(hangul: string): Vocab | undefined {
  for (const lesson of LESSONS) {
    const word = lesson.words.find((item) => item.hangul === hangul)
    if (word) return word
    const build = lesson.builds.find((item) => item.hangul === hangul && item.lexical)
    if (build) {
      return { hangul, romanization: romanize(hangul), meaning: build.meaning }
    }
  }
  return undefined
}

export function buildReviewExercises(
  cards: SrsCard[],
  attempt: number,
  throughIndex = LESSONS.length - 1,
): Exercise[] {
  const rng = mulberry32(hashSeed(`review:${attempt}:${cards.map((card) => card.id).join(",")}`))
  const pool = learnedJamo(throughIndex)
  const allWords = LESSONS.slice(0, throughIndex + 1).flatMap((lesson) => lesson.words)
  const source = LESSONS.filter((l) => l.words.length >= 4)
  const made: Exercise[] = []
  let n = 0

  for (const card of cards) {
    if (card.id.startsWith("jamo:")) {
      const jamo = jamoById(card.id.slice(5))
      const make = rng() < 0.5 ? charToSound : soundToChar
      made.push(make(jamo, pool, rng, `review-${n++}`))
    } else if (card.id.startsWith("word:") || card.id.startsWith("syllable:")) {
      const hangul = card.id.slice(card.id.indexOf(":") + 1)
      if (card.id.startsWith("syllable:") && [...hangul].length === 1 && decomposeSyllable(hangul)) {
        const known = wordByHangul(hangul)
        const meaning = known?.meaning ?? romanize(hangul)
        made.push(
          buildExercise({ hangul, meaning, lexical: Boolean(known) }, pool, rng, `review-build-${n++}`),
        )
      }
      const word = wordByHangul(hangul) ?? allWords.find((item) => item.hangul === hangul)
      if (word && card.id.startsWith("word:")) {
        made.push(
          match(
            word,
            source.find((l) => l.words.some((w) => w.hangul === hangul))?.words ??
              allWords.concat(LESSONS[3].words),
            rng,
            `review-read-${n++}`,
          ),
        )
      }
    }
  }

  return shuffle(made, rng).slice(0, 8)
}

export type Mode = "daily" | "speed" | "listen" | "adaptive"
export function practice(mode: Mode, lessons: Lesson[], cards: Record<string, SrsCard>, seed: number) {
  const rng = mulberry32(seed)
  const pool = lessons.flatMap((l) => l.newJamo.map(jamoById))
  const sets = lessons.filter((l) => l.words.length >= 4)
  const letters = shuffle(pool, rng)
  if (mode === "adaptive") {
    const strength = (j: Jamo) => {
      const c = cards[jamoCardId(j.id)]
      return c ? c.streak - c.wrong / (1 + c.correct) : 0
    }
    letters.sort((a, b) => strength(a) - strength(b))
  }
  return Array.from({ length: mode === "speed" ? 50 : mode === "adaptive" ? 5 : 8 }, (_, i) => {
    const id = mode + i
    if (sets.length && mode !== "adaptive" && (mode === "speed" || i % 2 === 1)) {
      const words = sets[Math.floor(rng() * sets.length)].words
      return match(words[Math.floor(rng() * words.length)], words, rng, id, mode === "listen")
    }
    const j = letters[i % letters.length]
    if (mode === "listen" || mode === "adaptive" || lessons.length >= 15) return hearLetter(j, pool, rng, id)
    return (rng() < 0.5 ? charToSound : soundToChar)(j, pool, rng, id)
  })
}

export function answerIsCorrect(exercise: Exercise, choiceId: string): boolean {
  return exercise.answerId === choiceId
}

export function builtSyllable(initial: string, medial: string, final: string): string | null {
  if (!initial || !medial) return null
  try {
    return composeSyllable(initial, medial, final)
  } catch {
    return null
  }
}

export function jamoForExerciseCharacter(char: string): Jamo | undefined {
  return jamoByChar(char)
}
