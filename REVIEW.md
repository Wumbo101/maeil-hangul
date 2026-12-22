# Korean curriculum and speech review

The expanded course contains six stages with 60 lessons, including 12 checkpoints. It includes 573 distinct entries without spaces, including inflected forms, and additional phrases and sentences. Word cards introduce meanings before matching drills. Listening uses the bundled synthetic audio and tap-to-select answers. All 987 referenced recordings decoded with signal. Automated checks cover the choice sets, character inventory, progress path and audio mapping. The new material has not had a complete human pronunciation review.

## Original curriculum notes (original numbering)

The original review covered the 13 lessons, 40 letter cards, 124 vocabulary entries, 41 syllable building targets and all concept examples. The intended audience is an English-speaking beginner learning to read modern South Korean Hangul. English hints are approximations.

| Lesson | Review and changes |
| --- | --- |
| 1. Basic vowels | Introduced Hangul, the silent placeholder in 아 and mouth position for ㅓ. |
| 2. Line vowels | Clarified ㅡ as an unrounded vowel. |
| 3. Silent ㅇ | Contrasted 아 and 강 with audio. Replaced invented syllable glosses with readings. Explained horizontal and vertical block layout. |
| 4. First consonants | Explained plain ㄱ in different positions. Clarified 누나 and informal 가. |
| 5. Four more consonants | Revised ㄷ, ㅂ and ㄹ cues. Kept the 시 example for the sound of ㅅ before ㅣ. |
| 6. ㅈ and ㅎ | Revised the English comparison for ㅈ and identified 하 as a verb stem. |
| 7. Airy consonants | Checked examples for ㅊ, ㅋ, ㅌ and ㅍ against the aspirated series. |
| 8. ㅐ and ㅔ | Replaced the English “cat” cue. Taught the spelling difference and noted that pronunciations can converge. |
| 9. Y vowels | Clarified one-syllable glides, added 유리 as the ㅠ sample and noted the pronunciation variant of 계 in 세계. |
| 10. Vowel pairs | Included all seven pairs in every first pass, including ㅢ. Distinct romanized labels help separate similar sounds. |
| 11. Batchim | Distinguished unreleased k, t and p from audible n, m, ng and l. The table covers single final letters in isolation. |
| 12. Tense doubles | Added playable 가, 카, 까 and explained liaison in 있어요. |
| 13. Real words | Added audio with sound changes in 감사합니다 and 학교. Capitalized Seoul and Hanguk in course vocabulary. |

## Audio checks

The project uses pre-generated Microsoft SunHi Korean neural speech. All 528 original MP3 files decoded and contained signal. The review included listening to the curriculum items and replacement examples, checking the Unicode filenames and comparing the two manifests. Extra syllables available during free assembly were checked programmatically. The clips are synthetic. This is a curriculum and playback check, without independent native-speaker certification or physical iPhone testing.

Each consonant plays an example with ㅏ. Initial ㅇ therefore plays 아. The original 응 contained a final ng sound. The standalone 유 clip had a drawn-out onset, so ㅠ now uses the explicitly labeled word 유리. The app plays whole words to preserve sound changes. Unrecorded combinations in the syllable builder do not offer an audio button. Automatic pronunciation and sound effects have separate switches. The speaker button always allows manual replay.

The Python generator in `scripts/generate-audio.py` is optional. It uses edge-tts and an internet connection. Existing MP3s are reused when rebuilding the manifests. No generation service is needed during normal use.

## Reference points

- The National Institute of Korean Language describes [letter inventory, syllable positions and initial ㅇ](https://www.korean.go.kr/eng_hangeul/principle/001.html).
- Its [consonant guide](https://www.korean.go.kr/eng_hangeul/principle/002.html) distinguishes plain, aspirated and tense consonants.
- Its [vowel guidance](https://www.korean.go.kr/front/mcfaq/mcfaqView.do?mcfaq_seq=8415) describes the standard ㅐ and ㅔ distinction.
- Its [Revised Romanization tables and provisions](https://www.korean.go.kr/front_eng/roman/roman_01.do) cover position, sound changes and capitalization. The transliterator supplies early guides. Later exercises use Hangul and audio because the transliterator does not cover all Korean sound changes.
- The institute's [pronunciation guidance on liaison and tensification](https://korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=98&pageIndex=1&qna_seq=323814) covers why a written final consonant can sound different across syllable boundaries.
