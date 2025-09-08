import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const InstagramLogin = () => {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!userId.trim() || !password.trim()) {
      setError("Invalid credentials!");
      return;
    }

    try {
      const res = await fetch("http://192.168.1.41:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, password }),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("insta_user_id", userId);
        localStorage.setItem("token", data.token || "demo_token");
        navigate("/uploadpost");
      } else {
        setError(data.message || "Login failed.");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Server error. Please try again.");
    }
  };

  return (
    <div className="insta-wrapper">
      <div className="insta-login-box">
        <div className="insta-logo">Instagram</div>

        <form onSubmit={handleLogin}>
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
          <button type="submit" className="insta-login-button">
            Log in
          </button>
        </form>

        <div className="insta-or-divider">
          <div></div>
          <span>OR</span>
          <div></div>
        </div>

        <div className="insta-facebook-login">
          <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg"
              alt="Facebook"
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
        <span className="insta-signup-link">
          <Link className="insta-signup-link" to="/register">Sign up</Link>
        </span>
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
