import { memo } from "react";
import usePage from "../lib/usePage";
import { Link } from "react-router-dom";

function Dashboard() {
  const ref = usePage("dashboard");
  return (
    <div ref={ref} data-page="dashboard">
      <section className="ip-sec ip-tint">
        <div className="w">
          <div className="ip-dash">
            <div style={{ flex: "999 1 320px", minWidth: "0" }}>
              <span className="ip-ey" style={{ color: "var(--ban-acc)" }}>
                Donor account
              </span>
              <h2>
                Namaste, <span data-donor-name="">Donor</span>
              </h2>
              <p style={{ color: "var(--ban-mu)" }}>Thank you for standing with us.</p>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <Link to="/campaigns" className="ip-btn" style={{ background: "var(--a)", color: "#1a1030" }}>
                  Donate again
                </Link>
                <button
                  type="button"
                  className="ip-btn ip-btn-o"
                  style={{ color: "inherit", borderColor: "currentColor" }}
                  data-logout=""
                >
                  Log out
                </button>
              </div>
            </div>
            <div className="ip-glasses">
              <div className="ip-glass">
                <b>₹5,100</b>Total donated
              </div>
              <div className="ip-glass">
                <b>2</b>Campaigns
              </div>
              <div className="ip-glass">
                <b>4</b>80G receipts
              </div>
            </div>
          </div>
          <div data-tabs="" className="ds-wrap">
            <div className="ip-pills ds-tabs" style={{ justifyContent: "flex-start", marginTop: "28px" }}>
              <button type="button" className="ip-pill on" data-tab="overview">
                Overview
              </button>
              <button type="button" className="ip-pill" data-tab="donations">
                My donations
              </button>
              <button type="button" className="ip-pill" data-tab="camps">
                Campaigns
              </button>
              <button type="button" className="ip-pill" data-tab="plan">
                Monthly plan
              </button>
              <button type="button" className="ip-pill" data-tab="profile">
                Profile
              </button>
            </div>
            <div className="ds-body">
              <div
                data-panel="overview"
                className="ip-split"
                style={{ alignItems: "flex-start", marginTop: "24px", gap: "26px" }}
              >
                <div className="ip-card" style={{ flex: "999 1 460px" }}>
                  <h3>Your giving journey</h3>
                  <div className="ip-tl" data-pay="Monthly">
                    <span className="ip-dot"></span>
                    <div style={{ flex: "1", minWidth: "0" }}>
                      <b>Food and learning for children in need</b>
                      <div className="ip-note" style={{ margin: "2px 0 0" }}>
                        Monthly · 05 Dec 2026 · TXN2612054821
                      </div>
                      <Link to="/dashboard" className="ip-link">
                        Download 80G receipt
                      </Link>
                    </div>
                    <b className="ip-amt">₹1,000</b>
                  </div>
                  <div className="ip-tl" data-pay="One-time">
                    <span className="ip-dot"></span>
                    <div style={{ flex: "1", minWidth: "0" }}>
                      <b>Books and school kits for girls</b>
                      <div className="ip-note" style={{ margin: "2px 0 0" }}>
                        One-time · 18 Nov 2026 · TXN2611187302
                      </div>
                      <Link to="/dashboard" className="ip-link">
                        Download 80G receipt
                      </Link>
                    </div>
                    <b className="ip-amt">₹2,500</b>
                  </div>
                  <div className="ip-tl" data-pay="Monthly">
                    <span className="ip-dot"></span>
                    <div style={{ flex: "1", minWidth: "0" }}>
                      <b>Food and learning for children in need</b>
                      <div className="ip-note" style={{ margin: "2px 0 0" }}>
                        Monthly · 05 Nov 2026 · TXN2611051190
                      </div>
                      <Link to="/dashboard" className="ip-link">
                        Download 80G receipt
                      </Link>
                    </div>
                    <b className="ip-amt">₹1,000</b>
                  </div>
                  <div className="ip-tl" data-pay="One-time">
                    <span className="ip-dot"></span>
                    <div style={{ flex: "1", minWidth: "0" }}>
                      <b>Food and learning for children in need</b>
                      <div className="ip-note" style={{ margin: "2px 0 0" }}>
                        One-time · 22 Oct 2026 · TXN2610226645
                      </div>
                      <Link to="/dashboard" className="ip-link">
                        Download 80G receipt
                      </Link>
                    </div>
                    <b className="ip-amt">₹600</b>
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "20px", flex: "1 1 300px" }}>
                  <div className="ip-plan">
                    <span className="ip-ey" style={{ color: "inherit" }}>
                      Your monthly plan
                    </span>
                    <h3>
                      ₹1,000 <small>/ month</small>
                    </h3>
                    <p>Sustainer plan · next payment on 05 Jan 2027</p>
                    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                      <Link to="/campaigns" className="ip-btn ip-dark">
                        Change plan
                      </Link>
                      <button
                        type="button"
                        className="ip-btn ip-btn-o"
                        style={{ borderColor: "currentColor", color: "inherit" }}
                      >
                        Pause
                      </button>
                    </div>
                  </div>
                  <div className="ip-card">
                    <b>Need help with a donation?</b>
                    <p>Our team replies within one working day.</p>
                    <Link to="/contact" className="ip-link">
                      Contact us →
                    </Link>
                  </div>
                </div>
              </div>
              <div data-panel="donations" hidden className="ip-card" style={{ marginTop: "24px" }}>
                <h3>All donations</h3>
                <div className="ip-tl" data-pay="Monthly">
                  <span className="ip-dot"></span>
                  <div style={{ flex: "1", minWidth: "0" }}>
                    <b>Food and learning for children in need</b>
                    <div className="ip-note" style={{ margin: "2px 0 0" }}>
                      Monthly · 05 Dec 2026 · TXN2612054821
                    </div>
                    <Link to="/dashboard" className="ip-link">
                      Download 80G receipt
                    </Link>
                  </div>
                  <b className="ip-amt">₹1,000</b>
                </div>
                <div className="ip-tl" data-pay="One-time">
                  <span className="ip-dot"></span>
                  <div style={{ flex: "1", minWidth: "0" }}>
                    <b>Books and school kits for girls</b>
                    <div className="ip-note" style={{ margin: "2px 0 0" }}>
                      One-time · 18 Nov 2026 · TXN2611187302
                    </div>
                    <Link to="/dashboard" className="ip-link">
                      Download 80G receipt
                    </Link>
                  </div>
                  <b className="ip-amt">₹2,500</b>
                </div>
                <div className="ip-tl" data-pay="Monthly">
                  <span className="ip-dot"></span>
                  <div style={{ flex: "1", minWidth: "0" }}>
                    <b>Food and learning for children in need</b>
                    <div className="ip-note" style={{ margin: "2px 0 0" }}>
                      Monthly · 05 Nov 2026 · TXN2611051190
                    </div>
                    <Link to="/dashboard" className="ip-link">
                      Download 80G receipt
                    </Link>
                  </div>
                  <b className="ip-amt">₹1,000</b>
                </div>
                <div className="ip-tl" data-pay="One-time">
                  <span className="ip-dot"></span>
                  <div style={{ flex: "1", minWidth: "0" }}>
                    <b>Food and learning for children in need</b>
                    <div className="ip-note" style={{ margin: "2px 0 0" }}>
                      One-time · 22 Oct 2026 · TXN2610226645
                    </div>
                    <Link to="/dashboard" className="ip-link">
                      Download 80G receipt
                    </Link>
                  </div>
                  <b className="ip-amt">₹600</b>
                </div>
              </div>
              <div data-panel="camps" hidden className="ip-grid3" style={{ marginTop: "24px" }}>
                <article className="ip-card ip-camp">
                  <img src="/images/grain-hands.jpg" alt="Food and learning for children in need" />
                  <div className="ip-pad">
                    <div className="ip-tags">
                      <span className="ip-tag">Food</span>
                    </div>
                    <h3>Food and learning for children in need</h3>
                    <div className="ip-bar">
                      <i style={{ width: "60%" }}></i>
                    </div>
                    <Link to="/campaigns" className="ip-link">
                      View campaign →
                    </Link>
                  </div>
                </article>
                <article className="ip-card ip-camp">
                  <img src="/images/schoolgirls.jpg" alt="Books and school kits for girls" />
                  <div className="ip-pad">
                    <div className="ip-tags">
                      <span className="ip-tag">Children</span>
                    </div>
                    <h3>Books and school kits for girls</h3>
                    <div className="ip-bar">
                      <i style={{ width: "80%" }}></i>
                    </div>
                    <Link to="/campaigns" className="ip-link">
                      View campaign →
                    </Link>
                  </div>
                </article>
              </div>
              <div data-panel="plan" hidden style={{ marginTop: "24px", maxWidth: "520px" }}>
                <div className="ip-plan">
                  <span className="ip-ey" style={{ color: "inherit" }}>
                    Your monthly plan
                  </span>
                  <h3>
                    ₹1,000 <small>/ month</small>
                  </h3>
                  <p>Sustainer plan · next payment on 05 Jan 2027</p>
                  <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                    <Link to="/campaigns" className="ip-btn ip-dark">
                      Change plan
                    </Link>
                    <button
                      type="button"
                      className="ip-btn ip-btn-o"
                      style={{ borderColor: "currentColor", color: "inherit" }}
                    >
                      Pause
                    </button>
                  </div>
                </div>
              </div>
              <form
                data-panel="profile"
                hidden
                className="ip-card ip-form"
                style={{ marginTop: "24px", maxWidth: "620px" }}
                data-profile=""
              >
                <h3>Profile details</h3>
                <label>
                  Full name
                  <input type="text" data-profile-name="" />
                </label>
                <label>
                  Email
                  <input type="email" data-profile-email="" placeholder="name@email.com" />
                </label>
                <label>
                  Mobile number
                  <input type="tel" data-profile-phone="" placeholder="98XXXXXXXX" />
                </label>
                <label>
                  PAN (for 80G receipt)
                  <input type="text" placeholder="ABCDE1234F" />
                </label>
                <button type="submit" className="ip-btn">
                  Save changes
                </button>
                <span className="ip-note" data-profile-note="" hidden>
                  Preview only: changes are not saved.
                </span>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default memo(Dashboard);
