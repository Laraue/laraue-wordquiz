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
  { word: 'car', pos: 'noun', translations: { ru: 'машина' } },
  { word: 'day', pos: 'noun', translations: { ru: 'день' } },
  { word: 'money', pos: 'noun', translations: { ru: 'деньги' } },
  { word: 'phone', pos: 'noun', translations: { ru: 'телефон' } },
  { word: 'sun', pos: 'noun', translations: { ru: 'солнце' } },
  { word: 'time', pos: 'noun', translations: { ru: 'время' } },
  { word: 'bed', pos: 'noun', translations: { ru: 'кровать' } },
  { word: 'book', pos: 'noun', translations: { ru: 'книга' } },
  { word: 'bread', pos: 'noun', translations: { ru: 'хлеб' } },
  { word: 'chair', pos: 'noun', translations: { ru: 'стул' } },
  { word: 'city', pos: 'noun', translations: { ru: 'город' } },
  { word: 'clock', pos: 'noun', translations: { ru: 'часы' } },
  { word: 'computer', pos: 'noun', translations: { ru: 'компьютер' } },
  { word: 'family', pos: 'noun', translations: { ru: 'семья' } },
  { word: 'food', pos: 'noun', translations: { ru: 'еда' } },
  { word: 'friend', pos: 'noun', translations: { ru: 'друг' } },
  { word: 'hand', pos: 'noun', translations: { ru: 'рука' } },
  { word: 'home', pos: 'noun', translations: { ru: 'дом' } },
  { word: 'month', pos: 'noun', translations: { ru: 'месяц' } },
  { word: 'mother', pos: 'noun', translations: { ru: 'мать' } },
  { word: 'name', pos: 'noun', translations: { ru: 'имя' } },
  { word: 'school', pos: 'noun', translations: { ru: 'школа' } },
  { word: 'shop', pos: 'noun', translations: { ru: 'магазин' } },
  { word: 'tree', pos: 'noun', translations: { ru: 'дерево' } },
  { word: 'water', pos: 'noun', translations: { ru: 'вода' } },
  { word: 'week', pos: 'noun', translations: { ru: 'неделя' } },
  { word: 'word', pos: 'noun', translations: { ru: 'слово' } },
  { word: 'year', pos: 'noun', translations: { ru: 'год' } },
  { word: 'rice', pos: 'noun', translations: { ru: 'рис' } },
  { word: 'teacher', pos: 'noun', translations: { ru: 'учитель' } },
  { word: 'eat', pos: 'verb', translations: { ru: 'есть' } },
  { word: 'drink', pos: 'verb', translations: { ru: 'пить' } },
  { word: 'read', pos: 'verb', translations: { ru: 'читать' } },
  { word: 'buy', pos: 'verb', translations: { ru: 'покупать' } },
  { word: 'cook', pos: 'verb', translations: { ru: 'готовить' } },
  { word: 'drive', pos: 'verb', translations: { ru: 'водить' } },
  { word: 'listen', pos: 'verb', translations: { ru: 'слушать' } },
  { word: 'help', pos: 'verb', translations: { ru: 'помогать' } },
  { word: 'learn', pos: 'verb', translations: { ru: 'учиться' } },
  { word: 'laugh', pos: 'verb', translations: { ru: 'смеяться' } },
  { word: 'big', pos: 'adjective', translations: { ru: 'большой' } },
  { word: 'small', pos: 'adjective', translations: { ru: 'маленький' } },
  { word: 'bad', pos: 'adjective', translations: { ru: 'плохой' } },
  { word: 'beautiful', pos: 'adjective', translations: { ru: 'красивый' } },
  { word: 'cold', pos: 'adjective', translations: { ru: 'холодный' } },
  { word: 'easy', pos: 'adjective', translations: { ru: 'легкий' } },
  { word: 'fast', pos: 'adjective', translations: { ru: 'быстрый' } },
  { word: 'happy', pos: 'adjective', translations: { ru: 'счастливый' } },
  { word: 'old', pos: 'adjective', translations: { ru: 'старый' } },
  { word: 'hungry', pos: 'adjective', translations: { ru: 'голодный' } },
]
