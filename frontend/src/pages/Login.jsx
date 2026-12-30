
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Eye,
  EyeOff,
  LogIn,
  Mail,
  LockKeyhole,
  CircleHelp,
  UserPlus,
  ChevronRight,
  Star
} from "lucide-react";

export default function Login() {
  const navigate = useNavigate();

  const savedEmail = localStorage.getItem("studentEmail") || "";

  const [email, setEmail] = useState(savedEmail);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(!!savedEmail);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!email.trim() || !password) {
      setMessage("Please enter your email and password.");
      return;
    }

    setLoading(true);

    const loginDetails = {
      email: email.trim().toLowerCase(),
      password
    };

    try {
      // STUDENT LOGIN
      const studentResponse = await fetch(
        "https://event-feedback-backend-qflz.onrender.com/api/students/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(loginDetails)
        }
      );

      const studentData = await studentResponse.json().catch(() => ({}));

      if (studentResponse.ok) {
        if (rememberMe) {
          localStorage.setItem("studentEmail", loginDetails.email);
        } else {
          localStorage.removeItem("studentEmail");
        }

        navigate("/feedback", {
          state: {
            studentId: studentData.id,
            studentName: studentData.name,
            studentRollNo: studentData.rollNo,
            studentDepartment: studentData.department,
            studentEmail: studentData.email
          }
        });

        return;
      }

      // ADMIN LOGIN
      const adminResponse = await fetch(
        "https://event-feedback-backend-qflz.onrender.com/api/admin/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(loginDetails)
        }
      );

      if (adminResponse.ok) {
        localStorage.removeItem("studentEmail");
        navigate("/admin-dashboard");
        return;
      }

      setMessage("Invalid email ID or password.");

    } catch (error) {
      console.error("Login error:", error);
      setMessage(
        "Cannot connect to server. Please check whether the backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = () => {
    setMessage(
      "Password reset is not configured yet. Please contact the administrator."
    );
  };

  return (
    <main className="login-page">

      <style>{`

        * {
          box-sizing: border-box;
        }

        .login-page {
          min-height: 100vh;
          background: linear-gradient(180deg, #eee5ff, #faf7ff);
          font-family: Arial, Helvetica, sans-serif;
          color: #28105e;
        }

        .login-header {
          position: relative;
          min-height: 290px;
          padding: 35px 20px 65px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 38px;
          color: white;
          text-align: center;
          overflow: hidden;
          background:
            radial-gradient(circle at 15% 10%, #a94cff 0, transparent 23%),
            radial-gradient(circle at 85% 15%, #a94cff 0, transparent 25%),
            linear-gradient(120deg, #250052, #5800ae, #26004f);
          border-bottom: 12px solid #f5c51b;
        }

        .login-header::before {
          content: "";
          position: absolute;
          inset: 0;
          opacity: 0.5;
          background:
            radial-gradient(ellipse at 50% 0%, #d7a0ff 0, transparent 35%),
            repeating-linear-gradient(
              120deg,
              transparent 0 70px,
              rgba(255,255,255,0.04) 71px 73px
            );
          pointer-events: none;
        }

        .login-logo {
          position: relative;
          width: 180px;
          height: 180px;
          object-fit: contain;
          border: 5px solid #f5c51b;
          border-radius: 50%;
          background: #26004f;
          flex-shrink: 0;
        }

        .login-divider {
          position: relative;
          width: 3px;
          height: 175px;
          background: white;
        }

        .login-brand {
          position: relative;
        }

        .login-brand h1 {
          margin: 0;
          font-size: clamp(38px, 5vw, 67px);
          font-weight: 900;
          letter-spacing: 2px;
          color: white;
        }

        .login-brand h2 {
          margin: 0;
          color: #ffdc32;
          font-size: clamp(23px, 3vw, 40px);
          font-weight: 800;
        }

        .login-brand p {
          margin: 12px 0 0;
          font-size: clamp(18px, 2.5vw, 31px);
          font-weight: bold;
          font-style: italic;
          color: white;
        }

        .login-main {
          position: relative;
          display: flex;
          justify-content: center;
          padding: 0 18px 45px;
          margin-top: -45px;
        }

        .login-card {
          width: 100%;
          max-width: 790px;
          position: relative;
          padding: 65px 38px 30px;
          background: white;
          border: 2px solid #a96bea;
          border-radius: 32px;
          box-shadow: 0 12px 35px rgba(61, 0, 120, 0.20);
        }

        .login-star {
          position: absolute;
          top: -36px;
          left: 50%;
          transform: translateX(-50%);
          width: 88px;
          height: 88px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 5px solid #f5c51b;
          border-radius: 50%;
          color: #ffdc32;
          background: #390078;
          box-shadow: 0 5px 12px rgba(0,0,0,0.15);
        }

        .login-decoration {
          width: 85%;
          height: 13px;
          margin: 0 auto 12px;
          border-top: 7px solid #f5c51b;
          border-radius: 50%;
        }

        .login-welcome {
          margin: 0;
          text-align: center;
          font-size: clamp(32px, 5vw, 48px);
          font-weight: 900;
          color: #390078;
        }

        .login-description {
          margin: 5px 0 25px;
          text-align: center;
          color: #45376b;
          font-size: 19px;
          line-height: 1.5;
        }

        .login-input-box {
          display: flex;
          align-items: center;
          gap: 17px;
          height: 78px;
          padding: 0 22px;
          margin-bottom: 18px;
          border: 2px solid #d0c2e9;
          border-radius: 17px;
          background: #fff;
          color: #41008b;
          transition: 0.2s;
        }

        .login-input-box:focus-within {
          border-color: #7500ca;
          box-shadow: 0 0 0 4px rgba(117, 0, 202, 0.10);
        }

        .login-input-box input {
          flex: 1;
          min-width: 0;
          border: none;
          outline: none;
          background: transparent;
          color: #28105e;
          font-size: 21px;
          font-family: inherit;
        }

        .login-input-box input::placeholder {
          color: #88809f;
        }

        .login-eye {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 5px;
          border: none;
          background: transparent;
          color: #41008b;
          cursor: pointer;
        }

        .login-options {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin: 15px 3px 22px;
        }

        .login-remember {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #321064;
          font-size: 17px;
          font-weight: 600;
          cursor: pointer;
        }

        .login-remember input {
          width: 23px;
          height: 23px;
          accent-color: #6500b9;
          cursor: pointer;
        }

        .login-forgot {
          display: flex;
          align-items: center;
          gap: 8px;
          border: none;
          background: transparent;
          color: #5700aa;
          font-size: 16px;
          font-weight: 700;
          cursor: pointer;
        }

        .login-forgot:hover {
          text-decoration: underline;
        }

        .login-error {
          margin: 12px 0;
          padding: 12px;
          border-radius: 10px;
          background: #fff0f0;
          border: 1px solid #ffbaba;
          color: #c62828;
          text-align: center;
          font-size: 14px;
        }

        .login-button {
          width: 100%;
          min-height: 78px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          border: none;
          border-bottom: 6px solid #f5c51b;
          border-radius: 19px;
          background: linear-gradient(100deg, #7800c9, #5000a0);
          color: white;
          font-size: 29px;
          font-weight: 900;
          cursor: pointer;
          box-shadow: 0 7px 16px rgba(83, 0, 160, 0.20);
          transition: 0.2s;
        }

        .login-button:hover:not(:disabled) {
          transform: translateY(-3px);
          background: linear-gradient(100deg, #8b12dc, #5b00b4);
        }

        .login-button:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .login-register-heading {
          display: flex;
          align-items: center;
          gap: 20px;
          margin: 22px 0 15px;
          color: #33205f;
          font-size: 19px;
          font-weight: 700;
          justify-content: center;
        }

        .login-register-heading::before,
        .login-register-heading::after {
          content: "";
          flex: 1;
          height: 2px;
          background: #d3c9e4;
        }

        .login-register {
          min-height: 95px;
          display: flex;
          align-items: center;
          gap: 18px;
          padding: 14px 25px;
          border: 2px solid #b77be9;
          border-radius: 19px;
          background: #f4eaff;
          color: #49008d;
          text-decoration: none;
          transition: 0.2s;
        }

        .login-register:hover {
          background: #ead8ff;
          transform: translateY(-2px);
        }

        .login-register-text {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        .login-register-text strong {
          font-size: 25px;
        }

        .login-register-text span {
          font-size: 17px;
        }

        .login-footer {
          padding: 30px 15px 25px;
          text-align: center;
          color: white;
          background: linear-gradient(110deg, #280052, #6500b5, #280052);
          border-top: 10px solid #f5c51b;
        }

        .login-footer h3 {
          margin: 0;
          font-size: 25px;
        }

        .login-footer p {
          margin: 5px 0 17px;
          color: #e8d8ff;
          font-size: 16px;
        }

        .login-socials {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 15px;
        }

        .login-socials a {
          min-width: 190px;
          display: inline-flex;
          justify-content: center;
          align-items: center;
          gap: 10px;
          padding: 12px 20px;
          border: 2px solid white;
          border-radius: 35px;
          color: white;
          text-decoration: none;
          font-size: 16px;
          font-weight: 700;
          transition: 0.2s;
        }

        .login-socials a:hover {
          background: rgba(255,255,255,0.15);
          transform: translateY(-2px);
        }

        .login-copyright {
          margin: 20px 0 0 !important;
          font-size: 14px !important;
          color: white !important;
        }

        @media (max-width: 600px) {

          .login-header {
            flex-direction: column;
            gap: 13px;
            padding: 25px 12px 60px;
            min-height: auto;
          }

          .login-logo {
            width: 115px;
            height: 115px;
          }

          .login-divider {
            display: none;
          }

          .login-brand h1 {
            font-size: 37px;
          }

          .login-brand h2 {
            font-size: 23px;
          }

          .login-brand p {
            font-size: 18px;
          }

          .login-main {
            padding: 0 12px 28px;
            margin-top: -35px;
          }

          .login-card {
            padding: 55px 17px 22px;
            border-radius: 23px;
          }

          .login-star {
            width: 72px;
            height: 72px;
            top: -29px;
          }

          .login-welcome {
            font-size: 32px;
          }

          .login-description {
            font-size: 14px;
            margin-bottom: 22px;
          }

          .login-input-box {
            height: 62px;
            padding: 0 13px;
            gap: 12px;
            border-radius: 13px;
          }

          .login-input-box svg {
            width: 25px;
            height: 25px;
          }

          .login-input-box input {
            font-size: 16px;
          }

          .login-options {
            align-items: flex-start;
            flex-wrap: wrap;
          }

          .login-remember {
            font-size: 14px;
          }

          .login-forgot {
            font-size: 13px;
          }

          .login-button {
            min-height: 63px;
            font-size: 22px;
          }

          .login-register {
            min-height: 78px;
            padding: 12px;
            gap: 10px;
          }

          .login-register > svg:first-child {
            width: 32px;
          }

          .login-register-text strong {
            font-size: 19px;
          }

          .login-register-text span {
            font-size: 13px;
          }

          .login-footer h3 {
            font-size: 21px;
          }

          .login-socials {
            gap: 10px;
          }

          .login-socials a {
            min-width: 145px;
            padding: 10px 12px;
            font-size: 13px;
          }
        }

        /* COMPACT LAPTOP VIEW */
@media (min-width: 769px) and (max-width: 1800px) {

  .login-header {
    min-height: 190px;
    padding: 20px;
    gap: 25px;
    border-bottom-width: 8px;
  }

  .login-logo {
    width: 125px;
    height: 125px;
    border-width: 4px;
  }

  .login-divider {
    height: 120px;
  }

  .login-brand h1 {
    font-size: 46px;
  }

  .login-brand h2 {
    font-size: 28px;
  }

  .login-brand p {
    font-size: 20px;
    margin-top: 7px;
  }

  .login-main {
    margin-top: -30px;
    padding-bottom: 30px;
  }

  .login-card {
    max-width: 570px;
    padding: 48px 30px 25px;
    border-radius: 23px;
  }

  .login-star {
    width: 70px;
    height: 70px;
    top: -28px;
  }

  .login-star svg {
    width: 36px;
    height: 36px;
  }

  .login-welcome {
    font-size: 34px;
  }

  .login-description {
    font-size: 15px;
    margin-bottom: 20px;
  }

  .login-input-box {
    height: 58px;
    padding: 0 16px;
    gap: 12px;
    margin-bottom: 13px;
    border-radius: 12px;
  }

  .login-input-box input {
    font-size: 16px;
  }

  .login-input-box svg {
    width: 22px;
    height: 22px;
  }

  .login-remember {
    font-size: 14px;
  }

  .login-remember input {
    width: 18px;
    height: 18px;
  }

  .login-forgot {
    font-size: 14px;
  }

  .login-button {
    min-height: 58px;
    font-size: 21px;
    border-radius: 13px;
  }

  .login-register {
    min-height: 72px;
    padding: 12px 18px;
  }

  .login-register > svg:first-child {
    width: 34px;
    height: 34px;
  }

  .login-register-text strong {
    font-size: 19px;
  }

  .login-register-text span {
    font-size: 14px;
  }

  .login-footer {
    padding: 20px 15px;
  }

  .login-footer h3 {
    font-size: 21px;
  }

  .login-footer p {
    font-size: 14px;
  }

  .login-socials a {
    padding: 9px 17px;
    font-size: 14px;
  }
}

      `}
      
      
      </style>

      {/* TOP BANNER */}
      <header className="login-header">

        <img
          src="/pesu-da-logo.webp"
          alt="PESU DA Logo"
          className="login-logo"
        />

        <div className="login-divider"></div>

        <div className="login-brand">
          <h1>PESU DA</h1>
          <h2>Event Feedback System</h2>
          <p>— Your Voice Matters —</p>
        </div>

      </header>

      {/* LOGIN CARD */}
      <section className="login-main">

        <div className="login-card">

          <div className="login-star">
            <Star size={48} fill="#ffdc32" />
          </div>

          <div className="login-decoration"></div>

          <h2 className="login-welcome">
            Welcome Back!
          </h2>

          <p className="login-description">
            Login to share your feedback and help us improve
            our events.
          </p>

          <form onSubmit={handleLogin}>

            {/* EMAIL */}
            <div className="login-input-box">
              <Mail size={30} fill="#41008b" color="#41008b" />

              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="username"
                required
              />
            </div>

            {/* PASSWORD */}
            <div className="login-input-box">
              <LockKeyhole size={30} fill="#41008b" color="#41008b" />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="login-eye"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={27} /> : <Eye size={27} />}
              </button>
            </div>

            {/* REMEMBER AND FORGOT */}
            <div className="login-options">

              <label className="login-remember">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                Remember Me
              </label>

              <button
                type="button"
                className="login-forgot"
                onClick={handleForgotPassword}
              >
                <CircleHelp size={24} />
                Forgot Password?
              </button>

            </div>

            {/* ERROR MESSAGE */}
            {message && (
              <p className="login-error" role="alert">
                {message}
              </p>
            )}

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              <LogIn size={29} />
              {loading ? "Checking..." : "Login"}
            </button>

          </form>

          {/* CREATE ACCOUNT */}
          <div className="login-register-heading">
            New Student?
          </div>

          <Link to="/" className="login-register">

            <UserPlus size={48} />

            <div className="login-register-text">
              <strong>Create Account</strong>
              <span>Register as a new student</span>
            </div>

            <ChevronRight size={32} />

          </Link>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="login-footer">

        <h3>Connect With Us</h3>
        <p>Follow us on social media</p>

        <div className="login-socials">

          <a
            href="https://www.instagram.com/pesuda.in/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>

          <a
            href="https://youtube.com/@pesuda.stagetn"
            target="_blank"
            rel="noopener noreferrer"
          >
            YouTube Channel
          </a>

        </div>

        <p className="login-copyright">
          © 2026 Event Feedback System | PESU DA
        </p>

      </footer>

    </main>
  );
}
