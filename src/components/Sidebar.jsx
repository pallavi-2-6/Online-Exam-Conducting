
const Sidebar = ({
  questions,
  answers,
  marked,
  visited,
  goTo,
  canSubmit,
  submitExam,
  candidate
}) => {

  const getStatus = (i) => {
  if (marked[i] && answers[i] !== undefined) return "marked-answered";
  if (marked[i]) return "marked";
  if (answers[i] !== undefined) return "answered";
  if (visited[i]) return "not-answered";
  return "not-visited";
};


  return (
    <div className="sidebar">
      {/* <div className="candidate-box">
        <div className="candidate-photo"></div>
        <p><b>John Smith</b></p>
      </div> */}
      <div className="candidate-box">
  <img
    src={candidate.photo}
    alt="Candidate"
    className="candidate-photo"
  />
  <p className="candidate-name">{candidate.name}</p>
</div>


      <div className="legend-box">
        <div><span className="circle answered"></span> Answered</div>
        <div><span className="circle not-answered"></span> Not Answered</div>
        <div><span className="circle not-visited"></span> Not Visited</div>
        <div><span className="circle marked"></span> Marked for Review</div>
      <div>
    <span className="circle marked-answered"></span>
    Answered & Marked for Review
  </div>
</div>


      <h4>Choose a Question</h4>

      
    <div className="palette-scroll">
  <div className="palette">

  {questions.map((_, i) => {
    const status = getStatus(i);
    return (
      <div
        key={i}
        className={`palette-item ${status}`}
        onClick={() => goTo(i)}
      >
        {i + 1}
             </div>
           );
         })}
         </div>
    </div>


      <button
        className="submit-btn"
        disabled={!canSubmit}
        onClick={submitExam}
      >
        Submit
      </button>
    </div>
  );
};

export default Sidebar;
