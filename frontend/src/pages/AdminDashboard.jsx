
import React, { useEffect, useMemo, useState } from "react";
import {
  LayoutDashboard,
  MessageSquare,
  Star,
  Search,
  RefreshCw,
  LogOut,
  Users,
  CalendarDays,
  ChevronRight,
  Menu,
  X
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const API_URL =
  "https://event-feedback-backend-qflz.onrender.com/api/feedback";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const [reviews, setReviews] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const style = document.createElement("style");

    style.innerHTML = `
      * { box-sizing: border-box; }

      body {
        margin: 0;
        font-family: Arial, sans-serif;
        background: #fbf7ff;
      }

      .dashboard-page {
        min-height: 100vh;
        background: #fbf7ff;
        color: #32105c;
      }

      .dashboard-banner {
        min-height: 175px;
        padding: 18px 30px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 20px;
        color: white;
        background:
          radial-gradient(ellipse at 75% 15%, rgba(190,90,255,.55), transparent 35%),
          linear-gradient(110deg, #27004f, #58008b 55%, #260047);
        border-bottom: 8px solid #f7c928;
        position: relative;
        overflow: hidden;
      }

      .dashboard-banner::after {
        content: "";
        position: absolute;
        right: 8%;
        bottom: 0;
        width: 45%;
        height: 85%;
        opacity: .13;
        background: repeating-linear-gradient(
          90deg,
          transparent 0 15px,
          white 16px 19px,
          transparent 20px 30px
        );
        clip-path: polygon(
          0 100%, 5% 45%, 10% 100%, 16% 30%,
          22% 100%, 28% 50%, 34% 100%, 40% 20%,
          46% 100%, 52% 40%, 58% 100%, 64% 25%,
          70% 100%, 76% 45%, 82% 100%, 88% 30%, 94% 100%
        );
      }

      .banner-brand {
        display: flex;
        align-items: center;
        gap: 24px;
        position: relative;
        z-index: 1;
      }

      .banner-logo {
        width: 125px;
        height: 125px;
        border: 4px solid #f7d22d;
        border-radius: 50%;
        background: white;
        object-fit: contain;
        padding: 5px;
      }

      .banner-divider {
        width: 4px;
        height: 125px;
        background: #f7d22d;
      }

      .banner-title {
        margin: 0;
        font-size: clamp(30px, 4vw, 55px);
        font-weight: 800;
        letter-spacing: 2px;
      }

      .banner-subtitle {
        margin: 2px 0;
        color: #ffd52d;
        font-size: clamp(20px, 2.5vw, 34px);
        font-weight: 700;
      }

      .banner-tagline {
        margin: 8px 0 0;
        font-size: 19px;
        font-style: italic;
        color: white;
      }

      .banner-logout {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        gap: 9px;
        padding: 13px 22px;
        border: 2px solid #d9a7ff;
        border-radius: 13px;
        background: rgba(50,0,85,.5);
        color: white;
        font-size: 15px;
        font-weight: 700;
        cursor: pointer;
      }

      .banner-logout:hover {
        background: #7600a8;
      }

      .dashboard-body {
        display: flex;
        min-height: 650px;
      }

      .dashboard-sidebar {
        width: 235px;
        flex-shrink: 0;
        padding: 22px 14px;
        background: linear-gradient(180deg, #390066, #27004c);
        color: white;
        display: flex;
        flex-direction: column;
      }

      .sidebar-item {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        padding: 15px;
        margin-bottom: 12px;
        border: 0;
        border-radius: 10px;
        background: transparent;
        color: white;
        text-align: left;
        font-size: 15px;
        font-weight: 600;
        cursor: pointer;
      }

      .sidebar-item.active {
        background: #ffd32b;
        color: #390066;
      }

      .sidebar-message {
        margin-top: auto;
        padding: 18px 9px;
        line-height: 1.6;
        color: #f5eaff;
      }

      .sidebar-message strong {
        color: #ffdc36;
        font-size: 18px;
      }

      .dashboard-content {
        flex: 1;
        min-width: 0;
        padding: 26px;
      }

      .content-heading {
        margin-bottom: 18px;
      }

      .content-heading h1 {
        margin: 0;
        color: #390066;
        font-size: 30px;
      }

      .content-heading p {
        margin: 6px 0 0;
        color: #514365;
      }

      .stats-grid {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 16px;
        margin-bottom: 24px;
      }

      .stat-card {
        display: flex;
        align-items: center;
        gap: 13px;
        min-width: 0;
        padding: 18px;
        border: 1px solid #e8d5f5;
        border-left: 5px solid #6200a0;
        border-radius: 13px;
        background: linear-gradient(120deg, #f0dcff, #fffaff);
        box-shadow: 0 3px 10px rgba(62,0,100,.07);
      }

      .stat-card.gold {
        background: linear-gradient(120deg, #fff2c7, #fffaf0);
        border-color: #f5dfaa;
        border-left-color: #e9a900;
      }

      .stat-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 54px;
        height: 54px;
        flex-shrink: 0;
        border-radius: 50%;
        background: #59008c;
        color: white;
      }

      .stat-card.gold .stat-icon {
        background: #efb500;
      }

      .stat-label {
        margin: 0 0 5px;
        color: #5d4a70;
        font-size: 13px;
      }

      .stat-value {
        margin: 0;
        color: #390066;
        font-size: clamp(21px, 2vw, 29px);
        font-weight: 800;
        overflow-wrap: anywhere;
      }

      .stat-value.date-value {
        font-size: 17px;
      }

      .reviews-panel {
        padding: 20px;
        border: 1px solid #eadcf3;
        border-radius: 15px;
        background: #fff;
        box-shadow: 0 3px 12px rgba(62,0,100,.06);
      }

      .reviews-heading {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 15px;
        flex-wrap: wrap;
        margin-bottom: 18px;
      }

      .reviews-heading h2 {
        margin: 0;
        color: #390066;
        font-size: 22px;
      }

      .reviews-heading p {
        margin: 5px 0 0;
        color: #71647c;
        font-size: 13px;
      }

      .review-actions {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .review-search {
        display: flex;
        align-items: center;
        gap: 9px;
        width: 350px;
        max-width: 100%;
        padding: 12px 14px;
        border: 1px solid #d8c9e4;
        border-radius: 10px;
        color: #59008c;
      }

      .review-search input {
        width: 100%;
        min-width: 0;
        border: 0;
        outline: 0;
        font-size: 14px;
        background: transparent;
      }

      .review-refresh {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 12px 17px;
        border: 0;
        border-radius: 10px;
        background: #59008c;
        color: white;
        font-weight: 700;
        cursor: pointer;
      }

      .review-refresh:disabled {
        opacity: .6;
        cursor: not-allowed;
      }

      .review-card {
        display: grid;
        grid-template-columns: minmax(180px, 1.1fr) minmax(180px, .9fr) minmax(220px, 1.3fr) auto;
        align-items: center;
        gap: 16px;
        margin-bottom: 11px;
        padding: 15px;
        border: 1px solid #e5d9ee;
        border-radius: 13px;
        background: #fff;
        box-shadow: 0 2px 7px rgba(60,0,90,.04);
      }

      .review-student {
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
      }

      .student-avatar {
        width: 49px;
        height: 49px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        border-radius: 50%;
        background: #59008c;
        color: white;
        font-size: 22px;
        font-weight: 700;
      }

      .student-name {
        margin: 0 0 5px;
        color: #26123c;
        font-size: 16px;
        font-weight: 700;
        overflow-wrap: anywhere;
      }

      .student-extra {
        margin: 3px 0;
        color: #65566f;
        font-size: 12px;
        overflow-wrap: anywhere;
      }

      .department-tag {
        display: inline-block;
        margin-top: 4px;
        padding: 3px 9px;
        border-radius: 20px;
        background: #efd9ff;
        color: #59008c;
        font-size: 11px;
        font-weight: 700;
      }

      .review-feedback {
        min-width: 0;
        border-left: 1px solid #ded3e7;
        padding-left: 16px;
      }

      .review-stars {
        margin-bottom: 5px;
        color: #efa900;
        font-size: 23px;
        letter-spacing: 2px;
      }

      .review-experience {
        margin: 0;
        color: #33233f;
        font-size: 14px;
        line-height: 1.5;
        overflow-wrap: anywhere;
      }

      .review-more {
        margin-top: 8px;
        color: #715d80;
        font-size: 12px;
        line-height: 1.5;
        overflow-wrap: anywhere;
      }

      .review-date {
        display: flex;
        align-items: center;
        gap: 8px;
        padding-left: 13px;
        border-left: 1px solid #ded3e7;
        color: #49335d;
        font-size: 12px;
        white-space: nowrap;
      }

      .empty-message {
        padding: 35px 10px;
        text-align: center;
        color: #756582;
      }

      .reviews-count {
        margin: 14px 0 0;
        color: #756582;
        font-size: 13px;
      }

      .dashboard-footer {
        padding: 23px 15px;
        text-align: center;
        background: #2b0050;
        border-top: 7px solid #f5ca27;
        color: white;
      }

      .footer-links {
        display: flex;
        justify-content: center;
        gap: 14px;
        flex-wrap: wrap;
        margin: 12px 0;
      }

      .footer-links a {
        padding: 9px 16px;
        border: 1px solid #e8c5ff;
        border-radius: 22px;
        color: white;
        text-decoration: none;
        font-size: 13px;
      }

      @media (max-width: 1100px) {
        .stats-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .review-card {
          grid-template-columns: 1fr 1fr;
        }

        .review-feedback {
          border-left: 0;
          padding-left: 0;
        }

        .review-date {
          border-left: 0;
          padding-left: 0;
        }
      }

      @media (max-width: 768px) {
        .dashboard-banner {
          min-height: auto;
          padding: 15px;
        }

        .banner-logo {
          width: 65px;
          height: 65px;
        }

        .banner-divider {
          height: 65px;
        }

        .banner-brand {
          gap: 12px;
        }

        .banner-title {
          font-size: 25px;
        }

        .banner-subtitle {
          font-size: 16px;
        }

        .banner-tagline {
          font-size: 12px;
        }

        .banner-logout {
          padding: 10px;
          font-size: 12px;
        }

        .dashboard-body {
          display: block;
        }

        .dashboard-sidebar {
          position: fixed;
          top: 0;
          bottom: 0;
          left: 0;
          z-index: 1001;
          width: 260px;
          transform: translateX(-105%);
          transition: transform .25s ease;
        }

        .dashboard-sidebar.open {
          transform: translateX(0);
        }

        .mobile-toolbar {
          display: flex !important;
        }

        .dashboard-content {
          padding: 17px 13px;
        }

        .review-actions {
          width: 100%;
          flex-wrap: wrap;
        }

        .review-search,
        .review-refresh {
          width: 100%;
        }
      }

      @media (min-width: 769px) {
        .mobile-toolbar {
          display: none !important;
        }
      }

      @media (max-width: 480px) {
        .dashboard-banner {
          align-items: flex-start;
        }

        .banner-logo {
          width: 48px;
          height: 48px;
          border-width: 2px;
        }

        .banner-divider {
          height: 50px;
          width: 2px;
        }

        .banner-title {
          font-size: 19px;
          letter-spacing: 0;
        }

        .banner-subtitle {
          font-size: 12px;
        }

        .banner-tagline {
          font-size: 10px;
        }

        .banner-logout {
          gap: 4px;
          padding: 8px;
          font-size: 10px;
        }

        .stats-grid {
          grid-template-columns: 1fr 1fr;
          gap: 9px;
        }

        .stat-card {
          padding: 12px 9px;
          gap: 8px;
        }

        .stat-icon {
          width: 36px;
          height: 36px;
        }

        .stat-icon svg {
          width: 20px;
        }

        .stat-value {
          font-size: 21px;
        }

        .stat-value.date-value {
          font-size: 13px;
        }

        .stat-label {
          font-size: 11px;
        }

        .reviews-panel {
          padding: 13px;
        }

        .review-card {
          grid-template-columns: 1fr;
          gap: 12px;
          padding: 13px;
        }

        .review-feedback {
          padding-top: 10px;
          border-top: 1px solid #eee5f4;
        }

        .review-date {
          padding-top: 9px;
          border-top: 1px solid #eee5f4;
        }
      }
    `;

    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  // LOAD REVIEWS
  async function loadReviews() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL, {
        method: "GET",
        headers: {
          Accept: "application/json"
        }
      });

      if (!response.ok) {
        throw new Error(
          `Server error: ${response.status} ${response.statusText}`
        );
      }

      const data = await response.json();

      if (!Array.isArray(data)) {
        throw new Error("Unexpected feedback response from server");
      }

      setReviews(data);

    } catch (err) {
      console.error("Dashboard error:", err);

      setError(
        err.message === "Failed to fetch"
          ? "Cannot connect to the backend. Check the server and CORS configuration."
          : err.message || "Unable to load student reviews."
      );

    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadReviews();
  }, []);

  // STATISTICS
  const totalReviews = reviews.length;

  const averageRating = totalReviews
    ? (
        reviews.reduce(
          (sum, review) => sum + Number(review.rating || 0),
          0
        ) / totalReviews
      ).toFixed(1)
    : "0.0";

  const studentsJoined = new Set(
    reviews
      .map(review =>
        review.studentEmail || review.email || review.name
      )
      .filter(Boolean)
  ).size;

  const latestReview = reviews.reduce((latest, review) => {
    const date = review.createdAt || review.created_at;

    if (!date) return latest;

    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) return latest;

    return !latest || parsed > latest ? parsed : latest;
  }, null);

  function formatDate(date) {
    if (!date) return "No reviews yet";

    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  }

  function formatTime(date) {
    if (!date) return "";

    return date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  // SEARCH
  const filteredReviews = useMemo(() => {
    const keyword = search.toLowerCase().trim();

    if (!keyword) return reviews;

    return reviews.filter(review =>
      [
        review.name,
        review.studentEmail,
        review.email,
        review.rollNo,
        review.department,
        review.experience,
        review.liked,
        review.improve,
        review.suggestions
      ]
        .filter(Boolean)
        .some(value =>
          String(value).toLowerCase().includes(keyword)
        )
    );
  }, [reviews, search]);

  function handleLogout() {
    navigate("/login", { replace: true });
  }

  return (
    <div className="dashboard-page">

      <header className="dashboard-banner">
        <div className="banner-brand">
          <img
            className="banner-logo"
            src="/pesu-da-logo.webp"
            alt="PESU DA Logo"
          />

          <div className="banner-divider" />

          <div>
            <h1 className="banner-title">PESU DA</h1>
            <p className="banner-subtitle">
              Event Feedback System
            </p>
            <p className="banner-tagline">
              — Your Voice Matters —
            </p>
          </div>
        </div>

        <button className="banner-logout" onClick={handleLogout}>
          <LogOut size={20} />
          Logout
        </button>
      </header>

      <div
        className="mobile-toolbar"
        style={{
          display: "none",
          padding: "10px 14px",
          background: "#390066",
          color: "white",
          alignItems: "center",
          justifyContent: "space-between"
        }}
      >
        <strong>Admin Menu</strong>

        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          style={{
            background: "#5b008c",
            color: "white",
            border: 0,
            borderRadius: 7,
            padding: 8
          }}
        >
          {mobileMenu ? <X /> : <Menu />}
        </button>
      </div>

      {mobileMenu && (
        <div
          onClick={() => setMobileMenu(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1000,
            background: "rgba(0,0,0,.4)"
          }}
        />
      )}

      <div className="dashboard-body">

        <aside className={`dashboard-sidebar ${mobileMenu ? "open" : ""}`}>
          <button
            className="sidebar-item active"
            onClick={() => setMobileMenu(false)}
          >
            <LayoutDashboard size={21} />
            Dashboard
          </button>

          <button
            className="sidebar-item"
            onClick={() => {
              setMobileMenu(false);
              document.getElementById("student-reviews")?.scrollIntoView({
                behavior: "smooth"
              });
            }}
          >
            <MessageSquare size={21} />
            View Reviews
          </button>

          <div className="sidebar-message">
            <strong>YOUR VOICE MATTERS</strong>
            <p>
              Your feedback helps us improve every event!
            </p>
          </div>
        </aside>

        <main className="dashboard-content">

          <div className="content-heading">
            <h1>Admin Dashboard</h1>
            <p>View and analyze all event feedback reviews</p>
          </div>

          <section className="stats-grid">

            <div className="stat-card">
              <div className="stat-icon">
                <MessageSquare size={27} />
              </div>
              <div>
                <p className="stat-label">Total Reviews</p>
                <h2 className="stat-value">{totalReviews}</h2>
              </div>
            </div>

            <div className="stat-card gold">
              <div className="stat-icon">
                <Star size={29} fill="white" />
              </div>
              <div>
                <p className="stat-label">Average Rating</p>
                <h2 className="stat-value">{averageRating}</h2>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">
                <Users size={28} />
              </div>
              <div>
                <p className="stat-label">Students Joined</p>
                <h2 className="stat-value">{studentsJoined}</h2>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">
                <CalendarDays size={27} />
              </div>
              <div>
                <p className="stat-label">Last Review</p>
                <h2 className="stat-value date-value">
                  {formatDate(latestReview)}
                </h2>
                {latestReview && (
                  <p className="stat-label">
                    {formatTime(latestReview)}
                  </p>
                )}
              </div>
            </div>

          </section>

          <section className="reviews-panel" id="student-reviews">

            <div className="reviews-heading">
              <div>
                <h2>Student Reviews</h2>
                <p>View all submitted event feedback</p>
              </div>

              <div className="review-actions">
                <div className="review-search">
                  <Search size={19} />
                  <input
                    type="text"
                    placeholder="Search name, email or department..."
                    value={search}
                    onChange={event => setSearch(event.target.value)}
                  />
                </div>

                <button
                  className="review-refresh"
                  onClick={loadReviews}
                  disabled={loading}
                >
                  <RefreshCw size={17} />
                  {loading ? "Loading" : "Refresh"}
                </button>
              </div>
            </div>

            {loading ? (
              <div className="empty-message">
                Loading student reviews...
              </div>
            ) : error ? (
              <div
                className="empty-message"
                style={{ color: "#dc2626" }}
              >
                {error}
              </div>
            ) : filteredReviews.length === 0 ? (
              <div className="empty-message">
                No reviews found.
              </div>
            ) : (
              filteredReviews.map(review => {
                const rating = Math.max(
                  0,
                  Math.min(5, Number(review.rating) || 0)
                );

                const dateValue =
                  review.createdAt || review.created_at;

                const reviewDate = dateValue
                  ? new Date(dateValue)
                  : null;

                const validDate =
                  reviewDate &&
                  !Number.isNaN(reviewDate.getTime());

                return (
                  <article
                    className="review-card"
                    key={review.id}
                  >

                    <div className="review-student">
                      <div className="student-avatar">
                        {(review.name || "S")
                          .charAt(0)
                          .toUpperCase()}
                      </div>

                      <div>
                        <h3 className="student-name">
                          {review.name || "Student"}
                        </h3>

                        {review.rollNo && (
                          <p className="student-extra">
                            Roll No: {review.rollNo}
                          </p>
                        )}

                        {review.department && (
                          <span className="department-tag">
                            {review.department}
                          </span>
                        )}

                        <p className="student-extra">
                          {review.studentEmail ||
                            review.email ||
                            "Email not available"}
                        </p>
                      </div>
                    </div>

                    <div className="review-feedback">
                      <div className="review-stars">
                        {"★".repeat(rating)}
                        <span style={{ color: "#c8c0ce" }}>
                          {"☆".repeat(5 - rating)}
                        </span>
                      </div>

                      <p className="review-experience">
                        {review.experience || "No experience shared"}
                      </p>

                      {(review.liked ||
                        review.improve ||
                        review.suggestions) && (
                        <div className="review-more">
                          {review.liked && (
                            <div>
                              <strong>Liked:</strong> {review.liked}
                            </div>
                          )}

                          {review.improve && (
                            <div>
                              <strong>Improve:</strong> {review.improve}
                            </div>
                          )}

                          {review.suggestions && (
                            <div>
                              <strong>Suggestions:</strong>{" "}
                              {review.suggestions}
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="review-date">
                      <CalendarDays size={19} />
                      <span>
                        {validDate ? (
                          <>
                            {formatDate(reviewDate)}
                            <br />
                            {formatTime(reviewDate)}
                          </>
                        ) : (
                          "Date unavailable"
                        )}
                      </span>
                      <ChevronRight size={20} />
                    </div>

                  </article>
                );
              })
            )}

            <p className="reviews-count">
              Showing {filteredReviews.length} of {totalReviews} reviews
            </p>

          </section>
        </main>
      </div>

      <footer className="dashboard-footer">
        <strong>
          © 2026 Event Feedback System | PESU DA
        </strong>

        <div className="footer-links">
          <a
            href="https://www.instagram.com/pesuda.in/"
            target="_blank"
            rel="noreferrer"
          >
            Instagram
          </a>

          <a
            href="https://youtube.com/@pesuda.stagetn"
            target="_blank"
            rel="noreferrer"
          >
            YouTube Channel
          </a>
        </div>
      </footer>

    </div>
  );
}
