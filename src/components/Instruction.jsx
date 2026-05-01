import { useState } from "react";
import { FaSquare } from "react-icons/fa";

const Instructions = ({ language, setLanguage, next, candidate }) => {
  const [agree, setAgree] = useState(false);

  return (
    <div className="instructions-page">
      {/* Header */}
      <div className="inst-header">
        <img
            src="/image.jpeg"
            alt="Govt Logo"
            className="govt-logo"
        />
        <div>
          <h4>Govt of Himachal Pradesh</h4>
          <p>Himachal Pradesh Rajya Chayan Aayog</p>
        </div>
      </div>

      {/* Title bar */}
      <div className="inst-title-bar">
        <span>Instructions</span>
      </div>

      {/* Content */}
      <div className="inst-content">
        <div className="inst-left">
          <h3>Kindly read the Instructions Carefully</h3>

          {/* General Instructions */}
          <h4>General Instructions:</h4>
          <ol>
            <li>Total duration of examination is <b>120 minutes</b>.</li>
            <li>
              The clock will be set at the server. The countdown timer in the top
              right corner of the screen will display the remaining time.
              When the timer reaches zero, the exam ends automatically.
            </li>
            <li>
              The Question Palette displayed on the right side of the screen
              will show the status of each question using different symbols.
            </li>
          </ol>

          {/* Question Palette */}
          <h4>Question Palette:</h4>
          <ul className="palette-list">
            <li>
              <FaSquare style={{ color: "#3498db", marginRight: "8px" }} />
              Not visited
            </li>
            <li>
              <FaSquare style={{ color: "#e74c3c", marginRight: "8px" }} />
              Not answered
            </li>
            <li>
              <FaSquare style={{ color: "#2ecc71", marginRight: "8px" }} />
              Answered
            </li>
            <li>
              <FaSquare style={{ color: "#9b59b6", marginRight: "8px" }} />
              Marked for review
            </li>
          </ul>

          {/* Navigation */}
          <h4>Navigating to a Question:</h4>
          <ol>
            <li>
              Click on the question number in the palette to go directly.
              This does <b>NOT</b> save your answer.
            </li>
            <li>
              Click <b>Save & Next</b> to save and move forward.
            </li>
            <li>
              Click <b>Mark for Review & Next</b> to mark and move forward.
            </li>
            <li>
              Marked answers will still be evaluated if selected.
            </li>
          </ol>

          {/* Answering */}
          <h4>Answering a Question:</h4>
          <ol>
            <li>Click on an option to select it.</li>
            <li>Click again or use <b>Clear Response</b> to deselect.</li>
            <li>Select another option to change answer.</li>
            <li>You <b>MUST</b> click <b>Save & Next</b> to save.</li>
            <li>
              Use <b>Mark for Review & Next</b> to review later.
            </li>
            <li>
              To change an answer, revisit the question and repeat steps.
            </li>
          </ol>

          {/* Declaration */}
          <div style={{ marginTop: "20px" }}>
            <label>
              <input
                type="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
              />{" "}
              I have read and understood the instructions carefully.
            </label>
          </div>

          {/* Next Button */}
          <div className="inst-footer-btn">
            <button disabled={!agree} onClick={next}>
              Next
            </button>
          </div>
        </div>

        {/* Right Panel */}
        <div className="inst-right">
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

      {/* Footer */}
      <div className="inst-footer">Version : 17.07.00</div>
    </div>
  );
};

export default Instructions;


