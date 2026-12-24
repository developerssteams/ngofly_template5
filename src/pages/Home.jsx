import { memo } from "react";
import usePage from "../lib/usePage";
import { Link } from "react-router-dom";

function Home() {
  const ref = usePage("home");
  return (
    <div ref={ref} data-page="home">
      <section className="f-hero">
        <div className="w">
          <div style={{ flex: "999 1 440px", minWidth: "0" }}>
            <span className="f-k">Small acts, big change</span>
            <h1
              className="f-b"
              style={{ fontSize: "clamp(36px,4.1vw,52px)", lineHeight: "1.1", fontWeight: "700", marginTop: "8px" }}
            >
              Every person deserves food, shelter and{" "}
              <span style={{ background: "linear-gradient(transparent 62%,#E3A72F 62%)" }}>dignity.</span>
            </h1>
            <p className="f-mu" style={{ fontSize: "15px", marginTop: "18px", maxWidth: "520px" }}>
              We reach people in need with food, education and a way back to a stable life. Your donation goes straight
              to the cause you choose.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "28px" }}>
              <Link to="/campaigns" className="f-btn">
                Donate Now
              </Link>
              <Link to="/#how" className="f-btn o">
                See how it works
              </Link>
            </div>
            <p style={{ marginTop: "22px", fontWeight: "700", color: "#6B5442", fontSize: "12.5px" }}>
              80G tax receipt &nbsp;•&nbsp; Secure payments &nbsp;•&nbsp; Regular impact updates
            </p>
          </div>
          <div className="f-stack">
            <div className="f-pol" style={{ left: "0", top: "20px", width: "56%", transform: "rotate(-5deg)" }}>
              <img
                src="/images/girls-reading.jpg"
                alt="Three girls reading a book together"
                style={{ aspectRatio: "1" }}
              />
              <span>Reading hour</span>
            </div>
            <div className="f-pol" style={{ right: "0", top: "0", width: "52%", transform: "rotate(4deg)" }}>
              <img
                src="/images/schoolgirls.jpg"
                alt="Smiling schoolgirls holding their textbooks"
                style={{ aspectRatio: "1" }}
              />
              <span>First day at school</span>
            </div>
            <div className="f-pol" style={{ left: "24%", bottom: "0", width: "50%", transform: "rotate(-1deg)" }}>
              <img src="/images/grain-hands.jpg" alt="Hands holding grain" style={{ aspectRatio: "4/3" }} />
              <span>Ration day</span>
            </div>
          </div>
        </div>
      </section>
      <section style={{ padding: "20px 0 70px" }}>
        <div className="w f-stamps">
          <div className="f-stamp">
            <b>12,500+</b>
            <span style={{ fontSize: "12.5px", fontWeight: "700", color: "#6B5442" }}>Lives impacted</span>
          </div>
          <div className="f-stamp">
            <b>3.2 lakh+</b>
            <span style={{ fontSize: "12.5px", fontWeight: "700", color: "#6B5442" }}>Meals served</span>
          </div>
          <div className="f-stamp">
            <b>48+</b>
            <span style={{ fontSize: "12.5px", fontWeight: "700", color: "#6B5442" }}>Campaigns completed</span>
          </div>
          <div className="f-stamp">
            <b>260+</b>
            <span style={{ fontSize: "12.5px", fontWeight: "700", color: "#6B5442" }}>Volunteers</span>
          </div>
        </div>
      </section>
      <section className="f-sec" style={{ background: "#F4E9D4" }}>
        <div className="w">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "16px",
            }}
          >
            <div>
              <span className="f-k">Featured campaigns</span>
              <h2 className="f-h">Urgent needs you can support today</h2>
            </div>
            <Link to="/campaigns" className="f-btn o">
              View all campaigns
            </Link>
          </div>
          <div className="f-g3" style={{ marginTop: "44px" }}>
            <div className="f-pol f-camp">
              <img
                src="/images/grain-hands.jpg"
                alt="Food and learning for children in need"
                style={{ aspectRatio: "4/3" }}
              />
              <span>Food</span>
              <div className="bd">
                <h3>Food and learning for children in need</h3>
                <div className="f-bar">
                  <i style={{ width: "60%" }}></i>
                </div>
                <div className="f-mu" style={{ display: "flex", justifyContent: "space-between", fontSize: "12.5px" }}>
                  <span>
                    <b style={{ color: "#2B1A10" }}>₹1,80,000</b> of ₹3,00,000
                  </span>
                  <span>214 donors</span>
                </div>
                <Link to="/campaigns" className="f-btn">
                  Donate Now
                </Link>
              </div>
            </div>
            <div className="f-pol f-camp">
              <img
                src="/images/tree-plantation.jpg"
                alt="Plant a tree with every child in our community"
                style={{ aspectRatio: "4/3" }}
              />
              <span>Environment</span>
              <div className="bd">
                <h3>Plant a tree with every child in our community</h3>
                <div className="f-bar">
                  <i style={{ width: "45%" }}></i>
                </div>
                <div className="f-mu" style={{ display: "flex", justifyContent: "space-between", fontSize: "12.5px" }}>
                  <span>
                    <b style={{ color: "#2B1A10" }}>₹67,500</b> of ₹1,50,000
                  </span>
                  <span>96 donors</span>
                </div>
                <Link to="/campaigns" className="f-btn">
                  Donate Now
                </Link>
              </div>
            </div>
            <div className="f-pol f-camp">
              <img
                src="/images/unity-globe.jpg"
                alt="Join hands for our community relief fund"
                style={{ aspectRatio: "4/3" }}
              />
              <span>Disaster relief</span>
              <div className="bd">
                <h3>Join hands for our community relief fund</h3>
                <div className="f-bar">
                  <i style={{ width: "55%" }}></i>
                </div>
                <div className="f-mu" style={{ display: "flex", justifyContent: "space-between", fontSize: "12.5px" }}>
                  <span>
                    <b style={{ color: "#2B1A10" }}>₹2,75,000</b> of ₹5,00,000
                  </span>
                  <span>158 donors</span>
                </div>
                <Link to="/campaigns" className="f-btn">
                  Donate Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="f-sec">
        <div className="w f-menu">
          <div style={{ position: "relative", height: "520px" }}>
            <div
              className="f-pol"
              style={{ position: "absolute", left: "0", top: "0", width: "66%", transform: "rotate(-3deg)" }}
            >
              <img
                src="/images/women-group.jpg"
                alt="Women of a community group sitting in a circle"
                style={{ aspectRatio: "4/3" }}
              />
              <span>Self-help group</span>
            </div>
            <div
              className="f-pol"
              style={{ position: "absolute", right: "0", bottom: "0", width: "60%", transform: "rotate(3deg)" }}
            >
              <img
                src="/images/outdoor-class.jpg"
                alt="Teacher with children at an outdoor class"
                style={{ aspectRatio: "4/3" }}
              />
              <span>Open-air class</span>
            </div>
          </div>
          <div>
            <span className="f-k">Our services</span>
            <h2 className="f-h">Where your support goes</h2>
            <div style={{ marginTop: "18px" }}>
              <div className="f-item">
                <div className="t">
                  <b>Food distribution</b>
                  <i></i>
                  <span>no. 1</span>
                </div>
                <p className="f-mu" style={{ fontSize: "13px", marginTop: "4px" }}>
                  Ration kits and fresh meals for families and children who would otherwise go hungry.
                </p>
              </div>
              <div className="f-item">
                <div className="t">
                  <b>Education support</b>
                  <i></i>
                  <span>no. 2</span>
                </div>
                <p className="f-mu" style={{ fontSize: "13px", marginTop: "4px" }}>
                  Free daily classes for children who cannot reach or afford a school.
                </p>
              </div>
              <div className="f-item">
                <div className="t">
                  <b>Girl child education</b>
                  <i></i>
                  <span>no. 3</span>
                </div>
                <p className="f-mu" style={{ fontSize: "13px", marginTop: "4px" }}>
                  Books, uniforms and fees so that girls stay in school and finish their studies.
                </p>
              </div>
              <div className="f-item">
                <div className="t">
                  <b>Community learning centres</b>
                  <i></i>
                  <span>no. 4</span>
                </div>
                <p className="f-mu" style={{ fontSize: "13px", marginTop: "4px" }}>
                  Open-air and village classrooms run by trained local volunteers.
                </p>
              </div>
              <div className="f-item">
                <div className="t">
                  <b>Women empowerment</b>
                  <i></i>
                  <span>no. 5</span>
                </div>
                <p className="f-mu" style={{ fontSize: "13px", marginTop: "4px" }}>
                  Self-help groups, skill training and savings support that help women earn independently.
                </p>
              </div>
              <div className="f-item">
                <div className="t">
                  <b>Tree plantation</b>
                  <i></i>
                  <span>no. 6</span>
                </div>
                <p className="f-mu" style={{ fontSize: "13px", marginTop: "4px" }}>
                  Plantation drives with children that make neighbourhoods greener and healthier.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="f-sec" id="how" style={{ background: "#F4E9D4" }}>
        <div className="w" style={{ textAlign: "center" }}>
          <span className="f-k">How it works</span>
          <h2 className="f-h">Four simple steps to make an impact</h2>
          <div className="f-steps" style={{ textAlign: "left" }}>
            <div className="f-note">
              <span className="f-hw" style={{ fontSize: "34.5px", color: "#8A5A00", lineHeight: "1" }}>
                1.
              </span>
              <h3 className="f-b" style={{ fontSize: "16.5px", marginTop: "6px" }}>
                Find your cause
              </h3>
              <p className="f-mu" style={{ fontSize: "13px", marginTop: "8px" }}>
                Browse verified campaigns and pick the one closest to your heart.
              </p>
            </div>
            <div className="f-note">
              <span className="f-hw" style={{ fontSize: "34.5px", color: "#8A5A00", lineHeight: "1" }}>
                2.
              </span>
              <h3 className="f-b" style={{ fontSize: "16.5px", marginTop: "6px" }}>
                Make your donation
              </h3>
              <p className="f-mu" style={{ fontSize: "13px", marginTop: "8px" }}>
                Pay securely by UPI, card or net banking and get your 80G receipt.
              </p>
            </div>
            <div className="f-note">
              <span className="f-hw" style={{ fontSize: "34.5px", color: "#8A5A00", lineHeight: "1" }}>
                3.
              </span>
              <h3 className="f-b" style={{ fontSize: "16.5px", marginTop: "6px" }}>
                We deliver the help
              </h3>
              <p className="f-mu" style={{ fontSize: "13px", marginTop: "8px" }}>
                Our team takes your support to the people who need it on the ground.
              </p>
            </div>
            <div className="f-note">
              <span className="f-hw" style={{ fontSize: "34.5px", color: "#8A5A00", lineHeight: "1" }}>
                4.
              </span>
              <h3 className="f-b" style={{ fontSize: "16.5px", marginTop: "6px" }}>
                See your impact
              </h3>
              <p className="f-mu" style={{ fontSize: "13px", marginTop: "8px" }}>
                Receive photos and updates showing exactly what your donation did.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="f-sec f-ab">
        <div className="w">
          <div className="f-pol" style={{ transform: "rotate(-2.5deg)", maxWidth: "440px" }}>
            <img
              src="/images/volunteer-reading.jpg"
              alt="Volunteer reading a book with a group of children"
              style={{ aspectRatio: "5/4" }}
            />
            <span>Our volunteers at work</span>
          </div>
          <div>
            <span className="f-k" style={{ color: "#E3A72F" }}>
              Who we are
            </span>
            <h2 className="f-h">Built on trust, run with full transparency</h2>
            <p style={{ color: "#DDC7AE", lineHeight: "1.75", marginTop: "16px" }}>
              We began as a handful of volunteers serving hot meals on weekends. Today we run food drives, open-air
              classes and women's self-help groups in the neighbourhoods that need them most. We believe giving should
              be simple and honest, so every campaign is verified and every rupee is accounted for.
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2,minmax(0,1fr))",
                gap: "14px 24px",
                margin: "24px 0",
              }}
            >
              <div>
                <b style={{ color: "#E3A72F" }}>✓ Verified causes</b>
                <div style={{ fontSize: "12.5px", color: "#DDC7AE" }}>
                  Each campaign is checked before it goes live.
                </div>
              </div>
              <div>
                <b style={{ color: "#E3A72F" }}>✓ 80G tax benefit</b>
                <div style={{ fontSize: "12.5px", color: "#DDC7AE" }}>Instant receipt for your tax deduction.</div>
              </div>
              <div>
                <b style={{ color: "#E3A72F" }}>✓ Live impact updates</b>
                <div style={{ fontSize: "12.5px", color: "#DDC7AE" }}>Photos and reports from the field.</div>
              </div>
              <div>
                <b style={{ color: "#E3A72F" }}>✓ Secure giving</b>
                <div style={{ fontSize: "12.5px", color: "#DDC7AE" }}>Trusted payment gateway, safe checkout.</div>
              </div>
            </div>
            <Link to="/about" className="f-btn y">
              Know more about us
            </Link>
          </div>
        </div>
      </section>
      <section className="f-sec">
        <div className="w">
          <span className="f-k">Monthly giving</span>
          <h2 className="f-h">Become a monthly hero for a child</h2>
          <p className="f-mu" style={{ marginTop: "12px", maxWidth: "600px" }}>
            A small gift every month lets us plan food and classes in advance. Pick a plan, change or cancel it any
            time.
          </p>
          <div className="f-tk">
            <div className="f-ticket">
              <div className="l">
                <b>₹500</b>
                <span style={{ fontSize: "13px", fontWeight: "700" }}>per month</span>
              </div>
              <div className="rr">
                <div>
                  <b className="f-b" style={{ fontSize: "17.5px" }}>
                    Supporter
                  </b>
                  <div className="f-mu" style={{ fontSize: "12.5px" }}>
                    Ration support for one child
                  </div>
                </div>
                <Link to="/campaigns" className="f-btn" style={{ minHeight: "44px" }}>
                  Choose
                </Link>
              </div>
            </div>
            <div className="f-ticket">
              <div className="l">
                <b>₹1,000</b>
                <span style={{ fontSize: "13px", fontWeight: "700" }}>per month</span>
              </div>
              <div className="rr">
                <div>
                  <b className="f-b" style={{ fontSize: "17.5px" }}>
                    Sustainer
                  </b>
                  <div className="f-mu" style={{ fontSize: "12.5px" }}>
                    Ration and a school kit for one child
                  </div>
                </div>
                <Link to="/campaigns" className="f-btn" style={{ minHeight: "44px" }}>
                  Choose
                </Link>
              </div>
            </div>
            <div className="f-ticket">
              <div className="l">
                <b>₹2,500</b>
                <span style={{ fontSize: "13px", fontWeight: "700" }}>per month</span>
              </div>
              <div className="rr">
                <div>
                  <b className="f-b" style={{ fontSize: "17.5px" }}>
                    Champion
                  </b>
                  <div className="f-mu" style={{ fontSize: "12.5px" }}>
                    Food and classes for a small group
                  </div>
                </div>
                <Link to="/campaigns" className="f-btn" style={{ minHeight: "44px" }}>
                  Choose
                </Link>
              </div>
            </div>
            <div className="f-ticket">
              <div className="l">
                <b>₹5,000</b>
                <span style={{ fontSize: "13px", fontWeight: "700" }}>per month</span>
              </div>
              <div className="rr">
                <div>
                  <b className="f-b" style={{ fontSize: "17.5px" }}>
                    Guardian
                  </b>
                  <div className="f-mu" style={{ fontSize: "12.5px" }}>
                    A full month of one open class
                  </div>
                </div>
                <Link to="/campaigns" className="f-btn" style={{ minHeight: "44px" }}>
                  Choose
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="f-sec" style={{ background: "#F4E9D4" }}>
        <div className="w" style={{ display: "flex", flexWrap: "wrap", gap: "44px", alignItems: "flex-start" }}>
          <div style={{ flex: "1 1 300px", minWidth: "0" }}>
            <span className="f-k">Our donors</span>
            <h2 className="f-h">
              People who made it possible <small className="smp">sample</small>
            </h2>
            <p className="f-mu" style={{ marginTop: "12px" }}>
              Latest entries from our donation register.
            </p>
            <p style={{ marginTop: "20px" }}>
              <span className="f-hw" style={{ fontSize: "34.5px", color: "#4A2C1A" }}>
                1,840+
              </span>{" "}
              donors
              <br />
              <span className="f-hw" style={{ fontSize: "34.5px", color: "#4A2C1A" }}>
                ₹38.6 lakh
              </span>{" "}
              raised
            </p>
          </div>
          <div className="f-ledger" style={{ flex: "999 1 460px", minWidth: "0" }}>
            <div>
              <b>Anonymous donor</b>
              <span>Food and learning · Today</span>
              <b className="f-hw" style={{ fontSize: "20.5px", color: "#8A5A00" }}>
                ₹500
              </b>
            </div>
            <div>
              <b>Priya S.</b>
              <span>Plant a tree · Yesterday</span>
              <b className="f-hw" style={{ fontSize: "20.5px", color: "#8A5A00" }}>
                ₹2,500
              </b>
            </div>
            <div>
              <b>Rahul M.</b>
              <span>Relief fund · 2 days ago</span>
              <b className="f-hw" style={{ fontSize: "20.5px", color: "#8A5A00" }}>
                ₹1,100
              </b>
            </div>
            <div>
              <b>Anonymous donor</b>
              <span>Open-air classes · 3 days ago</span>
              <b className="f-hw" style={{ fontSize: "20.5px", color: "#8A5A00" }}>
                ₹251
              </b>
            </div>
            <div>
              <b>Sunita D.</b>
              <span>School kits for girls · Last week</span>
              <b className="f-hw" style={{ fontSize: "20.5px", color: "#8A5A00" }}>
                ₹5,000
              </b>
            </div>
          </div>
        </div>
      </section>
      <section className="f-sec">
        <div className="w" style={{ textAlign: "center" }}>
          <span className="f-k">Donor stories</span>
          <h2 className="f-h">
            What our donors say <small className="smp">sample</small>
          </h2>
          <div className="f-g3" style={{ marginTop: "40px", textAlign: "left" }}>
            <figure className="f-sticky" style={{ margin: "0" }}>
              “I sponsor a school kit every month. The photos and the receipt reach me on time, every time.”
              <figcaption>Anita R. · Jaipur</figcaption>
            </figure>
            <figure className="f-sticky" style={{ margin: "0" }}>
              “We donated on my father's birthday. The team shared pictures from the food drive the same week.”
              <figcaption>Vikram J. · Pune</figcaption>
            </figure>
            <figure className="f-sticky" style={{ margin: "0" }}>
              “Small amount, but I can see exactly where it went. That is why I keep giving here.”
              <figcaption>Meera K. · Delhi</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="ip-sec ip-tint mb-sec" id="member-plan">
        <div className="w">
          <div className="mb-head">
            <span className="ip-ey">Membership plan</span>
            <h2>Pick a plan and start your journey</h2>
          </div>
          <div className="mb-card">
            <img src="/images/unity-globe.jpg" alt="Hands joined around a globe" />
            <div className="mb-txt">
              <h3>Be a part of change with our membership plans</h3>
              <p>
                When you join as a member, you don't just support us financially. You become a part of our mission to
                bring positive change in society. Your membership helps us run projects, support underprivileged
                communities and continue our efforts for a better tomorrow. Select a plan that suits you and walk with
                us on this journey of hope and impact.
              </p>
              <Link to="/membership" className="ip-btn">
                Explore Plan &nbsp;→
              </Link>
              <span className="mb-no" aria-hidden="true">
                01
              </span>
            </div>
          </div>
        </div>
      </section>
      <section style={{ padding: "0 0 76px" }}>
        <div className="w">
          <div className="f-nl">
            <h2 className="f-b" style={{ flex: "1 1 360px", fontSize: "clamp(17px,2.1vw,24px)", lineHeight: "1.25" }}>
              Get impact stories and new campaigns in your inbox.
            </h2>
            <form style={{ flex: "1 1 360px", display: "flex", flexWrap: "wrap", gap: "12px" }}>
              <label htmlFor="nl" style={{ position: "absolute", left: "-9999px" }}>
                Email address
              </label>
              <input id="nl" type="email" placeholder="name@email.com" />
              <button type="button" className="f-btn" style={{ border: "0", cursor: "pointer", fontFamily: "inherit" }}>
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default memo(Home);
