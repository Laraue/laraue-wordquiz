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
  /** The link in the site header. */
  navLink: string
}

export const TEXTS: Record<string, VocabularyTestTexts> = {
  ru: {
    seoTitle: 'Тест на словарный запас английского онлайн, бесплатно: уровни A1–C1',
    seoDescription: 'Проверьте словарный запас английского онлайн: тест на знание английских слов по уровням от A1 до C1, результат за 2–3 минуты, без регистрации. Ниже слова каждого уровня с переводом.',
    title: 'Тест на словарный запас английского языка онлайн',
    sub: 'Выбирайте перевод английского слова. Вопросы идут по уровням от A1 до C1, по 5 слов на уровень. Чтобы перейти к следующему, нужно ответить верно на 4 из 5. Бесплатно и без регистрации.',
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
    share: 'Поделиться в Telegram',
    shareText: 'Мой уровень английских слов — {level}. Проверьте свой:',
    copyLink: 'Скопировать ссылку',
    copied: 'Ссылка скопирована',
    toBot: 'Учить слова в Telegram-боте',
    sharedBy: 'По этой ссылке поделились результатом: уровень слов {level}.',
    sharedCta: 'Пройдите тест и сравните.',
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
      { question: 'Сохраняются ли мои ответы?', answer: 'Нет, тест работает в браузере и ничего не отправляет на сервер. В ссылку, которой можно поделиться, попадает только ваш уровень, например B1.' },
      { question: 'Как выучить слова после теста?', answer: 'Слова своего уровня можно учить короткими квизами в Telegram-боте @learn_lang_bot: он бесплатный, присылает напоминания и ведёт статистику.' },
    ],
    ctaEyebrow: 'Telegram-бот для изучения английского',
    ctaTitle: 'Учите слова своего уровня в Telegram',
    ctaSub: 'Откройте @learn_lang_bot: слова идут квизами по уровням CEFR, бот напоминает о занятиях и показывает прогресс.',
    ctaButton: 'Открыть бота',
    landingLink: 'Тест на словарный запас английского по уровням A1–C1 →',
    navLink: 'Тест слов',
  },
}
