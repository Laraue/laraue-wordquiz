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
  resultNote: string
  levelNames: Record<Result, string>
  levelAdvice: Record<Result, string>
  scoreLine: string
  share: string
  shareText: string
  copyLink: string
  copied: string
  toBot: string
  sharedBy: string
  sharedCta: string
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
}

export const TEXTS: Record<string, VocabularyTestTexts> = {
  ru: {
    seoTitle: 'Тест на словарный запас английского по уровням A1–C1 онлайн',
    seoDescription: 'Бесплатный тест на словарный запас английского: по 5 слов на уровень, от A1 до C1, результат за пару минут. Без регистрации. Ниже — частые слова каждого уровня с переводом.',
    title: 'Тест на словарный запас английского',
    sub: 'Выберите перевод английского слова. Вопросы идут по уровням от A1 до C1: по 5 слов на каждый, и чтобы перейти дальше, нужно ответить правильно на 4 из 5. Без регистрации, 2–3 минуты.',
    start: 'Начать с уровня A1',
    questionOf: 'Уровень {level} · вопрос {n} из {total}',
    next: 'Дальше',
    seeResult: 'Показать результат',
    tryAgain: 'Пройти ещё раз',
    resultTitle: 'Ваш уровень слов: {level}',
    resultNote: 'Это быстрая оценка по {total} словам, а не экзамен: на других словах того же уровня результат может немного отличаться.',
    levelNames: { A0: 'ниже A1', A1: 'начальный', A2: 'элементарный', B1: 'средний', B2: 'выше среднего', C1: 'продвинутый' },
    levelAdvice: {
      A0: 'Начните с самых частых слов: квиз в боте начинается с уровня A1, с лёгких слов.',
      A1: 'Основа есть. Следующий шаг — слова уровня A2.',
      A2: 'Вы знаете частые слова. Следующий рубеж — уровень B1.',
      B1: 'Хороший средний уровень. Чтобы закрепить B1 и дойти до B2, помогают короткие ежедневные квизы.',
      B2: 'Словарный запас выше среднего. Остался уровень C1, там слова реже и сложнее.',
      C1: 'Вы прошли все пять уровней. Чтобы слова не забывались, повторяйте их короткими квизами.',
    },
    scoreLine: '{level}: {correct} из {total}',
    share: 'Поделиться результатом в Telegram',
    shareText: 'Мой уровень английских слов — {level}. Проверьте свой:',
    copyLink: 'Скопировать ссылку',
    copied: 'Ссылка скопирована',
    toBot: 'Учить слова в Telegram-боте',
    sharedBy: 'По этой ссылке поделились результатом: уровень слов {level}.',
    sharedCta: 'Пройдите тест и сравните.',
    howTitle: 'Как устроен тест',
    how: [
      'Пять уровней по шкале CEFR: A1, A2, B1, B2, C1. На каждом — 5 слов из самых частых слов этого уровня.',
      'Нужно выбрать перевод из четырёх вариантов. Если верно 4 из 5, открывается следующий уровень.',
      'Тест останавливается на первом непройденном уровне; результат — последний пройденный. Ответы не отправляются на сервер.',
    ],
    wordsTitle: 'Английские слова по уровням с переводом',
    wordsSub: 'Самые частые слова каждого уровня из списка Vocabulary Bot. Весь список — почти 6 000 слов, в боте их можно учить квизами.',
    wordsOfLevel: 'Слова уровня {level}',
    faqTitle: 'Вопросы о тесте на словарный запас',
    faq: [
      { question: 'Как проверить словарный запас английского языка?', answer: 'Пройдите тест выше: он задаёт слова по уровням от A1 до C1 и показывает последний уровень, который вы прошли. Он занимает 2–3 минуты и не требует регистрации.' },
      { question: 'Насколько точен тест?', answer: 'Это быстрая оценка: по 5 слов на уровень, выбор перевода из четырёх вариантов. Случайно пройти уровень угадыванием можно примерно в 1–2% случаев. Для более точной оценки пройдите тест несколько раз: слова каждый раз выпадают разные.' },
      { question: 'Как определяется уровень A1–C1?', answer: 'Слова и их уровни взяты из списка Vocabulary Bot: почти 6 000 слов, размеченных по шкале CEFR (A1 — 1 076 слов, A2 — 990, B1 — 902, B2 — 1 571, C1 — 1 404). В тест попадают самые частые слова каждого уровня.' },
      { question: 'Нужна ли регистрация, и сохраняются ли мои ответы?', answer: 'Регистрация не нужна. Тест работает в браузере, ответы на сервер не отправляются. В ссылку, которой можно поделиться, попадает только уровень, например B1.' },
      { question: 'Как расширить словарный запас после теста?', answer: 'Учить слова своего уровня можно квизами в Telegram-боте @learn_lang_bot: он бесплатный, с напоминаниями и статистикой, слова идут по уровням CEFR.' },
    ],
    ctaEyebrow: 'Бесплатно. Без аккаунта. Без установки приложений.',
    ctaTitle: 'Расширьте словарный запас в Telegram',
    ctaSub: 'Откройте @learn_lang_bot и ответьте на первый вопрос меньше чем за минуту.',
    ctaButton: 'Открыть бота',
    landingLink: 'Пройти полный тест на словарный запас: уровни A1–C1 →',
  },
}
