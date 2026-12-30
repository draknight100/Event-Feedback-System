
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  UserPlus,
  UserRound,
  Hash,
  GraduationCap,
  Mail,
  LockKeyhole,
  ArrowRight
} from "lucide-react";

function CustomerRegister() {
  const [name, setName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [department, setDepartment] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // RESPONSIVE CSS - MOBILE, TABLET AND LAPTOP
  useEffect(() => {
    const style = document.createElement("style");

    style.innerHTML = `
      * {
        box-sizing: border-box;
      }

      /* LAPTOP VIEW */
      @media screen and (min-width: 769px) and (max-width: 1800px) {

        .register-hero {
          padding: 20px 5% 45px !important;
        }

        .register-logo {
          width: 125px !important;
          height: 125px !important;
        }

        .register-divider {
          height: 115px !important;
          width: 3px !important;
        }

        .register-hero-content {
          gap: 22px !important;
        }

        .register-hero-text h1 {
          font-size: 46px !important;
        }

        .register-hero-text h2 {
          font-size: 28px !important;
        }

        .register-hero-text p {
          font-size: 20px !important;
        }

        .register-main {
          padding: 65px 18px 40px !important;
        }

        .register-card {
          max-width: 650px !important;
          padding: 48px 30px 25px !important;
          border-radius: 25px !important;
          border-width: 3px !important;
        }

        .register-card-icon {
          width: 80px !important;
          height: 80px !important;
          top: -45px !important;
        }

        .register-card-icon svg {
          width: 32px !important;
          height: 32px !important;
        }

        .register-heading {
          font-size: 35px !important;
        }

        .register-subtitle {
          font-size: 15px !important;
          margin-bottom: 20px !important;
        }

        .register-field {
          min-height: 54px !important;
          padding: 0 14px !important;
          gap: 12px !important;
          margin-bottom: 12px !important;
        }

        .register-field input,
        .register-field select {
          font-size: 15px !important;
        }

        .register-field svg {
          width: 21px !important;
          height: 21px !important;
        }

        .register-button {
          min-height: 58px !important;
          font-size: 20px !important;
        }

        .register-login-text {
          font-size: 14px !important;
          margin-top: 20px !important;
        }

        .register-footer {
          padding: 20px 15px !important;
          border-top-width: 6px !important;
        }

        .register-footer-heading {
          font-size: 23px !important;
        }

        .register-footer p {
          font-size: 14px !important;
        }

        .register-social-button {
          padding: 9px 18px !important;
          font-size: 14px !important;
        }

        .register-copyright {
          font-size: 13px !important;
        }
      }

      /* MOBILE VIEW */
      @media screen and (max-width: 600px) {

        .register-hero {
          padding: 25px 15px 35px !important;
          clip-path: none !important;
        }

        .register-hero-content {
          flex-direction: column !important;
          justify-content: center !important;
          text-align: center !important;
          gap: 12px !important;
        }

        .register-logo {
          width: 105px !important;
          height: 105px !important;
        }

        .register-divider {
          display: none !important;
        }

        .register-hero-text {
          width: 100% !important;
          min-width: 0 !important;
          flex: none !important;
        }

        .register-hero-text h1 {
          font-size: 37px !important;
        }

        .register-hero-text h2 {
          font-size: 23px !important;
        }

        .register-hero-text p {
          font-size: 18px !important;
        }

        .register-main {
          padding: 65px 12px 35px !important;
        }

        .register-card {
          width: 100% !important;
          max-width: 100% !important;
          padding: 55px 16px 25px !important;
          border-radius: 23px !important;
          border-width: 2px !important;
        }

        .register-card-icon {
          width: 85px !important;
          height: 85px !important;
          top: -48px !important;
        }

        .register-heading {
          font-size: 30px !important;
        }

        .register-subtitle {
          font-size: 14px !important;
          line-height: 1.5 !important;
          margin-bottom: 22px !important;
        }

        .register-two-columns {
          grid-template-columns: minmax(0, 1fr) !important;
          gap: 0 !important;
        }

        .register-field {
          width: 100% !important;
          min-width: 0 !important;
          min-height: 56px !important;
          padding: 0 12px !important;
          gap: 10px !important;
          margin-bottom: 13px !important;
        }

        .register-field input,
        .register-field select {
          width: 100% !important;
          min-width: 0 !important;
          font-size: 14px !important;
        }

        .register-field svg {
          width: 20px !important;
          height: 20px !important;
        }

        .register-button {
          min-height: 58px !important;
          font-size: 17px !important;
          gap: 9px !important;
        }

        .register-login-text {
          font-size: 14px !important;
          line-height: 1.6 !important;
        }

        .register-footer {
          padding: 25px 12px 18px !important;
          border-top-width: 5px !important;
        }

        .register-footer-heading {
          font-size: 25px !important;
        }

        .register-social-links {
          gap: 10px !important;
        }

        .register-social-button {
          padding: 11px 16px !important;
          font-size: 13px !important;
        }

        .register-copyright {
          font-size: 13px !important;
        }
      }

      /* SMALL MOBILE VIEW */
      @media screen and (max-width: 360px) {

        .register-card {
          padding-left: 11px !important;
          padding-right: 11px !important;
        }

        .register-heading {
          font-size: 26px !important;
        }

        .register-field {
          gap: 7px !important;
        }

        .register-social-button {
          padding: 9px 12px !important;
        }
      }
    `;

    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  // REGISTER FUNCTION
  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage("");
    setSuccess(false);

    if (
      !name.trim() ||
      !rollNo.trim() ||
      !department ||
      !email.trim() ||
      !password ||
      !confirmPassword
    ) {
      setMessage("Please fill in all required fields.");
      return;
    }

    if (password.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "https://event-feedback-backend-qflz.onrender.com/api/students/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name: name.trim(),
            rollNo: rollNo.trim(),
            department,
            email: email.trim(),
            password
          })
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        const errorMessage =
          data.message ||
          data.detail ||
          data.error ||
          "Registration failed.";

        if (response.status === 409) {
          throw new Error(
            "Email or Roll Number already exists. Please use different details."
          );
        }

        if (
          errorMessage.toLowerCase().includes("duplicate") ||
          errorMessage.toLowerCase().includes("email already")
        ) {
          throw new Error(
            "This email or roll number is already registered."
          );
        }

        throw new Error(errorMessage);
      }

      setSuccess(true);
      setMessage("Registration successful! Redirecting to login...");

      setName("");
      setRollNo("");
      setDepartment("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");

      setTimeout(() => {
        navigate("/customer-login");
      }, 1800);

    } catch (error) {
      setMessage(error.message || "Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  const departments = [
    "ECE", "EEE", "MDE", "BME", "AIML",
    "AIDS", "CSE", "CIVIL", "MECH"
  ];

  return (
    <div style={styles.page}>

      {/* TOP BANNER */}
      <header className="register-hero" style={styles.hero}>
        <div className="register-hero-content" style={styles.heroContent}>

          <img
            className="register-logo"
            src="/pesu-da-logo.webp"
            alt="PESU DA Logo"
            style={styles.logo}
          />

          <div
            className="register-divider"
            style={styles.heroDivider}
          />

          <div className="register-hero-text" style={styles.heroText}>
            <h1 style={styles.heroTitle}>PESU DA</h1>

            <h2 style={styles.heroSubtitle}>
              Event Feedback System
            </h2>

            <p style={styles.heroTagline}>
              — Your Voice Matters —
            </p>
          </div>
        </div>
      </header>

      {/* REGISTRATION AREA */}
      <main className="register-main" style={styles.main}>

        <form
          className="register-card"
          onSubmit={handleRegister}
          style={styles.card}
        >

          <div className="register-card-icon" style={styles.cardIcon}>
            <UserPlus size={42} color="white" />
          </div>

          <div style={styles.goldDecoration} />

          <h2 className="register-heading" style={styles.heading}>
            Create Account
          </h2>

          <p className="register-subtitle" style={styles.subtitle}>
            Register as a new student to give your feedback
          </p>

          {/* FULL NAME */}
          <div className="register-field" style={styles.field}>
            <UserRound size={24} style={styles.fieldIcon} />

            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={100}
              required
              style={styles.fieldInput}
            />
          </div>

          {/* ROLL NUMBER AND DEPARTMENT */}
          <div className="register-two-columns" style={styles.twoColumns}>

            <div className="register-field" style={styles.field}>
              <Hash size={25} style={styles.fieldIcon} />

              <input
                type="text"
                placeholder="Roll Number"
                value={rollNo}
                onChange={(e) => setRollNo(e.target.value)}
                maxLength={30}
                required
                style={styles.fieldInput}
              />
            </div>

            <div className="register-field" style={styles.field}>
              <GraduationCap size={25} style={styles.fieldIcon} />

              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                required
                style={styles.selectInput}
              >
                <option value="">Department</option>

                {departments.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

          </div>

          {/* EMAIL */}
          <div className="register-field" style={styles.field}>
            <Mail size={24} style={styles.fieldIcon} />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              maxLength={150}
              required
              style={styles.fieldInput}
            />
          </div>

          {/* PASSWORD */}
          <div className="register-field" style={styles.field}>
            <LockKeyhole size={24} style={styles.fieldIcon} />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={8}
              required
              style={styles.fieldInput}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={styles.eyeButton}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
            </button>
          </div>

          {/* CONFIRM PASSWORD */}
          <div className="register-field" style={styles.field}>
            <LockKeyhole size={24} style={styles.fieldIcon} />

            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              style={styles.fieldInput}
            />

            <button
              type="button"
              onClick={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
              style={styles.eyeButton}
              aria-label={
                showConfirmPassword ? "Hide password" : "Show password"
              }
            >
              {showConfirmPassword ? (
                <EyeOff size={22} />
              ) : (
                <Eye size={22} />
              )}
            </button>
          </div>

          {/* MESSAGE */}
          {message && (
            <p
              style={{
                ...styles.message,
                color: success ? "#15803d" : "#dc2626"
              }}
              role="alert"
            >
              {message}
            </p>
          )}

          {/* REGISTER BUTTON */}
          <button
            className="register-button"
            type="submit"
            disabled={loading}
            style={{
              ...styles.registerButton,
              opacity: loading ? 0.7 : 1
            }}
          >
            <UserPlus size={25} />

            {loading ? "Registering..." : "Register Now"}

            <ArrowRight size={23} />
          </button>

          {/* LOGIN LINK */}
          <p className="register-login-text" style={styles.loginText}>
            Already have an account?{" "}

            <span
              onClick={() => navigate("/customer-login")}
              style={styles.loginLink}
            >
              Login Here
            </span>
          </p>

        </form>
      </main>

      {/* FOOTER */}
      <footer className="register-footer" style={styles.footer}>

        <h2
          className="register-footer-heading"
          style={styles.footerHeading}
        >
          Connect With Us
        </h2>

        <p style={styles.footerSubtitle}>
          Follow us on social media
        </p>

        <div className="register-social-links" style={styles.socialLinks}>

          <a
            className="register-social-button"
            href="https://www.instagram.com/pesuda.in/"
            target="_blank"
            rel="noopener noreferrer"
            style={styles.socialButton}
          >
            Instagram
          </a>

          <a
            className="register-social-button"
            href="https://youtube.com/@pesuda.stagetn"
            target="_blank"
            rel="noopener noreferrer"
            style={styles.socialButton}
          >
            YouTube Channel
          </a>

        </div>

        <div style={styles.footerLine} />

        <p className="register-copyright" style={styles.copyright}>
          © 2026 Event Feedback System | PESU DA
        </p>

      </footer>

    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    width: "100%",
    background: "#fbf7ff",
    fontFamily: "Arial, sans-serif",
    overflowX: "hidden"
  },

  hero: {
    background:
      "radial-gradient(ellipse at 80% 20%, #8122c7 0%, transparent 38%), linear-gradient(115deg, #350064, #5700a0, #26004f)",
    padding: "35px 6% 65px",
    borderBottom: "9px solid #f4cf16",
    clipPath: "polygon(0 0, 100% 0, 100% 88%, 75% 100%, 35% 100%, 0 88%)"
  },

  heroContent: {
    maxWidth: "1150px",
    margin: "auto",
    display: "flex",
    alignItems: "center",
    gap: "30px",
    flexWrap: "wrap"
  },

  logo: {
    width: "190px",
    height: "190px",
    borderRadius: "50%",
    border: "5px solid #f4cf16",
    objectFit: "cover",
    background: "#26004f"
  },

  heroDivider: {
    width: "5px",
    height: "165px",
    background: "#ffffff"
  },

  heroText: {
    flex: 1,
    minWidth: "230px"
  },

  heroTitle: {
    color: "white",
    fontSize: "clamp(38px, 7vw, 76px)",
    margin: "0 0 5px",
    fontWeight: "900"
  },

  heroSubtitle: {
    color: "#ffdf19",
    fontSize: "clamp(23px, 4vw, 42px)",
    margin: "0 0 12px",
    fontWeight: "bold"
  },

  heroTagline: {
    color: "white",
    fontSize: "clamp(19px, 3vw, 30px)",
    fontStyle: "italic",
    margin: 0
  },

  main: {
    display: "flex",
    justifyContent: "center",
    padding: "85px 18px 65px",
    width: "100%"
  },

  card: {
    width: "100%",
    maxWidth: "890px",
    background: "white",
    border: "4px solid #7200bd",
    borderRadius: "38px",
    padding: "65px 42px 35px",
    boxSizing: "border-box",
    position: "relative",
    boxShadow: "0 12px 35px rgba(83, 0, 130, 0.16)"
  },

  cardIcon: {
    position: "absolute",
    top: "-62px",
    left: "50%",
    transform: "translateX(-50%)",
    width: "115px",
    height: "115px",
    borderRadius: "50%",
    background: "linear-gradient(140deg, #9b00e8, #35006e)",
    border: "7px solid #fbf7ff",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },

  goldDecoration: {
    width: "180px",
    maxWidth: "70%",
    height: "5px",
    background: "#f4cf16",
    margin: "0 auto 15px"
  },

  heading: {
    color: "#3c006d",
    textAlign: "center",
    fontSize: "clamp(32px, 5vw, 52px)",
    margin: "5px 0 8px",
    fontWeight: "900"
  },

  subtitle: {
    color: "#4c286a",
    textAlign: "center",
    fontSize: "clamp(14px, 2vw, 22px)",
    margin: "0 0 30px"
  },

  field: {
    width: "100%",
    minHeight: "68px",
    border: "1.5px solid #b8a7c7",
    borderRadius: "14px",
    display: "flex",
    alignItems: "center",
    gap: "18px",
    padding: "0 20px",
    boxSizing: "border-box",
    marginBottom: "17px",
    background: "#fff"
  },

  fieldIcon: {
    color: "#52008c",
    flexShrink: 0
  },

  fieldInput: {
    width: "100%",
    minWidth: 0,
    border: "none",
    outline: "none",
    background: "transparent",
    fontSize: "18px",
    color: "#302044"
  },

  twoColumns: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "17px"
  },

  selectInput: {
    width: "100%",
    minWidth: 0,
    border: "none",
    outline: "none",
    background: "transparent",
    fontSize: "17px",
    color: "#65566f",
    cursor: "pointer"
  },

  eyeButton: {
    border: "none",
    background: "transparent",
    color: "#52008c",
    cursor: "pointer",
    padding: "5px",
    display: "flex",
    alignItems: "center",
    flexShrink: 0
  },

  message: {
    textAlign: "center",
    fontSize: "14px",
    lineHeight: 1.5
  },

  registerButton: {
    width: "100%",
    minHeight: "76px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "18px",
    border: "none",
    borderBottom: "6px solid #f4cf16",
    borderRadius: "15px",
    background: "linear-gradient(100deg, #8b00df, #430080)",
    color: "white",
    fontSize: "clamp(19px, 3vw, 27px)",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "10px"
  },

  loginText: {
    textAlign: "center",
    color: "#32104d",
    fontSize: "17px",
    margin: "28px 0 0"
  },

  loginLink: {
    color: "#6900a8",
    fontWeight: "bold",
    cursor: "pointer"
  },

  footer: {
    textAlign: "center",
    background: "linear-gradient(110deg, #26004f, #50008b, #26004f)",
    borderTop: "9px solid #f4cf16",
    padding: "30px 15px 22px",
    color: "white"
  },

  footerHeading: {
    fontSize: "32px",
    margin: "0 0 5px"
  },

  footerSubtitle: {
    margin: "0 0 20px",
    fontSize: "17px"
  },

  socialLinks: {
    display: "flex",
    justifyContent: "center",
    gap: "18px",
    flexWrap: "wrap"
  },

  socialButton: {
    color: "white",
    textDecoration: "none",
    border: "2px solid white",
    borderRadius: "35px",
    padding: "13px 28px",
    fontWeight: "bold",
    fontSize: "16px"
  },

  footerLine: {
    maxWidth: "900px",
    height: "1px",
    background: "#c5a9d8",
    margin: "25px auto 18px"
  },

  copyright: {
    margin: 0,
    fontSize: "16px"
  }
};

export default CustomerRegister;
