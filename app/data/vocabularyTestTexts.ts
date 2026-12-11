import type { Result } from '~/utils/vocabularyTest'

// The texts of the vocabulary test page. The page is Russian only for now, so they live here instead of in
// i18n/locales (whose files must have the same keys in every language). A new language is a new key of TEXTS.
export interface VocabularyTestTexts {
  seoTitle: string
  seoDescription: string
  title: string
  sub: string
  start: string
  questionOf: string
  next: string
  seeResult: string
  tryAgain: string
  resultTitle: string
  levelNames: Record<Result, string>
  levelAdvice: Record<Result, string>
  scoreLine: string
  toBot: string
  howTitle: string
  how: string[]
  wordsTitle: string
  wordsSub: string
  wordsOfLevel: string
  faqTitle: string
  faq: { question: string, answer: string }[]
  ctaEyebrow: string
  ctaTitle: string
  ctaSub: string
  ctaButton: string
  /** The link to the test from the landing's try-it block. */
  landingLink: string
  /** The link in the site header, and its shorter form for a phone's narrow header. */
  navLink: string
  navLinkShort: string
}

export const TEXTS: Record<string, VocabularyTestTexts> = {
  ru: {
    seoTitle: 'Тест на словарный запас английского онлайн бесплатно, A1–C1',
    seoDescription: 'Проверьте словарный запас английского онлайн: тест на знание английских слов по уровням от A1 до C1, результат за 2–3 минуты, без регистрации. Ниже слова каждого уровня с переводом.',
    title: 'Тест на словарный запас английского языка онлайн',
    sub: 'Выбирайте перевод английского слова. Вопросы идут по уровням от A1 до C1, по 5 слов на уровень. Чтобы перейти к следующему, нужно ответить верно на 4 из 5. Бесплатно и без регистрации.',
    start: 'Начать с уровня A1',
    questionOf: 'Уровень {level} · вопрос {n} из {total}',
    next: 'Дальше',
    seeResult: 'Показать результат',
    tryAgain: 'Пройти ещё раз',
    resultTitle: 'Ваш уровень слов: {level}',
    levelNames: { A0: '', A1: 'начальный', A2: 'элементарный', B1: 'средний', B2: 'выше среднего', C1: 'продвинутый' },
    levelAdvice: {
      A0: 'Начните с самых частых слов: квиз в боте начинается с уровня A1, с лёгких слов.',
      A1: 'Основа есть. Следующий шаг — слова уровня A2.',
      A2: 'Вы знаете частые слова. Следующий рубеж — уровень B1.',
      B1: 'Хороший средний уровень. Чтобы дойти до B2, помогают короткие ежедневные квизы.',
      B2: 'Словарный запас выше среднего. Остался уровень C1, там слова реже и сложнее.',
      C1: 'Вы прошли все пять уровней. Чтобы слова не забывались, повторяйте их квизами.',
    },
    scoreLine: '{level} {correct}/{total}',
    toBot: 'Учить слова в Telegram-боте',
    howTitle: 'Как устроен тест',
    how: [
      'Пять уровней по шкале CEFR: A1, A2, B1, B2, C1. На каждом задаётся 5 слов, а слова берутся из самых частых слов этого уровня.',
      'К слову нужно выбрать перевод из четырёх вариантов. Если верно 4 из 5, открывается следующий уровень.',
      'Тест заканчивается на первом непройденном уровне, а результатом будет последний пройденный. Ответы остаются в браузере и никуда не отправляются.',
    ],
    wordsTitle: 'Английские слова по уровням с переводом: A1, A2, B1, B2, C1',
    wordsSub: 'Слова A1 для начинающих и дальше до C1: самые частые слова каждого уровня из списка Vocabulary Bot. Весь список — почти 6 000 слов.',
    wordsOfLevel: 'Слова {level} с переводом',
    faqTitle: 'Частые вопросы о тесте на словарный запас',
    faq: [
      { question: 'Как проверить словарный запас английского языка?', answer: 'Пройдите тест выше: он показывает английские слова по уровням от A1 до C1 и определяет последний уровень, который вы прошли. Это 2–3 минуты, регистрация не нужна.' },
      { question: 'Как узнать свой уровень английского по словам?', answer: 'Слова в тесте размечены по шкале CEFR. Если вы верно ответили на 4 из 5 слов уровня B1, но не прошли B2, ваш уровень слов — B1. Тест оценивает только словарный запас, а не грамматику или аудирование.' },
      { question: 'Насколько точен тест на знание английских слов?', answer: 'Это быстрая оценка: по 5 слов на уровень и четыре варианта перевода. Пройти уровень наугад можно примерно в 1–2% случаев. Если сомневаетесь, пройдите тест ещё раз: слова каждый раз выпадают другие.' },
      { question: 'Откуда взяты слова и их уровни?', answer: 'Из списка Vocabulary Bot: почти 6 000 слов с уровнями по шкале CEFR (A1 — 1 076 слов, A2 — 990, B1 — 902, B2 — 1 571, C1 — 1 404). В тест попадают самые частые слова каждого уровня, кроме тех, что звучат почти одинаково по-русски и по-английски.' },
      { question: 'Сохраняются ли мои ответы?', answer: 'Нет, тест работает в браузере и ничего не отправляет на сервер. Ответы не сохраняются: после обновления страницы тест начинается заново.' },
      { question: 'Как выучить слова после теста?', answer: 'Слова своего уровня можно учить короткими квизами в Telegram-боте @learn_lang_bot: он бесплатный, присылает напоминания и ведёт статистику.' },
    ],
    ctaEyebrow: 'Telegram-бот для изучения английского',
    ctaTitle: 'Учите слова своего уровня в Telegram',
    ctaSub: 'Откройте @learn_lang_bot: слова идут квизами по уровням CEFR, бот напоминает о занятиях и показывает прогресс.',
    ctaButton: 'Открыть бота',
    landingLink: 'Тест на словарный запас английского по уровням A1–C1 →',
    navLink: 'Тест словарного запаса',
    navLinkShort: 'Тест A1–C1',
  },
  uz: {
    seoTitle: 'Ingliz tili darajasini aniqlash testi — soʻzlar, A1–C1',
    seoDescription: 'Ingliz tili soʻz boyligingizni onlayn tekshiring: A1 dan C1 gacha darajalar boʻyicha test, natija 2–3 daqiqada, roʻyxatdan oʻtmasdan va bepul. Pastda har bir darajaning soʻzlari tarjimasi bilan.',
    title: 'Ingliz tili darajasini aniqlash testi: soʻzlar boʻyicha',
    sub: 'Inglizcha soʻzning tarjimasini tanlang. Savollar A1 dan C1 gacha darajalar boʻyicha beriladi, har bir darajada 5 ta soʻz. Keyingi darajaga oʻtish uchun 5 tadan 4 tasiga toʻgʻri javob berish kerak. Bepul va roʻyxatdan oʻtmasdan.',
    start: 'A1 darajasidan boshlash',
    questionOf: '{level} daraja · {n}-savol, jami {total} ta',
    next: 'Keyingi',
    seeResult: 'Natijani koʻrish',
    tryAgain: 'Qaytadan topshirish',
    resultTitle: 'Soʻz boyligingiz darajasi: {level}',
    levelNames: { A0: '', A1: 'boshlangʻich', A2: 'elementar', B1: 'oʻrta', B2: 'oʻrtadan yuqori', C1: 'ilgʻor' },
    levelAdvice: {
      A0: 'Eng koʻp uchraydigan soʻzlardan boshlang: botdagi test A1 darajasidagi oddiy soʻzlardan boshlanadi.',
      A1: 'Asos bor. Keyingi qadam — A2 darajasidagi soʻzlar.',
      A2: 'Koʻp uchraydigan soʻzlarni bilasiz. Keyingi bosqich — B1 darajasi.',
      B1: 'Yaxshi oʻrta daraja. B2 ga yetish uchun har kuni qisqa testlar yordam beradi.',
      B2: 'Soʻz boyligingiz oʻrtadan yuqori. C1 darajasi qoldi, unda soʻzlar kamroq uchraydi va murakkabroq.',
      C1: 'Beshta darajaning hammasidan oʻtdingiz. Soʻzlar esdan chiqmasligi uchun ularni qisqa testlar bilan takrorlab turing.',
    },
    scoreLine: '{level} {correct}/{total}',
    toBot: 'Telegram-botda soʻzlarni oʻrganish',
    howTitle: 'Test qanday ishlaydi',
    how: [
      'CEFR shkalasi boʻyicha beshta daraja: A1, A2, B1, B2, C1. Har birida 5 ta soʻz beriladi va ular shu darajaning eng koʻp uchraydigan soʻzlaridan olinadi.',
      'Soʻz uchun toʻrtta variantdan tarjimani tanlaysiz. 5 tadan 4 tasi toʻgʻri boʻlsa, keyingi daraja ochiladi.',
      'Test birinchi oʻtilmagan darajada tugaydi, natija esa oxirgi oʻtilgan daraja boʻladi. Javoblar brauzerda qoladi va hech qayerga yuborilmaydi.',
    ],
    wordsTitle: 'Inglizcha soʻzlar tarjimasi bilan: A1, A2, B1, B2, C1 darajalari',
    wordsSub: 'A1 dan C1 gacha: Vocabulary Bot roʻyxatidagi har bir darajaning eng koʻp uchraydigan soʻzlari. Butun roʻyxat — 6 000 ga yaqin soʻz.',
    wordsOfLevel: '{level} darajasi soʻzlari tarjimasi bilan',
    faqTitle: 'Soʻz boyligi testi haqida savollar',
    faq: [
      { question: 'Ingliz tili soʻz boyligini qanday tekshirish mumkin?', answer: 'Yuqoridagi testdan oʻting: u A1 dan C1 gacha darajalar boʻyicha inglizcha soʻzlarni beradi va oʻtgan oxirgi darajangizni aniqlaydi. Bu 2–3 daqiqa oladi, roʻyxatdan oʻtish shart emas.' },
      { question: 'Soʻzlar boʻyicha ingliz tili darajamni qanday bilaman?', answer: 'Testdagi soʻzlar CEFR shkalasi boʻyicha belgilangan. B1 darajasidagi 5 ta soʻzdan 4 tasiga toʻgʻri javob berib, B2 dan oʻta olmasangiz, soʻz boyligingiz darajasi — B1. Test faqat soʻz boyligini baholaydi, grammatika yoki tinglab tushunishni emas.' },
      { question: 'Test qanchalik aniq?', answer: 'Bu tezkor baho: har bir darajada 5 ta soʻz va tarjimaning toʻrtta varianti. Darajadan taxminan 1–2% hollarda faqat taxmin qilib oʻtish mumkin. Shubha qilsangiz, testni qaytadan topshiring: har safar boshqa soʻzlar tushadi.' },
      { question: 'Soʻzlar va ularning darajalari qayerdan olingan?', answer: 'Vocabulary Bot roʻyxatidan: CEFR darajalari boʻyicha belgilangan 6 000 ga yaqin soʻz (A1 — 1 076 ta, A2 — 990, B1 — 902, B2 — 1 571, C1 — 1 404). Testga har bir darajaning eng koʻp uchraydigan soʻzlari tushadi, oʻzbekcha va inglizcha deyarli bir xil eshitiladigan soʻzlardan tashqari.' },
      { question: 'Javoblarim saqlanadimi?', answer: 'Yoʻq, test brauzerda ishlaydi va serverga hech narsa yubormaydi. Javoblar saqlanmaydi: sahifa yangilansa, test qaytadan boshlanadi.' },
      { question: 'Testdan keyin soʻzlarni qanday oʻrganaman?', answer: 'Oʻz darajangizdagi soʻzlarni Telegramdagi @learn_lang_bot botida qisqa testlar bilan oʻrganish mumkin: u bepul, eslatmalar yuboradi va statistikani yuritadi.' },
    ],
    ctaEyebrow: 'Ingliz tilini oʻrganish uchun Telegram-bot',
    ctaTitle: 'Oʻz darajangizdagi soʻzlarni Telegramda oʻrganing',
    ctaSub: '@learn_lang_bot ni oching: soʻzlar CEFR darajalari boʻyicha testlar bilan beriladi, bot mashgʻulotlarni eslatadi va natijani koʻrsatib boradi.',
    landingLink: 'Ingliz tili darajasini aniqlash testi: A1–C1 →',
    navLink: 'Daraja testi',
    navLinkShort: 'Daraja testi',
  },
}
