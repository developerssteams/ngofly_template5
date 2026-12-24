import { memo } from "react";
import usePage from "../lib/usePage";
import { Link } from "react-router-dom";

function Documents() {
  const ref = usePage("documents");
  return (
    <div ref={ref} data-page="documents">
      <section className="ip-ban">
        <img className="ip-banimg" src="/images/open-class.jpg" alt="" />
        <div className="w">
          <span className="ip-ey" style={{ color: "var(--ban-acc)" }}>
            Documents
          </span>
          <h1>Our certificates and reports</h1>
          <p>Everything a donor may want to check before giving.</p>
          <nav className="ip-crumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>›</span>
            <b>Documents</b>
          </nav>
        </div>
      </section>
      <section className="ip-sec">
        <div className="w">
          <div className="ip-grid3 dc-list">
            <div className="ip-card ip-doc">
              <span className="ip-num">01</span>
              <h3>Registration certificate</h3>
              <p>Certificate of incorporation of the foundation</p>
              <span className="ip-note">PDF document</span>
              <Link to="/documents" className="ip-btn ip-btn-o">
                View document
              </Link>
            </div>
            <div className="ip-card ip-doc">
              <span className="ip-num">02</span>
              <h3>12A certificate</h3>
              <p>Income tax exemption registration</p>
              <span className="ip-note">PDF document</span>
              <Link to="/documents" className="ip-btn ip-btn-o">
                View document
              </Link>
            </div>
            <div className="ip-card ip-doc">
              <span className="ip-num">03</span>
              <h3>80G certificate</h3>
              <p>Lets donors claim tax deduction</p>
              <span className="ip-note">PDF document</span>
              <Link to="/documents" className="ip-btn ip-btn-o">
                View document
              </Link>
            </div>
            <div className="ip-card ip-doc">
              <span className="ip-num">04</span>
              <h3>PAN card</h3>
              <p>Permanent Account Number of the foundation</p>
              <span className="ip-note">PDF document</span>
              <Link to="/documents" className="ip-btn ip-btn-o">
                View document
              </Link>
            </div>
            <div className="ip-card ip-doc">
              <span className="ip-num">05</span>
              <h3>CSR-1 registration</h3>
              <p>Eligibility to receive CSR funds</p>
              <span className="ip-note">PDF document</span>
              <Link to="/documents" className="ip-btn ip-btn-o">
                View document
              </Link>
            </div>
            <div className="ip-card ip-doc">
              <span className="ip-num">06</span>
              <h3>Annual report 2025-26</h3>
              <p>Activities and audited accounts for the year</p>
              <span className="ip-note">PDF document</span>
              <Link to="/documents" className="ip-btn ip-btn-o">
                View document
              </Link>
            </div>
          </div>
          <div
            className="ip-card dc-reg"
            style={{
              marginTop: "28px",
              display: "flex",
              flexWrap: "wrap",
              gap: "16px 40px",
              justifyContent: "space-between",
            }}
          >
            <div>
              <span className="ip-ey">Registration no.</span>
              <h3>XXXXXXXXXX</h3>
            </div>
            <div>
              <span className="ip-ey">80G number</span>
              <h3>XXXXXXXXXX</h3>
            </div>
            <div>
              <span className="ip-ey">12A number</span>
              <h3>XXXXXXXXXX</h3>
            </div>
            <div>
              <span className="ip-ey">PAN</span>
              <h3>XXXXX0000X</h3>
            </div>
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

export default memo(Documents);
