
import React, { useState } from "react";
import {
  useLocation,
  Navigate,
  useNavigate
} from "react-router-dom";

import {
  Star,
  Send,
  User,
  GraduationCap,
  Mail,
  LogOut,
  Hash,
  Building2,
  MessageCircle,
  Heart,
  Lightbulb,
  TrendingUp
} from "lucide-react";

export default function Feedback() {
  const location = useLocation();
  const navigate = useNavigate();

  const student = location.state;

  const MIN_RATING = 3;
  const MAX_RATING = 5;

  const [rating, setRating] = useState(0);
  const [experience, setExperience] = useState("");
  const [liked, setLiked] = useState("");
  const [improve, setImprove] = useState("");
  const [suggestions, setSuggestions] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!student?.studentId) {
    return <Navigate to="/login" replace />;
  }

  function handleLogout() {
    navigate("/login", { replace: true });
  }

  function handleRating(star) {
    if (star < MIN_RATING) {
      setRating(MIN_RATING);
    } else {
      setRating(Math.min(star, MAX_RATING));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (rating < MIN_RATING || rating > MAX_RATING) {
      alert("Please select a minimum of 3 stars before submitting.");
      return;
    }

    if (!experience.trim()) {
      alert("Please enter your event experience.");
      return;
    }

    if (!student.studentEmail) {
      alert("Student email is missing. Please login again.");
      return;
    }

    const feedbackData = {
      name: student.studentName || "",
      studentEmail: student.studentEmail.trim().toLowerCase(),
      rating,
      experience: experience.trim(),
      liked: liked.trim(),
      improve: improve.trim(),
      suggestions: suggestions.trim()
    };

    try {
      setLoading(true);

      const response = await fetch(
        "https://event-feedback-backend-qflz.onrender.com/api/feedback",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(feedbackData)
        }
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));

        if (response.status === 409) {
          alert(
            errorData.detail ||
            "You have already submitted your feedback."
          );
          return;
        }

        throw new Error(
          errorData.detail ||
          errorData.message ||
          "Feedback submission failed"
        );
      }

      setSubmitted(true);

    } catch (error) {
      console.error("Feedback error:", error);
      alert(error.message || "Unable to submit feedback. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="efs-page">

      <style>{`

        * {
          box-sizing: border-box;
        }

        .efs-page {
          min-height: 100vh;
          padding: 30px 16px;
          background: #f5f1ff;
          font-family: Arial, Helvetica, sans-serif;
          color: #211052;
        }

        .efs-card {
          width: 100%;
          max-width: 1050px;
          margin: auto;
          background: #ffffff;
          border-radius: 22px;
          overflow: hidden;
          box-shadow: 0 12px 40px rgba(59, 20, 130, 0.13);
        }

        .efs-header {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 28px;
          padding: 45px 35px;
          min-height: 260px;
          color: white;
          text-align: center;
          background:
            radial-gradient(circle at 10% 15%, rgba(164, 85, 255, 0.35), transparent 30%),
            linear-gradient(125deg, #210052, #4b0b9f, #22004e);
          border-bottom: 7px solid #f4bd29;
        }

        .efs-header::before {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          background:
            radial-gradient(circle at 85% 20%, rgba(255,255,255,0.09), transparent 25%),
            radial-gradient(circle at 15% 90%, rgba(255,255,255,0.07), transparent 30%);
        }

        .efs-logo {
          position: relative;
          width: 150px;
          height: 150px;
          object-fit: contain;
          border: 4px solid #f4bd29;
          border-radius: 50%;
          background: #19003d;
          flex-shrink: 0;
        }

        .efs-header-divider {
          position: relative;
          height: 145px;
          width: 3px;
          background: #ffffff;
          opacity: 0.8;
        }

        .efs-header-content {
          position: relative;
          min-width: 0;
        }

        .efs-tagline {
          color: #ffd52f;
          font-size: 19px;
          font-weight: 800;
          letter-spacing: 3px;
          margin: 0 0 12px;
        }

        .efs-header h1 {
          font-size: clamp(27px, 4vw, 46px);
          line-height: 1.15;
          margin: 0;
          font-weight: 900;
          color: #ffffff;
        }

        .efs-header h1 span {
          color: #ffcf28;
        }

        .efs-thankyou {
          font-size: 17px;
          font-weight: 600;
          font-style: italic;
          margin: 15px 0 0;
          color: #f3eaff;
        }

        .efs-logout-area {
          display: flex;
          justify-content: flex-end;
          padding: 14px 20px;
          background: #ffffff;
        }

        .efs-logout {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 11px 19px;
          border: none;
          border-radius: 10px;
          background: #e31837;
          color: white;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition: 0.2s;
        }

        .efs-logout:hover {
          background: #b90e2a;
          transform: translateY(-2px);
        }

        .efs-content {
          padding: 30px;
          background: linear-gradient(180deg, #ffffff, #faf8ff);
        }

        .efs-student-card {
          display: flex;
          align-items: center;
          gap: 25px;
          padding: 24px;
          margin-bottom: 25px;
          border: 1px solid #d8c8ff;
          border-radius: 18px;
          background: linear-gradient(110deg, #f4efff, #ffffff);
          box-shadow: 0 5px 16px rgba(76, 29, 149, 0.07);
        }

        .efs-student-icon {
          width: 115px;
          height: 115px;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          flex-shrink: 0;
          background: #e4d6ff;
          color: #5215b4;
        }

        .efs-student-info {
          flex: 1;
          min-width: 0;
        }

        .efs-student-info h2 {
          display: flex;
          align-items: center;
          gap: 10px;
          margin: 0 0 16px;
          color: #25105e;
          font-size: 23px;
        }

        .efs-student-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px;
        }

        .efs-student-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          color: #35117e;
          min-width: 0;
          overflow-wrap: anywhere;
        }

        .efs-student-item svg {
          flex-shrink: 0;
          margin-top: 2px;
          color: #5818bd;
        }

        .efs-student-item strong {
          display: block;
          font-size: 13px;
          color: #65548c;
          margin-bottom: 3px;
        }

        .efs-student-item span {
          font-size: 15px;
          font-weight: 700;
          color: #25105e;
        }

        .efs-form-card {
          padding: 28px;
          border: 1px solid #e2d5ff;
          border-radius: 20px;
          background: #ffffff;
          box-shadow: 0 6px 20px rgba(69, 25, 130, 0.08);
        }

        .efs-form-heading {
          display: inline-flex;
          align-items: center;
          gap: 13px;
          padding: 12px 24px;
          border-radius: 40px;
          color: white;
          background: linear-gradient(100deg, #4b0c9e, #7900d9);
          font-size: 25px;
          font-weight: 800;
          margin-bottom: 10px;
        }

        .efs-form-heading svg {
          color: #ffcf28;
        }

        .efs-subtitle {
          color: #77708c;
          font-size: 16px;
          margin: 0 0 20px;
        }

        .efs-rating-area {
          text-align: center;
          padding: 8px 0 25px;
        }

        .efs-stars {
          display: flex;
          justify-content: center;
          gap: 12px;
        }

        .efs-star-button {
          width: 54px;
          height: 54px;
          padding: 5px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          background: transparent;
          cursor: pointer;
          touch-action: manipulation;
          transition: transform 0.2s;
        }

        .efs-star-button:hover {
          transform: scale(1.18);
        }

        .efs-rating-help {
          margin: 10px 0 0;
          color: #5413a6;
          font-size: 14px;
          font-weight: 600;
        }

        .efs-rating-selected {
          color: #4b159b;
          font-weight: 700;
          margin: 8px 0 0;
        }

        .efs-fields {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 23px 25px;
        }

        .efs-field {
          display: flex;
          flex-direction: column;
          min-width: 0;
        }

        .efs-field label {
          display: flex;
          align-items: center;
          gap: 9px;
          margin-bottom: 10px;
          color: #27105f;
          font-size: 15px;
          font-weight: 700;
        }

        .efs-field label svg {
          color: #5916b5;
          flex-shrink: 0;
        }

        .efs-field textarea {
          width: 100%;
          min-height: 105px;
          padding: 15px;
          resize: vertical;
          border: 1.5px solid #c8bce0;
          border-radius: 12px;
          background: #ffffff;
          color: #211052;
          font-family: inherit;
          font-size: 15px;
          outline: none;
          transition: 0.2s;
        }

        .efs-field textarea:focus {
          border-color: #7214c7;
          box-shadow: 0 0 0 3px rgba(114, 20, 199, 0.12);
        }

        .efs-field textarea::placeholder {
          color: #8b849c;
        }

        .efs-submit-area {
          display: flex;
          justify-content: center;
          margin-top: 25px;
        }

        .efs-submit {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          min-width: 290px;
          padding: 16px 30px;
          border: none;
          border-radius: 40px;
          color: #ffffff;
          background: linear-gradient(100deg, #5b0ab6, #8700df);
          box-shadow: 0 7px 20px rgba(96, 15, 180, 0.27);
          font-size: 17px;
          font-weight: 800;
          cursor: pointer;
          transition: 0.2s;
        }

        .efs-submit:hover:not(:disabled) {
          transform: translateY(-3px);
          box-shadow: 0 10px 25px rgba(96, 15, 180, 0.35);
        }

        .efs-submit:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .efs-success {
          padding: 55px 20px;
          text-align: center;
          color: #321078;
        }

        .efs-success-icon {
          width: 75px;
          height: 75px;
          display: flex;
          justify-content: center;
          align-items: center;
          margin: auto auto 18px;
          border-radius: 50%;
          background: #e5f9ec;
          color: #169447;
          font-size: 45px;
          font-weight: 800;
        }

        .efs-success h2 {
          font-size: 29px;
          margin: 0 0 12px;
        }

        .efs-success p {
          color: #716487;
          line-height: 1.6;
        }

        .efs-footer {
          padding: 27px 20px;
          color: white;
          text-align: center;
          background: linear-gradient(110deg, #210052, #4c0b99, #210052);
        }

        .efs-footer h3 {
          margin: 0 0 8px;
          font-size: 22px;
        }

        .efs-footer p {
          color: #ddd0f5;
          font-size: 14px;
        }

        .efs-social-links {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 12px;
          margin: 18px 0;
        }

        .efs-social-link {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          padding: 11px 18px;
          border: 1px solid #b88aff;
          border-radius: 30px;
          color: #ffffff;
          text-decoration: none;
          font-size: 14px;
          font-weight: 700;
          transition: 0.2s;
        }

        .efs-social-link:hover {
          background: rgba(255,255,255,0.14);
          transform: translateY(-2px);
        }

        .efs-copyright {
          margin: 15px 0 0;
          font-size: 12px !important;
        }

        @media (max-width: 768px) {
          .efs-page {
            padding: 12px;
          }

          .efs-header {
            gap: 16px;
            padding: 35px 18px;
            min-height: 220px;
          }

          .efs-logo {
            width: 105px;
            height: 105px;
          }

          .efs-header-divider {
            height: 110px;
          }

          .efs-tagline {
            font-size: 14px;
            letter-spacing: 2px;
          }

          .efs-thankyou {
            font-size: 14px;
          }

          .efs-content {
            padding: 18px;
          }

          .efs-student-card {
            padding: 18px;
          }

          .efs-student-icon {
            width: 85px;
            height: 85px;
          }

          .efs-form-card {
            padding: 22px;
          }
        }

        @media (max-width: 520px) {
          .efs-page {
            padding: 0;
            background: #f5f1ff;
          }

          .efs-card {
            border-radius: 0;
          }

          .efs-logout-area {
            padding: 10px 14px;
          }

          .efs-logout {
            padding: 9px 14px;
            font-size: 13px;
          }

          .efs-header {
            flex-direction: column;
            gap: 12px;
            padding: 28px 15px 32px;
            min-height: auto;
            border-bottom-width: 5px;
          }

          .efs-logo {
            width: 115px;
            height: 115px;
          }

          .efs-header-divider {
            display: none;
          }

          .efs-header-content {
            width: 100%;
          }

          .efs-tagline {
            font-size: 13px;
            letter-spacing: 2px;
            margin-bottom: 9px;
          }

          .efs-header h1 {
            font-size: 29px;
          }

          .efs-thankyou {
            font-size: 13px;
            line-height: 1.5;
            margin-top: 10px;
          }

          .efs-content {
            padding: 15px 12px;
          }

          .efs-student-card {
            flex-direction: column;
            align-items: stretch;
            gap: 12px;
            padding: 17px;
            margin-bottom: 16px;
            border-radius: 15px;
          }

          .efs-student-icon {
            display: none;
          }

          .efs-student-info h2 {
            font-size: 20px;
            margin-bottom: 14px;
          }

          .efs-student-grid {
            grid-template-columns: 1fr;
            gap: 12px;
          }

          .efs-student-item {
            gap: 10px;
          }

          .efs-student-item span {
            font-size: 14px;
          }

          .efs-form-card {
            padding: 17px 13px;
            border-radius: 16px;
          }

          .efs-form-heading {
            display: flex;
            width: 100%;
            justify-content: center;
            padding: 12px 10px;
            font-size: 20px;
          }

          .efs-subtitle {
            font-size: 13px;
            line-height: 1.5;
          }

          .efs-rating-area {
            padding: 8px 0 22px;
          }

          .efs-stars {
            gap: 3px;
          }

          .efs-star-button {
            width: 48px;
            height: 48px;
          }

          .efs-star-button svg {
            width: 35px;
            height: 35px;
          }

          .efs-rating-help {
            font-size: 12px;
            line-height: 1.5;
          }

          .efs-fields {
            grid-template-columns: 1fr;
            gap: 19px;
          }

          .efs-field label {
            font-size: 14px;
          }

          .efs-field textarea {
            min-height: 85px;
            padding: 13px;
            font-size: 14px;
            border-radius: 11px;
          }

          .efs-submit-area {
            margin-top: 23px;
          }

          .efs-submit {
            width: 100%;
            min-width: 0;
            padding: 15px 18px;
            font-size: 16px;
          }

          .efs-footer {
            padding: 23px 13px;
          }

          .efs-footer h3 {
            font-size: 20px;
          }

          .efs-social-links {
            gap: 9px;
          }

          .efs-social-link {
            padding: 10px 13px;
            font-size: 13px;
          }

          .efs-copyright {
            line-height: 1.6;
          }
        }

      `}</style>

      <section className="efs-card">

        <div className="efs-logout-area">
          <button
            type="button"
            onClick={handleLogout}
            className="efs-logout"
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>

        <header className="efs-header">
          <img
            src="/pesu-da-logo.webp"
            alt="PESU DA Logo"
            className="efs-logo"
          />

          <div className="efs-header-divider"></div>

          <div className="efs-header-content">
            <p className="efs-tagline">
              YOUR VOICE MATTERS
            </p>

            <h1>
              Event <span>Feedback</span> System
            </h1>

            <p className="efs-thankyou">
              Thank you for being part of our event!
            </p>
          </div>
        </header>

        <div className="efs-content">

          <section className="efs-student-card">
            <div className="efs-student-icon">
              <GraduationCap size={65} />
            </div>

            <div className="efs-student-info">
              <h2>
                <GraduationCap size={24} />
                Student Details
              </h2>

              <div className="efs-student-grid">

                <div className="efs-student-item">
                  <User size={20} />
                  <div>
                    <strong>Name</strong>
                    <span>{student.studentName}</span>
                  </div>
                </div>

                <div className="efs-student-item">
                  <Hash size={20} />
                  <div>
                    <strong>Roll Number</strong>
                    <span>{student.studentRollNo || "Not available"}</span>
                  </div>
                </div>

                <div className="efs-student-item">
                  <Building2 size={20} />
                  <div>
                    <strong>Department</strong>
                    <span>{student.studentDepartment || "Not available"}</span>
                  </div>
                </div>

                <div className="efs-student-item">
                  <Mail size={20} />
                  <div>
                    <strong>Email</strong>
                    <span>{student.studentEmail}</span>
                  </div>
                </div>

              </div>
            </div>
          </section>

          {submitted ? (

            <section className="efs-form-card efs-success">
              <div className="efs-success-icon">✓</div>
              <h2>Thank You!</h2>
              <p>Your feedback has been submitted successfully.</p>
              <p>You can submit only one review using this email ID.</p>
            </section>

          ) : (

            <form onSubmit={handleSubmit} className="efs-form-card">

              <h2 className="efs-form-heading">
                <Star size={29} fill="#ffcf28" />
                Share Your Experience
              </h2>

              <p className="efs-subtitle">
                Help us make our future events even better.
              </p>

              <div className="efs-rating-area">
                <div className="efs-stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => handleRating(star)}
                      aria-label={`Select ${star} stars`}
                      aria-pressed={star <= rating}
                      className="efs-star-button"
                    >
                      <Star
                        size={43}
                        strokeWidth={2.3}
                        fill={star <= rating ? "#ffbd00" : "none"}
                        color="#f5a000"
                      />
                    </button>
                  ))}
                </div>

                {rating > 0 && (
                  <p className="efs-rating-selected">
                    Selected Rating: {rating} / 5 Stars
                  </p>
                )}

                <p className="efs-rating-help">
                  Select a star to rate your experience.
                  Minimum 3 stars required.
                </p>
              </div>

              <div className="efs-fields">

                <div className="efs-field">
                  <label>
                    <MessageCircle size={19} />
                    How was your event experience? *
                  </label>
                  <textarea
                    placeholder="Tell us about your experience..."
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    required
                  />
                </div>

                {/* <div className="efs-field">
                  <label>
                    <Heart size={19} />
                    What did you like about the event?
                  </label>
                  <textarea
                    placeholder="What was your favourite part?"
                    value={liked}
                    onChange={(e) => setLiked(e.target.value)}
                  />
                </div> */}

                <div className="efs-field">
                  <label>
                    <TrendingUp size={19} />
                    What could we improve?
                  </label>
                  <textarea
                    placeholder="Tell us where we can improve..."
                    value={improve}
                    onChange={(e) => setImprove(e.target.value)}
                  />
                </div>

                <div className="efs-field">
                  <label>
                    <Lightbulb size={19} />
                    Additional Suggestions
                  </label>
                  <textarea
                    placeholder="Any other suggestions?"
                    value={suggestions}
                    onChange={(e) => setSuggestions(e.target.value)}
                  />
                </div>

              </div>

              <div className="efs-submit-area">
                <button
                  className="efs-submit"
                  type="submit"
                  disabled={loading}
                >
                  <Send size={21} />
                  {loading ? "Submitting..." : "Submit Feedback"}
                </button>
              </div>

            </form>

          )}

        </div>

        <footer className="efs-footer">
          <h3>Connect With Us</h3>
          <p>Follow us on social media</p>

          <div className="efs-social-links">

            <a
              href="https://www.instagram.com/pesuda.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="efs-social-link"
            >
              <span aria-hidden="true">📷</span>
              Instagram
            </a>

            <a
              href="https://youtube.com/@pesuda.stagetn"
              target="_blank"
              rel="noopener noreferrer"
              className="efs-social-link"
            >
              <span aria-hidden="true">▶</span>
              YouTube Channel
            </a>

          </div>

          <p className="efs-copyright">
            © 2026 Event Feedback System
          </p>
        </footer>

      </section>

    </main>
  );
}
