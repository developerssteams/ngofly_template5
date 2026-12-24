import { memo } from "react";
import usePage from "../lib/usePage";
import { Link } from "react-router-dom";

function Membership() {
  const ref = usePage("membership");
  return (
    <div ref={ref} data-page="membership">
      <section className="ip-ban">
        <img className="ip-banimg" src="/images/unity-globe.jpg" alt="" />
        <div className="w">
          <span className="ip-ey" style={{ color: "var(--ban-acc)" }}>
            Membership
          </span>
          <h1>Become a member and walk with us</h1>
          <p>Choose a plan, fill in your details and get your member ID card.</p>
          <nav className="ip-crumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>›</span>
            <b>Membership</b>
          </nav>
        </div>
      </section>
      <section className="ip-sec">
        <div className="w mb-wrap">
          <div className="mb-plans">
            <button type="button" className="ip-card mb-plan" data-plan-pick="Annual Member">
              <span className="ip-ey">Annual</span>
              <b className="mb-amt">₹1,100</b>
              <span className="mb-val">1 year · Member ID card and certificate</span>
            </button>
            <button type="button" className="ip-card mb-plan" data-plan-pick="Patron Member">
              <span className="ip-ey">Patron</span>
              <b className="mb-amt">₹5,100</b>
              <span className="mb-val">3 years · Member ID card and certificate</span>
            </button>
            <button type="button" className="ip-card mb-plan" data-plan-pick="Life Member">
              <span className="ip-ey">Lifetime</span>
              <b className="mb-amt">₹11,000</b>
              <span className="mb-val">Lifetime · Member ID card and certificate</span>
            </button>
          </div>
          <form className="ip-card ip-form mb-form" data-member="" noValidate>
            <h3>Personal information</h3>
            <div className="mb-g2">
              <label>
                Full name
                <input type="text" name="name" placeholder="Full name" />
              </label>
              <label>
                Phone number
                <input type="tel" name="phone" placeholder="10-digit mobile number" />
              </label>
              <label>
                Email address
                <input type="email" name="email" placeholder="name@email.com" />
              </label>
              <label>
                Gender
                <select name="gender">
                  <option value="">-- Select gender --</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </label>
            </div>
            <label>
              Full address (printed on the ID card)
              <input type="text" name="address" placeholder="House no., street, city, PIN" />
            </label>
            <label>
              Your photo (for the ID card) — JPG / PNG, max 2 MB
              <input type="file" name="photo" accept="image/jpeg,image/png" />
            </label>
            <div className="mb-g3">
              <label>
                Plan
                <select name="plan">
                  <option value="">-- Select plan --</option>
                  <option value="Annual Member" data-amt="1,100" data-val="1 year" data-years="1">
                    Annual Member
                  </option>
                  <option value="Patron Member" data-amt="5,100" data-val="3 years" data-years="3">
                    Patron Member
                  </option>
                  <option value="Life Member" data-amt="11,000" data-val="Lifetime" data-years="0">
                    Life Member
                  </option>
                </select>
              </label>
              <label>
                Plan amount
                <input type="text" name="amount" placeholder="Plan amount" readOnly />
              </label>
              <label>
                Plan validity
                <input type="text" name="validity" placeholder="Plan validity" readOnly />
              </label>
            </div>
            <p className="ip-err" data-member-error="" hidden></p>
            <button type="submit" className="ip-btn" style={{ alignSelf: "flex-start" }}>
              Subscribe Now &nbsp;→
            </button>
            <span className="ip-note">
              <b>Note:</b> Membership subscription charges are non-refundable.
            </span>
          </form>
          <div className="ip-card mb-done" data-member-done="" hidden>
            <span className="ip-ey">Membership confirmed</span>
            <h2 style={{ marginTop: "8px" }}>
              Welcome, <span data-m-name=""></span>
            </h2>
            <p>You are now a member of Umang Care Foundation. Your ID card is below.</p>
            <div className="mb-id">
              <div className="mb-idtop">
                <b>Umang Care Foundation</b>
                <span>Member ID card</span>
              </div>
              <div className="mb-idbody">
                <img data-m-photo="" alt="Member photo" hidden />
                <span className="mb-ph" data-m-initial=""></span>
                <div>
                  <b data-m-name2=""></b>
                  <span data-m-id=""></span>
                  <span data-m-plan=""></span>
                  <span data-m-valid=""></span>
                  <span data-m-addr=""></span>
                </div>
              </div>
            </div>
            <span className="ip-note">
              Preview only: no payment is taken and nothing is saved. In the final website the payment step comes before
              the ID card.
            </span>
            <Link to="/" className="ip-btn" style={{ alignSelf: "flex-start" }}>
              Back to home
            </Link>
          </div>
        </div>
      </section>
      <section className="ip-cta">
        <div className="w">
          <h2>Your support can change someone's today.</h2>
          <Link to="/campaigns" className="ip-btn">
            Donate to a campaign
          </Link>
        </div>
      </section>
    </div>
  );
}

export default memo(Membership);
