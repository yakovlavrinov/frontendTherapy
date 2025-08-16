"use client";

import { useState, useEffect } from "react";
import Head from "next/head";
import styles from "./TestPage.module.scss";
import { CategoriesSidebar } from "src/components/CategoriesSidebar/CategoriesSidebar";

type Question = {
  category: string;
  question: string;
  options: string[];
  answer: string;
};

// --- Заглушка API ---
// В реальном API этот код можно вынести в отдельный модуль и заменить на fetch()
const allQuestions: Question[] = [
  {
    category: "HTML",
    question: "Что делает тег <meta>?",
    options: [
      "Добавляет изображение",
      "Добавляет ссылку",
      "Предоставляет метаинформацию о документе",
      "Создает таблицу",
    ],
    answer: "Предоставляет метаинформацию о документе",
  },
  {
    category: "CSS",
    question: "Что делает свойство z-index?",
    options: [
      "Устанавливает прозрачность",
      "Определяет порядок наложения элементов",
      "Изменяет шрифт",
      "Настраивает отступы",
    ],
    answer: "Определяет порядок наложения элементов",
  },
  {
    category: "JS",
    question: "Что вернет typeof null?",
    options: ["null", "object", "undefined", "number"],
    answer: "object",
  },
  {
    category: "JS",
    question: "Что делает метод Array.prototype.map?",
    options: [
      "Изменяет оригинальный массив",
      "Фильтрует массив",
      "Создает новый массив с результатом вызова функции",
      "Удаляет элементы массива",
    ],
    answer: "Создает новый массив с результатом вызова функции",
  },
  {
    category: "JS",
    question: "Что делает метод Array.prototype.filter?",
    options: [
      "Изменяет оригинальный массив",
      "Создает новый массив с элементами, прошедшими проверку",
      "Сортирует массив по возрастанию",
      "Удаляет первый элемент массива",
    ],
    answer: "Создает новый массив с элементами, прошедшими проверку",
  },
  {
    category: "JS",
    question: "Чему равен typeof null в JavaScript?",
    options: ["'null'", "'object'", "'undefined'", "'number'"],
    answer: "'object'",
  },
  {
    category: "JS",
    question: "Какой результат выражения '2' + 2 в JavaScript?",
    options: ["4", "'22'", "NaN", "Ошибка выполнения"],
    answer: "'22'",
  },
  {
    category: "TS",
    question: 'Что такое "unknown" в TypeScript?',
    options: ["Аналог any, но безопаснее", "Тип строки", "Тип объекта", "Тип массива"],
    answer: "Аналог any, но безопаснее",
  },
  {
    category: "React",
    question: "Что делает хук useEffect?",
    options: [
      "Создает компонент",
      "Управляет состоянием",
      "Позволяет выполнять побочные эффекты",
      "Создает ref",
    ],
    answer: "Позволяет выполнять побочные эффекты",
  },
  {
    category: "Redux",
    question: "Что такое reducer в Redux?",
    options: [
      "Функция, изменяющая состояние в ответ на action",
      "Компонент",
      "Хранилище",
      "Мидлвар",
    ],
    answer: "Функция, изменяющая состояние в ответ на action",
  },
  {
    category: "MobX",
    question: "Что делает функция makeAutoObservable?",
    options: [
      "Делает компонент асинхронным",
      "Превращает объект в observable",
      "Устанавливает тему",
      "Создает store",
    ],
    answer: "Превращает объект в observable",
  },
  {
    category: "Next",
    question: "Что делает getServerSideProps?",
    options: [
      "Загружает стили",
      "Определяет маршруты",
      "Позволяет получать данные на сервере при каждом запросе",
      "Создает API",
    ],
    answer: "Позволяет получать данные на сервере при каждом запросе",
  },
];

// Заглушка API
function fetchQuestionsMock(category: string, page: number, limit: number) {
  return new Promise<{ items: Question[]; total: number }>((resolve) => {
    setTimeout(() => {
      const filtered = allQuestions.filter((q) => q.category === category);
      const total = filtered.length;
      const start = (page - 1) * limit;
      const end = start + limit;
      const items = filtered.slice(start, end);
      resolve({ items, total });
    }, 500); // имитация задержки сети
  });
}

export default function TestPage() {
  const [activeCategory, setActiveCategory] = useState("JS");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<(string | null)[]>([]);
  const [selected, setSelected] = useState<string | null>(null);

  // Загрузка данных через заглушку API
  useEffect(() => {
    setLoading(true);
    setError(null);

    fetchQuestionsMock(activeCategory, page, pageSize)
      .then((data) => {
        setQuestions(data.items);
        setTotal(data.total);
        setAnswers(Array(data.items.length).fill(null));
        setCurrentIndex(0);
        setSelected(null);
      })
      .catch(() => setError("Ошибка загрузки вопросов"))
      .finally(() => setLoading(false));
  }, [activeCategory, page]);

  const currentQuestion = questions[currentIndex];

  const handleSelect = (option: string) => {
    setSelected(option);
    setAnswers((prev) => {
      const updated = [...prev];
      updated[currentIndex] = option;
      return updated;
    });
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelected(answers[currentIndex + 1] ?? null);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      setSelected(answers[currentIndex - 1] ?? null);
    }
  };

  const handleRestart = () => {
    setAnswers(Array(questions.length).fill(null));
    setCurrentIndex(0);
    setSelected(null);
  };

  const correctCount = answers.filter((ans, idx) => ans === questions[idx]?.answer).length;

  const totalPages = Math.ceil(total / pageSize);
  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  return (
    <div className={styles.container}>
      <Head>
        <title>Тесты — Frontend</title>
      </Head>

      <CategoriesSidebar
        activeCategory={activeCategory}
        setActiveCategory={(cat) => {
          setActiveCategory(cat);
          setPage(1);
        }}
      />

      <main className={styles.main}>
        {loading ? (
          <div className={styles.loader}>Загрузка...</div>
        ) : error ? (
          <div className={styles.error}>{error}</div>
        ) : questions.length === 0 ? (
          <div className={styles.noQuestions}>В этой категории пока нет вопросов</div>
        ) : (
          <div className={styles.questionCard}>
            {/* Прогресс */}
            <div className={styles.questionsScale}>
              {questions.map((q, i) => {
                const userAnswer = answers[i];
                const isCorrect = userAnswer === q.answer;
                return (
                  <div
                    key={i}
                    className={`${styles.dash}
                      ${userAnswer !== null
                        ? isCorrect
                          ? styles.dash__true
                          : styles.dash__false
                        : ""}
                      ${i === currentIndex ? styles.dash__current : ""}
                    `}
                  />
                );
              })}
            </div>

            {/* Вопрос */}
            <h3 className={styles.questionTitle}>{currentQuestion.question}</h3>
            <div className={styles.optionsWrapper}>
              {currentQuestion.options.map((opt) => {
                const userAnswer = answers[currentIndex];
                let optionClass = styles.optionButton;

                if (userAnswer) {
                  if (opt === currentQuestion.answer) {
                    optionClass += ` ${styles.correct}`;
                  } else if (opt === userAnswer) {
                    optionClass += ` ${styles.incorrect}`;
                  }
                }

                return (
                  <button
                    key={opt}
                    onClick={() => handleSelect(opt)}
                    className={optionClass}
                    disabled={userAnswer !== null}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {/* Навигация */}
            <div className={styles.navWrapper}>
              {currentIndex > 0 && (
                <button onClick={handlePrev} className={styles.prevButton}>
                  Назад
                </button>
              )}
              {currentIndex < questions.length - 1 && answers[currentIndex] && (
                <button onClick={handleNext} className={styles.nextButton}>
                  Следующий
                </button>
              )}
            </div>

            {/* Результат */}
            {answers.every((a) => a !== null) && currentIndex === questions.length - 1 && (
              <div className={styles.resultWrapper}>
                <div className={styles.resultMessage}>
                  Тест завершен! Правильных ответов: {correctCount} из {questions.length}
                </div>
                <button onClick={handleRestart} className={styles.restartButton}>
                  Пройти заново
                </button>
              </div>
            )}

            {/* Пагинация */}
            <div className={styles.pagination}>
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  className={`${styles.pageButton} ${page === i + 1 ? styles.pageButtonActive : ""}`}
                  onClick={() => handlePageChange(i + 1)}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
