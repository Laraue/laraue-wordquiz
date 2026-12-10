// The words of the landing's try-it quiz: 50 simple A1 words, hardcoded. The words and their translations are
// the bot's own (translations.json in Laraue.Apps.LearnLanguage), so the quiz asks what the bot asks.
// A new language is a new key in `translations` of every word (and the same locale in i18n).
export type QuizPos = 'noun' | 'verb' | 'adjective'

export interface QuizWord {
  word: string
  pos: QuizPos
  /** The translation by locale code. */
  translations: Record<string, string>
}

export const QUIZ_WORDS: QuizWord[] = [
  { word: 'car', pos: 'noun', translations: { ru: 'машина', uz: 'mashina' } },
  { word: 'day', pos: 'noun', translations: { ru: 'день', uz: 'kun' } },
  { word: 'money', pos: 'noun', translations: { ru: 'деньги', uz: 'pul' } },
  { word: 'phone', pos: 'noun', translations: { ru: 'телефон', uz: 'telefon' } },
  { word: 'sun', pos: 'noun', translations: { ru: 'солнце', uz: 'quyosh' } },
  { word: 'time', pos: 'noun', translations: { ru: 'время', uz: 'vaqt' } },
  { word: 'bed', pos: 'noun', translations: { ru: 'кровать', uz: 'karavot' } },
  { word: 'book', pos: 'noun', translations: { ru: 'книга', uz: 'kitob' } },
  { word: 'bread', pos: 'noun', translations: { ru: 'хлеб', uz: 'non' } },
  { word: 'chair', pos: 'noun', translations: { ru: 'стул', uz: 'stul' } },
  { word: 'city', pos: 'noun', translations: { ru: 'город', uz: 'shahar' } },
  { word: 'clock', pos: 'noun', translations: { ru: 'часы', uz: 'soat' } },
  { word: 'computer', pos: 'noun', translations: { ru: 'компьютер', uz: 'kompyuter' } },
  { word: 'family', pos: 'noun', translations: { ru: 'семья', uz: 'oila' } },
  { word: 'food', pos: 'noun', translations: { ru: 'еда', uz: 'ovqat' } },
  { word: 'friend', pos: 'noun', translations: { ru: 'друг', uz: 'do\'st' } },
  { word: 'hand', pos: 'noun', translations: { ru: 'рука', uz: 'qo\'l' } },
  { word: 'home', pos: 'noun', translations: { ru: 'дом', uz: 'uy' } },
  { word: 'month', pos: 'noun', translations: { ru: 'месяц', uz: 'oy' } },
  { word: 'mother', pos: 'noun', translations: { ru: 'мать', uz: 'ona' } },
  { word: 'name', pos: 'noun', translations: { ru: 'имя', uz: 'ism' } },
  { word: 'school', pos: 'noun', translations: { ru: 'школа', uz: 'maktab' } },
  { word: 'shop', pos: 'noun', translations: { ru: 'магазин', uz: 'do\'kon' } },
  { word: 'tree', pos: 'noun', translations: { ru: 'дерево', uz: 'daraxt' } },
  { word: 'water', pos: 'noun', translations: { ru: 'вода', uz: 'suv' } },
  { word: 'week', pos: 'noun', translations: { ru: 'неделя', uz: 'hafta' } },
  { word: 'word', pos: 'noun', translations: { ru: 'слово', uz: 'soʻz' } },
  { word: 'year', pos: 'noun', translations: { ru: 'год', uz: 'yil' } },
  { word: 'rice', pos: 'noun', translations: { ru: 'рис', uz: 'guruch' } },
  { word: 'teacher', pos: 'noun', translations: { ru: 'учитель', uz: 'o\'qituvchi' } },
  { word: 'eat', pos: 'verb', translations: { ru: 'есть', uz: 'yemoq' } },
  { word: 'drink', pos: 'verb', translations: { ru: 'пить', uz: 'ichmoq' } },
  { word: 'read', pos: 'verb', translations: { ru: 'читать', uz: 'o\'qimoq' } },
  { word: 'buy', pos: 'verb', translations: { ru: 'покупать', uz: 'sotib olmoq' } },
  { word: 'cook', pos: 'verb', translations: { ru: 'готовить', uz: 'pishirmoq' } },
  { word: 'drive', pos: 'verb', translations: { ru: 'водить', uz: 'haydamoq' } },
  { word: 'listen', pos: 'verb', translations: { ru: 'слушать', uz: 'tinglamoq' } },
  { word: 'help', pos: 'verb', translations: { ru: 'помогать', uz: 'yordam bermoq' } },
  { word: 'learn', pos: 'verb', translations: { ru: 'учиться', uz: 'o\'rganmoq' } },
  { word: 'laugh', pos: 'verb', translations: { ru: 'смеяться', uz: 'kulmoq' } },
  { word: 'big', pos: 'adjective', translations: { ru: 'большой', uz: 'katta' } },
  { word: 'small', pos: 'adjective', translations: { ru: 'маленький', uz: 'kichik' } },
  { word: 'bad', pos: 'adjective', translations: { ru: 'плохой', uz: 'yomon' } },
  { word: 'beautiful', pos: 'adjective', translations: { ru: 'красивый', uz: 'chiroyli' } },
  { word: 'cold', pos: 'adjective', translations: { ru: 'холодный', uz: 'sovuq' } },
  { word: 'easy', pos: 'adjective', translations: { ru: 'легкий', uz: 'oson' } },
  { word: 'fast', pos: 'adjective', translations: { ru: 'быстрый', uz: 'tez' } },
  { word: 'happy', pos: 'adjective', translations: { ru: 'счастливый', uz: 'baxtli' } },
  { word: 'old', pos: 'adjective', translations: { ru: 'старый', uz: 'eski' } },
  { word: 'hungry', pos: 'adjective', translations: { ru: 'голодный', uz: 'och' } },
]
