
import { useState } from "react";

// const InstructionsStep2 = ({ prev, startExam, setLanguage }) => {
  const InstructionsStep2 = ({ prev, startExam, candidate }) => {

  const [agree, setAgree] = useState(false);
  const [selectedLang, setSelectedLang] = useState("");

  const canStart = agree && selectedLang;

  const handleStart = () => {
    setLanguage(selectedLang); 
    startExam();
  };

  return (
    <div className="instructions-page">
      {/* Title Bar */}
      <div className="inst-title-bar">
        <span>Other Important Instructions</span>
      </div>

      <div className="inst-content">
        {/* LEFT SIDE */}
        <div className="inst-left">
          <ol>
            {/* Instruction 1 */}
            <li>
              Questions will be available in <b>English and Hindi</b> languages
              only.
            </li>

            {/* Instruction 2 */}
            <li>
              The default language chosen by the candidate will be used to
              display all the questions during the examination.
            </li>

            {/* Instruction 3 */}
            <li>
              To see a given question in another language, a candidate can click
              on the <b>View in</b> drop-down and select the desired language.
            </li>

            {/* Instruction 4 */}
            <li>
              One question will be displayed on the screen at a time. Candidates
              are advised to manage their time carefully for each question.
            </li>

            {/* Instruction 5 */}
            <li>
              Each question will have <b>4 options</b>, out of which only{" "}
              <b>one</b> option will be the correct answer.
            </li>

            {/* Instruction 6 */}
            <li>
              In case of any discrepancy between the English and Hindi versions
              of a question, the <b>English version will prevail</b>.
            </li>

            {/* Instruction 7 */}
            <li>
              There is <b>NO negative marking</b> for wrong answers.
            </li>
          </ol>

          {/* LANGUAGE SELECTION */}
          <div style={{ marginTop: "25px" }}>
            <label>
              <b>Choose your default language :</b>{" "}
              <select
                value={selectedLang}
                onChange={(e) => setSelectedLang(e.target.value)}
              >
                <option value="">-- Select --</option>
                <option value="en">English</option>
                <option value="hi">Hindi</option>
              </select>
            </label>
          </div>

          <p style={{ color: "red", marginTop: "10px" }}>
            Please note that all questions will appear in your default language.
          </p>

          {/* DECLARATION */}
          <div style={{ marginTop: "20px" }}>
            <label>
              <input
                type="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
              />{" "}
              I have read and understood all the instructions carefully.
            </label>
          </div>

          {/* BUTTONS */}
          <div className="inst-footer-btn">
            <button onClick={prev}>Previous</button>
            <button disabled={!agree} onClick={startExam}>
              I am ready to begin
             </button>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="inst-right">
          <div className="candidate-box">
            {/* <div className="candidate-photo"></div> */}
            {/* <p>
              <b>John Smith</b>
            </p> */}
            <div className="candidate-box">
  <img
    src={candidate?.photo}
    alt="Candidate"
    className="candidate-photo"
  />
  <p><b>{candidate?.name}</b></p>
</div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default InstructionsStep2;
