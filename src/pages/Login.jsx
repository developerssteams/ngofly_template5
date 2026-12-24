import { memo } from "react";
import usePage from "../lib/usePage";

function Login() {
  const ref = usePage("login");
  return (
    <div ref={ref} data-page="login">
      <section className="ip-sec ip-tint">
        <div className="w lg-f">
          <div className="lg-f1">
            <div className="f-pol" style={{ transform: "rotate(-3deg)" }}>
              <img
                src="/images/schoolgirls.jpg"
                alt="Smiling schoolgirls holding their textbooks"
                style={{ aspectRatio: "1" }}
              />
              <span>Welcome back!</span>
            </div>
            <ul>
              <li>Track every donation and campaign you support</li>
              <li>Download your 80G receipts any time</li>
              <li>Manage your monthly giving plan</li>
            </ul>
          </div>
          <div className="ip-card ip-form lg-f2" data-login="">
            <span className="ip-ey">Donor login</span>
            <h2 style={{ marginTop: "0" }}>Sign in to your account</h2>
            <p style={{ margin: "0" }}>No password needed. We send a one-time code to your email or mobile.</p>
            <div className="ip-steps">
              <span className="on" data-step-tab="1">
                1 · Enter email or mobile
              </span>
              <span data-step-tab="2">2 · Verify code</span>
            </div>
            <form data-step="1">
              <label>
                Email or mobile number
                <input
                  type="text"
                  data-contact-input=""
                  placeholder="name@email.com or 98XXXXXXXX"
                  autoComplete="username"
                />
              </label>
              <button type="submit" className="ip-btn">
                Send code
              </button>
            </form>
            <form data-step="2" hidden>
              <p style={{ margin: "0" }}>
                Code sent to <b data-sent-to=""></b>. Enter the 6-digit code to continue.
              </p>
              <div className="ip-otp">
                <input type="text" inputMode="numeric" maxLength="1" aria-label="Digit" />
                <input type="text" inputMode="numeric" maxLength="1" aria-label="Digit" />
                <input type="text" inputMode="numeric" maxLength="1" aria-label="Digit" />
                <input type="text" inputMode="numeric" maxLength="1" aria-label="Digit" />
                <input type="text" inputMode="numeric" maxLength="1" aria-label="Digit" />
                <input type="text" inputMode="numeric" maxLength="1" aria-label="Digit" />
              </div>
              <button type="submit" className="ip-btn">
                Verify and continue
              </button>
              <button type="button" className="ip-link" data-change="">
                Change email or mobile
              </button>
              <span className="ip-note">Preview: no code is actually sent, any 6 digits will work.</span>
            </form>
            <p className="ip-err" data-login-error="" hidden></p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default memo(Login);
