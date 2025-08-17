"use client";

import React from "react";
import styles from "./QuestionProgress.module.scss";

type Question = {
  question: string;
  answer: string;
};

interface QuestionProgressProps {
  questions: Question[];
  answers: (string | null)[];
  currentIndex: number;
}

export const QuestionProgress: React.FC<QuestionProgressProps> = ({
  questions,
  answers,
  currentIndex,
}) => {
  return (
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
  );
};
