import { memo } from "react";
import usePage from "../lib/usePage";
import { Link } from "react-router-dom";

function Campaigns() {
  const ref = usePage("campaigns");
  return (
    <div ref={ref} data-page="campaigns">
      <section className="ip-ban">
        <img className="ip-banimg" src="/images/grain-hands.jpg" alt="" />
        <div className="w">
          <span className="ip-ey" style={{ color: "var(--ban-acc)" }}>
            Campaigns
          </span>
          <h1>Choose a cause and start giving</h1>
          <p>Every campaign is verified, and every donation gets an 80G receipt.</p>
          <nav className="ip-crumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>›</span>
            <b>Campaigns</b>
          </nav>
        </div>
      </section>
      <section className="ip-sec">
        <div className="w">
          <div className="ip-pills">
            <button type="button" className="ip-pill on" data-cause="all">
              All
            </button>
            <button type="button" className="ip-pill" data-cause="Food">
              Food
            </button>
            <button type="button" className="ip-pill" data-cause="Education">
              Education
            </button>
            <button type="button" className="ip-pill" data-cause="Children">
              Children
            </button>
            <button type="button" className="ip-pill" data-cause="Environment">
              Environment
            </button>
            <button type="button" className="ip-pill" data-cause="Women">
              Women
            </button>
            <button type="button" className="ip-pill" data-cause="Disaster Relief">
              Disaster Relief
            </button>
          </div>
          <div className="ip-grid3 cp-list" style={{ marginTop: "32px" }}>
            <article className="ip-card ip-camp" data-cause-item="Food">
              <img src="/images/grain-hands.jpg" alt="Food and learning for children in need" />
              <div className="ip-pad">
                <div className="ip-tags">
                  <span className="ip-tag ip-tag-u">Urgent</span>
                  <span className="ip-tag">Food</span>
                  <span className="ip-tag">Tax benefit</span>
                </div>
                <h3>Food and learning for children in need</h3>
                <div className="ip-bar">
                  <i style={{ width: "60%" }}></i>
                </div>
                <div className="ip-meta">
                  <span>
                    <b>₹1,80,000</b> of ₹3,00,000
                  </span>
                  <span>60% funded</span>
                </div>
                <Link to="/campaigns" className="ip-btn">
                  Donate Now
                </Link>
              </div>
            </article>
            <article className="ip-card ip-camp" data-cause-item="Education">
              <img src="/images/outdoor-class.jpg" alt="Open-air classes for children who cannot reach a school" />
              <div className="ip-pad">
                <div className="ip-tags">
                  <span className="ip-tag ip-tag-u">Urgent</span>
                  <span className="ip-tag">Education</span>
                  <span className="ip-tag">Tax benefit</span>
                </div>
                <h3>Open-air classes for children who cannot reach a school</h3>
                <div className="ip-bar">
                  <i style={{ width: "35%" }}></i>
                </div>
                <div className="ip-meta">
                  <span>
                    <b>₹70,000</b> of ₹2,00,000
                  </span>
                  <span>35% funded</span>
                </div>
                <Link to="/campaigns" className="ip-btn">
                  Donate Now
                </Link>
              </div>
            </article>
            <article className="ip-card ip-camp" data-cause-item="Children">
              <img src="/images/schoolgirls.jpg" alt="Books and school kits for girls" />
              <div className="ip-pad">
                <div className="ip-tags">
                  <span className="ip-tag">Children</span>
                  <span className="ip-tag">Tax benefit</span>
                </div>
                <h3>Books and school kits for girls</h3>
                <div className="ip-bar">
                  <i style={{ width: "80%" }}></i>
                </div>
                <div className="ip-meta">
                  <span>
                    <b>₹96,000</b> of ₹1,20,000
                  </span>
                  <span>80% funded</span>
                </div>
                <Link to="/campaigns" className="ip-btn">
                  Donate Now
                </Link>
              </div>
            </article>
            <article className="ip-card ip-camp" data-cause-item="Environment">
              <img src="/images/tree-plantation.jpg" alt="Plant a tree with every child in our community" />
              <div className="ip-pad">
                <div className="ip-tags">
                  <span className="ip-tag">Environment</span>
                  <span className="ip-tag">Tax benefit</span>
                </div>
                <h3>Plant a tree with every child in our community</h3>
                <div className="ip-bar">
                  <i style={{ width: "45%" }}></i>
                </div>
                <div className="ip-meta">
                  <span>
                    <b>₹67,500</b> of ₹1,50,000
                  </span>
                  <span>45% funded</span>
                </div>
                <Link to="/campaigns" className="ip-btn">
                  Donate Now
                </Link>
              </div>
            </article>
            <article className="ip-card ip-camp" data-cause-item="Women">
              <img src="/images/women-group.jpg" alt="Savings groups that help women stand on their own" />
              <div className="ip-pad">
                <div className="ip-tags">
                  <span className="ip-tag">Women</span>
                  <span className="ip-tag">Tax benefit</span>
                </div>
                <h3>Savings groups that help women stand on their own</h3>
                <div className="ip-bar">
                  <i style={{ width: "25%" }}></i>
                </div>
                <div className="ip-meta">
                  <span>
                    <b>₹62,500</b> of ₹2,50,000
                  </span>
                  <span>25% funded</span>
                </div>
                <Link to="/campaigns" className="ip-btn">
                  Donate Now
                </Link>
              </div>
            </article>
            <article className="ip-card ip-camp" data-cause-item="Disaster Relief">
              <img src="/images/unity-globe.jpg" alt="Join hands for our community relief fund" />
              <div className="ip-pad">
                <div className="ip-tags">
                  <span className="ip-tag">Disaster Relief</span>
                  <span className="ip-tag">Tax benefit</span>
                </div>
                <h3>Join hands for our community relief fund</h3>
                <div className="ip-bar">
                  <i style={{ width: "55%" }}></i>
                </div>
                <div className="ip-meta">
                  <span>
                    <b>₹2,75,000</b> of ₹5,00,000
                  </span>
                  <span>55% funded</span>
                </div>
                <Link to="/campaigns" className="ip-btn">
                  Donate Now
                </Link>
              </div>
            </article>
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

export default memo(Campaigns);
