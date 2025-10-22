

import React, { useState } from "react";
import "./SignInModal.css";

export default function SignInModal({ open, onClose }) {
  const [tab, setTab] = useState("signup"); // 'signup' or 'signin'
  const [showSocial, setShowSocial] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username || !password) {
      setError("Please enter both username and password.");
      return;
    }
    setError("");
    setShowSocial(true);
  };

  const handleTab = (t) => {
    setTab(t);
    setShowSocial(false);
    setError("");
    setUsername("");
    setPassword("");
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        <div className="tab-row">
          <button className={tab === "signup" ? "tab active" : "tab"} onClick={() => handleTab("signup")}>Sign Up</button>
          <button className={tab === "signin" ? "tab active" : "tab"} onClick={() => handleTab("signin")}>Sign In</button>
        </div>
        <h2 style={{marginTop:0}}>{showSocial ? (tab === "signup" ? "Sign Up Success!" : "Welcome Back!") : (tab === "signup" ? "Create your account" : "Sign in to your account")}</h2>
        {tab === "signup" ? (
          <>
            <div className="helper-text">Sign up quickly using your favorite social account</div>
            <div className="social-buttons">
              <button className="google-btn">
                <img src="https://img.icons8.com/color/48/000000/google-logo.png" alt="Google" />
                Sign up with Google
              </button>
              <button className="facebook-btn">
                <img src="https://img.icons8.com/color/48/000000/facebook-new.png" alt="Facebook" />
                Sign up with Facebook
              </button>
              <button className="instagram-btn">
                <img src="https://img.icons8.com/color/48/000000/instagram-new.png" alt="Instagram" />
                Sign up with Instagram
              </button>
            </div>
            <div className="divider">or</div>
            <div className="helper-text">Already have an account? <span style={{color:'#2563eb',cursor:'pointer'}} onClick={()=>setTab('signin')}>Sign in</span></div>
          </>
        ) : (
          <>
            <form className="signin-form" onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Username"
                className="input-box"
                value={username}
                onChange={e => setUsername(e.target.value)}
                autoFocus
              />
              <input
                type="password"
                placeholder="Password"
                className="input-box"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
              <a href="#" className="forgot-link">Forgot password?</a>
              {error && <div className="error-msg">{error}</div>}
              <button type="submit" className="signup-btn">Sign In</button>
            </form>
            <div className="divider">or</div>
            <div className="helper-text">Don't have an account? <span style={{color:'#2563eb',cursor:'pointer'}} onClick={()=>setTab('signup')}>Sign up</span></div>
          </>
        )}
      </div>
    </div>
  );
}
