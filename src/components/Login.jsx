const Login = ({ onSignIn }) => {
  return (
    <div className="login-page">
      <div className="top-bar"></div>

      <div className="info-bar">
        <div>
          <div className="system-name">System Name :</div>
          <div className="system-code">C001</div>
          <p className="note">
            Kindly contact the invigilator if there are any discrepancies in the
            Name and Photograph displayed on the screen
          </p>
        </div>
        <div className="photo-box"></div>
      </div>

      <div className="login-box">
        <div className="login-title">Login</div>

        <div className="input-group">
          <span className="icon">👤</span>
          <input type="text" placeholder="User ID" />
        </div>

        <div className="input-group">
          <span className="icon">🔒</span>
          <input type="password" placeholder="Password" />
        </div>

        {/* 🔴 FIX IS HERE */}
        <button className="login-btn" onClick={onSignIn}>
          Sign In
        </button>
      </div>

      <div className="footer">Version 17.05.21</div>
    </div>
  );
};

export default Login;
