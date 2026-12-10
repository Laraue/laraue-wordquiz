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
  { word: 'car', pos: 'noun', translations: { ru: 'машина', uz: 'mashina', ar: 'سيارة' } },
  { word: 'day', pos: 'noun', translations: { ru: 'день', uz: 'kun', ar: 'يوم' } },
  { word: 'money', pos: 'noun', translations: { ru: 'деньги', uz: 'pul', ar: 'مال' } },
  { word: 'phone', pos: 'noun', translations: { ru: 'телефон', uz: 'telefon', ar: 'هاتف' } },
  { word: 'sun', pos: 'noun', translations: { ru: 'солнце', uz: 'quyosh', ar: 'شمس' } },
  { word: 'time', pos: 'noun', translations: { ru: 'время', uz: 'vaqt', ar: 'وقت' } },
  { word: 'bed', pos: 'noun', translations: { ru: 'кровать', uz: 'karavot', ar: 'سرير' } },
  { word: 'book', pos: 'noun', translations: { ru: 'книга', uz: 'kitob', ar: 'كتاب' } },
  { word: 'bread', pos: 'noun', translations: { ru: 'хлеб', uz: 'non', ar: 'خبز' } },
  { word: 'chair', pos: 'noun', translations: { ru: 'стул', uz: 'stul', ar: 'كرسي' } },
  { word: 'city', pos: 'noun', translations: { ru: 'город', uz: 'shahar', ar: 'مدينة' } },
  { word: 'clock', pos: 'noun', translations: { ru: 'часы', uz: 'soat', ar: 'ساعة' } },
  { word: 'computer', pos: 'noun', translations: { ru: 'компьютер', uz: 'kompyuter', ar: 'حاسوب' } },
  { word: 'family', pos: 'noun', translations: { ru: 'семья', uz: 'oila', ar: 'عائلة' } },
  { word: 'food', pos: 'noun', translations: { ru: 'еда', uz: 'ovqat', ar: 'طعام' } },
  { word: 'friend', pos: 'noun', translations: { ru: 'друг', uz: 'do\'st', ar: 'صديق' } },
  { word: 'hand', pos: 'noun', translations: { ru: 'рука', uz: 'qo\'l', ar: 'يد' } },
  { word: 'home', pos: 'noun', translations: { ru: 'дом', uz: 'uy', ar: 'منزل' } },
  { word: 'month', pos: 'noun', translations: { ru: 'месяц', uz: 'oy', ar: 'شهر' } },
  { word: 'mother', pos: 'noun', translations: { ru: 'мать', uz: 'ona', ar: 'أم' } },
  { word: 'name', pos: 'noun', translations: { ru: 'имя', uz: 'ism', ar: 'اسم' } },
  { word: 'school', pos: 'noun', translations: { ru: 'школа', uz: 'maktab', ar: 'مدرسة' } },
  { word: 'shop', pos: 'noun', translations: { ru: 'магазин', uz: 'do\'kon', ar: 'متجر' } },
  { word: 'tree', pos: 'noun', translations: { ru: 'дерево', uz: 'daraxt', ar: 'شجرة' } },
  { word: 'water', pos: 'noun', translations: { ru: 'вода', uz: 'suv', ar: 'ماء' } },
  { word: 'week', pos: 'noun', translations: { ru: 'неделя', uz: 'hafta', ar: 'أسبوع' } },
  { word: 'word', pos: 'noun', translations: { ru: 'слово', uz: 'soʻz', ar: 'كلمة' } },
  { word: 'year', pos: 'noun', translations: { ru: 'год', uz: 'yil', ar: 'سنة' } },
  { word: 'rice', pos: 'noun', translations: { ru: 'рис', uz: 'guruch', ar: 'أرز' } },
  { word: 'teacher', pos: 'noun', translations: { ru: 'учитель', uz: 'o\'qituvchi', ar: 'معلم' } },
  { word: 'eat', pos: 'verb', translations: { ru: 'есть', uz: 'yemoq', ar: 'أكل' } },
  { word: 'drink', pos: 'verb', translations: { ru: 'пить', uz: 'ichmoq', ar: 'شرب' } },
  { word: 'read', pos: 'verb', translations: { ru: 'читать', uz: 'o\'qimoq', ar: 'قرأ' } },
  { word: 'buy', pos: 'verb', translations: { ru: 'покупать', uz: 'sotib olmoq', ar: 'اشترى' } },
  { word: 'cook', pos: 'verb', translations: { ru: 'готовить', uz: 'pishirmoq', ar: 'طبخ' } },
  { word: 'drive', pos: 'verb', translations: { ru: 'водить', uz: 'haydamoq', ar: 'قاد' } },
  { word: 'listen', pos: 'verb', translations: { ru: 'слушать', uz: 'tinglamoq', ar: 'استمع' } },
  { word: 'help', pos: 'verb', translations: { ru: 'помогать', uz: 'yordam bermoq', ar: 'ساعد' } },
  { word: 'learn', pos: 'verb', translations: { ru: 'учиться', uz: 'o\'rganmoq', ar: 'تعلم' } },
  { word: 'laugh', pos: 'verb', translations: { ru: 'смеяться', uz: 'kulmoq', ar: 'ضحك' } },
  { word: 'big', pos: 'adjective', translations: { ru: 'большой', uz: 'katta', ar: 'كبير' } },
  { word: 'small', pos: 'adjective', translations: { ru: 'маленький', uz: 'kichik', ar: 'صغير' } },
  { word: 'bad', pos: 'adjective', translations: { ru: 'плохой', uz: 'yomon', ar: 'سيئ' } },
  { word: 'beautiful', pos: 'adjective', translations: { ru: 'красивый', uz: 'chiroyli', ar: 'جميل' } },
  { word: 'cold', pos: 'adjective', translations: { ru: 'холодный', uz: 'sovuq', ar: 'بارد' } },
  { word: 'easy', pos: 'adjective', translations: { ru: 'легкий', uz: 'oson', ar: 'سهل' } },
  { word: 'fast', pos: 'adjective', translations: { ru: 'быстрый', uz: 'tez', ar: 'سريع' } },
  { word: 'happy', pos: 'adjective', translations: { ru: 'счастливый', uz: 'baxtli', ar: 'سعيد' } },
  { word: 'old', pos: 'adjective', translations: { ru: 'старый', uz: 'eski', ar: 'قديم' } },
  { word: 'hungry', pos: 'adjective', translations: { ru: 'голодный', uz: 'och', ar: 'جائع' } },
]
