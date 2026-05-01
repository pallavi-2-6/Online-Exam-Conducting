
import { useState } from "react";
import "./App.css";
import Result from "./components/Result";
import Login from "./components/Login";
import Instructions from "./components/Instruction";
import InstructionsStep2 from "./components/InstructionsStep2";
import Exam from "./components/Exam";

function App() {
  const [page, setPage] = useState("login");
  const [language, setLanguage] = useState("en");
  const [result, setResult] = useState(null);

  const candidate = {
    name: "321116-Aman",
    photo: "/profile.jpg" 
  };

  const finishExam = (score, answers) => {
    setResult({ score, answers });
    setPage("result");
  };

  return (
    <>
      {page === "login" && (
        <Login onSignIn={() => setPage("inst1")} />
      )}

      {page === "inst1" && (
        <Instructions
          next={() => setPage("inst2")}
          candidate={candidate}
        />
      )}

      {page === "inst2" && (
        <InstructionsStep2
          prev={() => setPage("inst1")}
          setLanguage={setLanguage}
          startExam={() => setPage("exam")}
          candidate={candidate}
        />
      )}

      {page === "exam" && (
         <Exam
            defaultLanguage={language}
            finish={finishExam}
            candidate={candidate}
          />
      )}

      {/* {page === "result" && (
        <div style={{ padding: "40px", fontSize: "20px" }}>
          <h2>Exam Finished</h2>
          <p>Score: <b>{result?.score}</b></p>
          <p>Language: <b>{language}</b></p>
        </div>
      )} */}

      {page === "result" && (
      <Result
        score={result.score}
        answers={result.answers}
        language={language}
      />
)}

    </>
  );
}

export default App;
