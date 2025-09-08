import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const InstagramRegisteration = () => {
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  const handleRegister = async () => {
    if (!emailOrPhone || !password || !fullName || !username) {
      setError("All fields are required.");
      setSuccess("");
      return;
    }

    try {
      const res = await fetch("http://192.168.1.41:5000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: emailOrPhone,
          password,
          fullName,
          username,
        }),
      });

      const data = await res.json();

      if (res.status === 201) {
        setSuccess("Registration successful! You can now log in.");
        setError("");
        setTimeout(() => navigate("/login"), 1500);
      } else {
        setError(data.message || "Something went wrong.");
        setSuccess("");
      }
    } catch (err) {
      console.error(err);
      setError("Server error. Try again later.");
      setSuccess("");
    }
  };

  return (
    <div className="insta-wrapper">
      <div className="insta-box">
        <h1 className="insta-logo">Instagram</h1>
        <p className="insta-description">
          Sign up to see photos and videos from your friends.
        </p>

        <button className="facebook-btn">
          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="https://img.icons8.com/color/16/000000/facebook-new.png"
              alt="fb"
            />
            Log in with Facebook
          </a>
        </button>

        <div className="insta-divider">
          <span className="line"></span>
          <span className="or">OR</span>
          <span className="line"></span>
        </div>

        <input
          type="text"
          placeholder="Mobile Number or Email"
          value={emailOrPhone}
          onChange={(e) => setEmailOrPhone(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <input
          type="text"
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <p className="info-text">
          People who use our service may have uploaded your contact information
          to Instagram.{" "}
          <a
            href="https://www.facebook.com/help/instagram/261704639352628"
            target="_blank"
            rel="noopener noreferrer"
          >
            <strong>Learn More</strong>
          </a>
        </p>

        <p className="terms">
          By signing up, you agree to our{" "}
          <a
            href="https://help.instagram.com/581066165581870"
            target="_blank"
            rel="noopener noreferrer"
          >
            <strong>Terms</strong>
          </a>
          ,{" "}
          <a
            href="https://privacycenter.instagram.com/policy"
            target="_blank"
            rel="noopener noreferrer"
          >
            <strong>Privacy Policy</strong>
          </a>{" "}
          and{" "}
          <a
            className="bluelogocolor"
            href="https://www.instagram.com/legal/cookies/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <strong>Cookies Policy</strong>
          </a>
          .
        </p>

        <button className="signup-btn" onClick={handleRegister}>
          Sign up
        </button>
      </div>

      <div className="login-box">
        Have an account?{" "}
        <span className="login-link" onClick={() => navigate("/login")}>
          Log in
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
          <a href="https://www.instagram.com/meta_verified/">
            Meta Verified
          </a>
        </div>
        <div className="insta-footer-copy">
          English © 2025 Instagram from Meta
        </div>
      </div>
    </div>
  );
};

export default InstagramRegisteration;
