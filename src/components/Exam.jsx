import { useEffect, useRef, useState } from "react";
import questions from "../data/questions";
import Header from "./Header";
import Sidebar from "./Sidebar";

const EN_ONLY = ["English Grammar"];
const HI_ONLY = ["Hindi Grammar"];

const Exam = ({ defaultLanguage, finish, candidate }) => {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [marked, setMarked] = useState({});
  const [visited, setVisited] = useState({});
  const [language, setLanguage] = useState(defaultLanguage);
  const [time, setTime] = useState(120 * 60);

  const submitted = useRef(false);

  /* mark question visited */
  useEffect(() => {
    setVisited(v => ({ ...v, [index]: true }));
  }, [index]);

  /* timer with auto submit */
  useEffect(() => {
    if (time <= 0 && !submitted.current) {
      submitted.current = true;
      submitExam();
      return;
    }

    const t = setInterval(() => {
      setTime(prev => prev - 1);
    }, 1000);

    return () => clearInterval(t);
  }, [time]);

  const submitExam = () => {
    if (submitted.current) return;
    submitted.current = true;

    let score = 0;
    questions.forEach((q, i) => {
      if (answers[i] === q.correct) score++;
    });

    finish(score, answers);
  };

  const q = questions[index];

  /* 🔑 LANGUAGE DECISION PER QUESTION */
  const displayLanguage = EN_ONLY.includes(q.category)
    ? "en"
    : HI_ONLY.includes(q.category)
    ? "hi"
    : language;

  const allVisited = questions.every((_, i) => visited[i]);

  const formatTime = () =>
    `${Math.floor(time / 60)}:${String(time % 60).padStart(2, "0")}`;

  return (
    <div className="exam-container">
      <Header time={formatTime()} />

      <div className="exam-body">
        {/* QUESTION PANEL */}
        <div className="question-panel">

          <div className="question-meta-bar">
            <div>Question Type: <b>MCQ</b></div>
            <div>
              Marks for correct answer: <b>1</b> | Negative Marks: <b>0</b>
            </div>
          </div>

          <div className="question-blue-bar">
            <div>Question No. {index + 1}</div>

            {!EN_ONLY.includes(q.category) && !HI_ONLY.includes(q.category) && (
              <div>
                View in :
                <select
                  value={language}
                  onChange={e => setLanguage(e.target.value)}
                >
                  <option value="en">English</option>
                  <option value="hi">Hindi</option>
                </select>
              </div>
            )}
          </div>

          <div className="question-content">
            <div className="question-text">
              {displayLanguage === "en" ? q.question_en : q.question_hi}
            </div>

            <div className="options">
              {(displayLanguage === "hi"
                 ? q.options_hi ?? q.options_en
                 : q.options_en
               ).map((op, i) => (

                <label key={i} className="option">
                  <input
                    type="radio"
                    checked={answers[index] === i}
                    onChange={() =>
                      setAnswers({ ...answers, [index]: i })
                    }
                  />
                  {op}
                </label>
              ))}
            </div>
          </div>

          {/* FOOTER BUTTONS */}
          <div className="question-footer">
            <button 
              onClick={() =>
                setMarked({ ...marked, [index]: true })
              }
            >
              Mark for Review & Next
            </button>

            <button
              onClick={() =>
                setAnswers({ ...answers, [index]: undefined })
              }
            >
              Clear Response
            </button>

            <div className="right-footer">
              <button
                disabled={index === 0}
                onClick={() => setIndex(index - 1)}
              >
                Previous
              </button>

              <button className="save-next"
                onClick={() =>
                  setIndex(Math.min(index + 1, questions.length - 1))
                }
              >
                Save & Next
              </button>
            </div>
          </div>
        </div>

        {/* SIDEBAR */}
        <Sidebar
          questions={questions}
          answers={answers}
          marked={marked}
          visited={visited}
          goTo={setIndex}
          canSubmit={allVisited}
          submitExam={submitExam}
          candidate={candidate}
        />
      </div>
    </div>
  );
};

export default Exam;

