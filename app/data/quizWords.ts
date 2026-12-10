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
  { word: 'car', pos: 'noun', translations: { ru: 'машина', uz: 'mashina', ar: 'سيارة', fa: 'ماشین' } },
  { word: 'day', pos: 'noun', translations: { ru: 'день', uz: 'kun', ar: 'يوم', fa: 'روز' } },
  { word: 'money', pos: 'noun', translations: { ru: 'деньги', uz: 'pul', ar: 'مال', fa: 'پول' } },
  { word: 'phone', pos: 'noun', translations: { ru: 'телефон', uz: 'telefon', ar: 'هاتف', fa: 'تلفن' } },
  { word: 'sun', pos: 'noun', translations: { ru: 'солнце', uz: 'quyosh', ar: 'شمس', fa: 'خورشید' } },
  { word: 'time', pos: 'noun', translations: { ru: 'время', uz: 'vaqt', ar: 'وقت', fa: 'زمان' } },
  { word: 'bed', pos: 'noun', translations: { ru: 'кровать', uz: 'karavot', ar: 'سرير', fa: 'تخت' } },
  { word: 'book', pos: 'noun', translations: { ru: 'книга', uz: 'kitob', ar: 'كتاب', fa: 'کتاب' } },
  { word: 'bread', pos: 'noun', translations: { ru: 'хлеб', uz: 'non', ar: 'خبز', fa: 'نان' } },
  { word: 'chair', pos: 'noun', translations: { ru: 'стул', uz: 'stul', ar: 'كرسي', fa: 'صندلی' } },
  { word: 'city', pos: 'noun', translations: { ru: 'город', uz: 'shahar', ar: 'مدينة', fa: 'شهر' } },
  { word: 'clock', pos: 'noun', translations: { ru: 'часы', uz: 'soat', ar: 'ساعة', fa: 'ساعت' } },
  { word: 'computer', pos: 'noun', translations: { ru: 'компьютер', uz: 'kompyuter', ar: 'حاسوب', fa: 'کامپیوتر' } },
  { word: 'family', pos: 'noun', translations: { ru: 'семья', uz: 'oila', ar: 'عائلة', fa: 'خانواده' } },
  { word: 'food', pos: 'noun', translations: { ru: 'еда', uz: 'ovqat', ar: 'طعام', fa: 'غذا' } },
  { word: 'friend', pos: 'noun', translations: { ru: 'друг', uz: 'do\'st', ar: 'صديق', fa: 'دوست' } },
  { word: 'hand', pos: 'noun', translations: { ru: 'рука', uz: 'qo\'l', ar: 'يد', fa: 'دست' } },
  { word: 'home', pos: 'noun', translations: { ru: 'дом', uz: 'uy', ar: 'منزل', fa: 'خانه' } },
  { word: 'month', pos: 'noun', translations: { ru: 'месяц', uz: 'oy', ar: 'شهر', fa: 'ماه' } },
  { word: 'mother', pos: 'noun', translations: { ru: 'мать', uz: 'ona', ar: 'أم', fa: 'مادر' } },
  { word: 'name', pos: 'noun', translations: { ru: 'имя', uz: 'ism', ar: 'اسم', fa: 'نام' } },
  { word: 'school', pos: 'noun', translations: { ru: 'школа', uz: 'maktab', ar: 'مدرسة', fa: 'مدرسه' } },
  { word: 'shop', pos: 'noun', translations: { ru: 'магазин', uz: 'do\'kon', ar: 'متجر', fa: 'مغازه' } },
  { word: 'tree', pos: 'noun', translations: { ru: 'дерево', uz: 'daraxt', ar: 'شجرة', fa: 'درخت' } },
  { word: 'water', pos: 'noun', translations: { ru: 'вода', uz: 'suv', ar: 'ماء', fa: 'آب' } },
  { word: 'week', pos: 'noun', translations: { ru: 'неделя', uz: 'hafta', ar: 'أسبوع', fa: 'هفته' } },
  { word: 'word', pos: 'noun', translations: { ru: 'слово', uz: 'soʻz', ar: 'كلمة', fa: 'کلمه' } },
  { word: 'year', pos: 'noun', translations: { ru: 'год', uz: 'yil', ar: 'سنة', fa: 'سال' } },
  { word: 'rice', pos: 'noun', translations: { ru: 'рис', uz: 'guruch', ar: 'أرز', fa: 'برنج' } },
  { word: 'teacher', pos: 'noun', translations: { ru: 'учитель', uz: 'o\'qituvchi', ar: 'معلم', fa: 'معلم' } },
  { word: 'eat', pos: 'verb', translations: { ru: 'есть', uz: 'yemoq', ar: 'أكل', fa: 'خوردن' } },
  { word: 'drink', pos: 'verb', translations: { ru: 'пить', uz: 'ichmoq', ar: 'شرب', fa: 'نوشیدن' } },
  { word: 'read', pos: 'verb', translations: { ru: 'читать', uz: 'o\'qimoq', ar: 'قرأ', fa: 'خواندن' } },
  { word: 'buy', pos: 'verb', translations: { ru: 'покупать', uz: 'sotib olmoq', ar: 'اشترى', fa: 'خریدن' } },
  { word: 'cook', pos: 'verb', translations: { ru: 'готовить', uz: 'pishirmoq', ar: 'طبخ', fa: 'پختن' } },
  { word: 'drive', pos: 'verb', translations: { ru: 'водить', uz: 'haydamoq', ar: 'قاد', fa: 'رانندگی کردن' } },
  { word: 'listen', pos: 'verb', translations: { ru: 'слушать', uz: 'tinglamoq', ar: 'استمع', fa: 'گوش دادن' } },
  { word: 'help', pos: 'verb', translations: { ru: 'помогать', uz: 'yordam bermoq', ar: 'ساعد', fa: 'کمک کردن' } },
  { word: 'learn', pos: 'verb', translations: { ru: 'учиться', uz: 'o\'rganmoq', ar: 'تعلم', fa: 'یاد گرفتن' } },
  { word: 'laugh', pos: 'verb', translations: { ru: 'смеяться', uz: 'kulmoq', ar: 'ضحك', fa: 'خندیدن' } },
  { word: 'big', pos: 'adjective', translations: { ru: 'большой', uz: 'katta', ar: 'كبير', fa: 'بزرگ' } },
  { word: 'small', pos: 'adjective', translations: { ru: 'маленький', uz: 'kichik', ar: 'صغير', fa: 'کوچک' } },
  { word: 'bad', pos: 'adjective', translations: { ru: 'плохой', uz: 'yomon', ar: 'سيئ', fa: 'بد' } },
  { word: 'beautiful', pos: 'adjective', translations: { ru: 'красивый', uz: 'chiroyli', ar: 'جميل', fa: 'زیبا' } },
  { word: 'cold', pos: 'adjective', translations: { ru: 'холодный', uz: 'sovuq', ar: 'بارد', fa: 'سرد' } },
  { word: 'easy', pos: 'adjective', translations: { ru: 'легкий', uz: 'oson', ar: 'سهل', fa: 'آسان' } },
  { word: 'fast', pos: 'adjective', translations: { ru: 'быстрый', uz: 'tez', ar: 'سريع', fa: 'سریع' } },
  { word: 'happy', pos: 'adjective', translations: { ru: 'счастливый', uz: 'baxtli', ar: 'سعيد', fa: 'خوشحال' } },
  { word: 'old', pos: 'adjective', translations: { ru: 'старый', uz: 'eski', ar: 'قديم', fa: 'قدیمی' } },
  { word: 'hungry', pos: 'adjective', translations: { ru: 'голодный', uz: 'och', ar: 'جائع', fa: 'گرسنه' } },
]
