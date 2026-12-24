import { memo } from "react";
import usePage from "../lib/usePage";
import { Link } from "react-router-dom";

function Gallery() {
  const ref = usePage("gallery");
  return (
    <div ref={ref} data-page="gallery">
      <section className="ip-ban">
        <img className="ip-banimg" src="/images/women-group.jpg" alt="" />
        <div className="w">
          <span className="ip-ey" style={{ color: "var(--ban-acc)" }}>
            Gallery
          </span>
          <h1>Moments from the ground</h1>
          <p>Photos from our classes, distribution drives and community programmes.</p>
          <nav className="ip-crumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>›</span>
            <b>Gallery</b>
          </nav>
        </div>
      </section>
      <section className="ip-sec">
        <div className="w">
          <div className="ip-pills">
            <button type="button" className="ip-pill on" data-gal="all">
              All
            </button>
            <button type="button" className="ip-pill" data-gal="Education">
              Education
            </button>
            <button type="button" className="ip-pill" data-gal="Environment">
              Environment
            </button>
            <button type="button" className="ip-pill" data-gal="Women">
              Women
            </button>
            <button type="button" className="ip-pill" data-gal="Food">
              Food
            </button>
            <button type="button" className="ip-pill" data-gal="Volunteers">
              Volunteers
            </button>
          </div>
          <div className="ip-wall" style={{ marginTop: "32px" }}>
            <button type="button" className="ip-photo" data-gal-item="Education" data-title="Back to school">
              <img src="/images/schoolgirls.jpg" alt="Back to school" />
              <span>
                <b>Back to school</b>Education
              </span>
            </button>
            <button type="button" className="ip-photo" data-gal-item="Environment" data-title="Plantation drive">
              <img src="/images/tree-plantation.jpg" alt="Plantation drive" />
              <span>
                <b>Plantation drive</b>Environment
              </span>
            </button>
            <button type="button" className="ip-photo" data-gal-item="Education" data-title="Open-air classroom">
              <img src="/images/outdoor-class.jpg" alt="Open-air classroom" />
              <span>
                <b>Open-air classroom</b>Education
              </span>
            </button>
            <button type="button" className="ip-photo" data-gal-item="Women" data-title="Self-help group meeting">
              <img src="/images/women-group.jpg" alt="Self-help group meeting" />
              <span>
                <b>Self-help group meeting</b>Women
              </span>
            </button>
            <button type="button" className="ip-photo" data-gal-item="Food" data-title="Ration distribution">
              <img src="/images/grain-hands.jpg" alt="Ration distribution" />
              <span>
                <b>Ration distribution</b>Food
              </span>
            </button>
            <button type="button" className="ip-photo" data-gal-item="Education" data-title="Reading together">
              <img src="/images/girls-reading.jpg" alt="Reading together" />
              <span>
                <b>Reading together</b>Education
              </span>
            </button>
            <button type="button" className="ip-photo" data-gal-item="Education" data-title="Village learning centre">
              <img src="/images/open-class.jpg" alt="Village learning centre" />
              <span>
                <b>Village learning centre</b>Education
              </span>
            </button>
            <button
              type="button"
              className="ip-photo"
              data-gal-item="Environment"
              data-title="A sapling for every home"
            >
              <img src="/images/sapling-hands.jpg" alt="A sapling for every home" />
              <span>
                <b>A sapling for every home</b>Environment
              </span>
            </button>
            <button type="button" className="ip-photo" data-gal-item="Volunteers" data-title="Volunteers at work">
              <img src="/images/volunteer-reading.jpg" alt="Volunteers at work" />
              <span>
                <b>Volunteers at work</b>Volunteers
              </span>
            </button>
            <button type="button" className="ip-photo" data-gal-item="Volunteers" data-title="Together for change">
              <img src="/images/unity-globe.jpg" alt="Together for change" />
              <span>
                <b>Together for change</b>Volunteers
              </span>
            </button>
          </div>
        </div>
      </section>
      <div className="ip-light" hidden>
        <button type="button" className="ip-x" aria-label="Close">
          ×
        </button>
        <img src="" alt="" />
        <p></p>
      </div>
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

export default memo(Gallery);
