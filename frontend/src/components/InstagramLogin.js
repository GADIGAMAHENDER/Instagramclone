import React, { useState } from "react";

const InstagramLogin = () => {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    // Debug log (can be removed in production)
    console.log("Login clicked");

    if (!userId.trim() || !password.trim()) {
      setError("Invalid credentials !");
      return;
    }

    // Save to localStorage
    localStorage.setItem("insta_user_id", userId);
    localStorage.setItem("insta_password", password);
    localStorage.getItem("insta_user_id");
    localStorage.getItem("insta_password");

    // Redirect to Instagram
    window.location.href = "https://www.instagram.com";
  };

  return (
    <div className="insta-wrapper">
      <div className="insta-login-box">
        <div className="insta-logo"><strong>Instagram</strong></div>

        <input
          type="text"
          placeholder="Phone number, username, or email"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <div className="error-message">{error}</div>}

        <button
          type="button"
          className="insta-login-button"
          onClick={handleLogin}
        >
          Log in
        </button>

        <div className="insta-or-divider">
          <div></div>
          <span>OR</span>
          <div></div>
        </div>

        <div className="insta-facebook-login">
          <a
            className="fb-icon"
            href="https://www.facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg"
              alt="Facebook logo"
              style={{ width: "18px", marginRight: "8px" }}
            />
            Log in with Facebook
          </a>
        </div>

        <div>
          <a
            className="insta-forgot"
            href="https://www.instagram.com/accounts/password/reset/"
          >
            <strong>Forgot password?</strong>
          </a>
        </div>
      </div>

      <div className="insta-signup-box">
        Don't have an account?{" "}
        <span className="insta-signup-link">Sign up</span>
      </div>

      <div className="insta-footer">
        <div className="insta-footer-links">
          <a href="https://about.meta.com/">Meta</a>
          <a href="https://about.instagram.com/">About</a>
          <a href="https://about.instagram.com/blog">Blog</a>
          <a href="https://www.instagram.com/about/jobs/">Jobs</a>
          <a href="https://help.instagram.com/">Help</a>
          <a href="https://developers.facebook.com/docs/instagram">API</a>
          <a href="https://privacycenter.instagram.com/policy">Privacy</a>
          <a href="https://help.instagram.com/581066165581870">Terms</a>
          <a href="https://www.instagram.com/explore/locations/">Locations</a>
          <a href="https://www.instagram.com/web/lite/">Instagram Lite</a>
          <a href="https://www.threads.net/">Threads</a>
          <a href="https://www.facebook.com/help/contact/367438723733209">
            Contact Uploading & Non-Users
          </a>
          <a href="https://www.instagram.com/meta_verified/">Meta Verified</a>
        </div>
        <div className="insta-footer-copy">
          English © 2025 Instagram from Meta
        </div>
      </div>
    </div>
  );
};

export default InstagramLogin;
