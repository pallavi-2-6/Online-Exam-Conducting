import { useState } from "react";
import questions from "../data/questions";

/* ===== CATEGORY LANGUAGE RULES ===== */
const ENGLISH_ONLY = ["English Grammar"];
const HINDI_ONLY = ["Hindi Grammar"];

const Result = ({ score, answers, language }) => {
  const [view, setView] = useState("all"); // all | correct | wrong
  const [viewLang, setViewLang] = useState(language || "en");

  /* ---------- FILTER LOGIC ---------- */
  const shouldShow = (q, index) => {
    const userAnswer = answers[index];
    const attempted = userAnswer !== null && userAnswer !== undefined;

    const correctIndex = q.correct ?? q.correct_option;
    const correct = attempted && userAnswer === correctIndex;

    if (view === "all") return true;
    if (view === "correct") return correct;
    if (view === "wrong") return !correct; // includes unattempted
    return true;
  };

  return (
    <div className="result-page">
      <div className="result-card">
        <h2>Examination Result</h2>

        <p className="result-score">
          Score: <b>{score}</b> / {questions.length}
        </p>

        {/* ===== FILTER BUTTONS ===== */}
        <div className="result-filter-buttons">
          <button
            className={view === "all" ? "active" : ""}
            onClick={() => setView("all")}
          >
            All Questions
          </button>

          <button
            className={view === "correct" ? "active" : ""}
            onClick={() => setView("correct")}
          >
            Correct
          </button>

          <button
            className={view === "wrong" ? "active" : ""}
            onClick={() => setView("wrong")}
          >
            Wrong / Unattempted
          </button>
        </div>

        {/* ===== LANGUAGE SWITCH ===== */}
        <div className="result-lang-switch">
          <span>View Language:</span>
          <button onClick={() => setViewLang("en")}>English</button>
          <button onClick={() => setViewLang("hi")}>Hindi</button>
        </div>

        {/* ===== QUESTION LIST ===== */}
        <div className="result-scroll-container">
          {questions.map((q, index) => {
            if (!shouldShow(q, index)) return null;

            const userAnswer = answers[index];
            const attempted =
              userAnswer !== null && userAnswer !== undefined;

            const correctIndex = q.correct ?? q.correct_option;
            const correct = attempted && userAnswer === correctIndex;

            /* ---------- LANGUAGE ENFORCEMENT ---------- */
            let displayLang = viewLang;
            if (ENGLISH_ONLY.includes(q.category)) displayLang = "en";
            if (HINDI_ONLY.includes(q.category)) displayLang = "hi";

            const questionText =
              displayLang === "en"
                ? q.question_en
                : q.question_hi ?? q.question_en;

            const options =
              displayLang === "hi"
                ? q.options_hi ?? q.options_en
                : q.options_en;

            return (
              <div
                key={index}
                className={`result-question-box ${
                  correct
                    ? "correct"
                    : attempted
                    ? "wrong"
                    : "not-attempted"
                }`}
              >
                <p className="result-question-text">
                  <b>Q{index + 1}.</b> {questionText}
                </p>

                <p className="result-category">
                  <b>Category:</b> {q.category}
                </p>

                {/* ===== ANSWER DISPLAY ===== */}
                {attempted && correct && (
                  <p className="result-answer-correct">
                    ✔ Correct Answer: {options[correctIndex]}
                  </p>
                )}

                {attempted && !correct && (
                  <>
                    <p className="result-answer-wrong">
                      Your Answer: {options[userAnswer]}
                    </p>
                    <p className="result-answer-correct">
                      Correct Answer: {options[correctIndex]}
                    </p>
                  </>
                )}

                {!attempted && (
                  <>
                    <p className="result-not-attempted">
                      Not Attempted
                    </p>
                    <p className="result-answer-correct">
                      Correct Answer: {options[correctIndex]}
                    </p>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Result;
