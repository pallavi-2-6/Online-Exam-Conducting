const Header = ({ time }) => {
  return (
    <div className="exam-header">
      <div>
        <b>Trained Graduate Teacher – Mock Exam</b>
      </div>
      <div>
        Time Left : <b>{time}</b>
      </div>
    </div>
  );
};

export default Header;
