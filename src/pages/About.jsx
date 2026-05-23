import { Link } from 'react-router-dom'

const About = () => {
  return (
    <main>
      {/* Page Hero */}
      <section className="page-hero py-5 bg-light">
        <div className="container py-4">
          <div className="row">
            <div className="col-lg-8 mx-auto text-center">
              <span className="hero-subtitle text-uppercase" data-aos="fade-up">
                About Us
              </span>
              <h1 className="hero-title mb-3" data-aos="fade-up" data-aos-delay="100">
                Trusted Medical Billing Partner
              </h1>
              <p className="hero-description" data-aos="fade-up" data-aos-delay="200">
                NovaCare RCM Solution is committed to delivering reliable, compliant,
                and results-driven medical billing services for healthcare providers
                across the United States.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Content */}
      <section className="section">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6" data-aos="fade-right">
              <img
                src="/assets/images/img1.jpeg"
                alt="About NovaCare"
                className="img-fluid rounded-4"
              />
            </div>
            <div className="col-lg-6" data-aos="fade-left">
              <span className="hero-subtitle text-uppercase">Who We Are</span>
              <h2 className="mb-3">Driven by Excellence in RCM</h2>
              <p className="mb-3">
                NovaCare RCM Solution delivers reliable, compliant, and
                results-driven medical billing services designed to maximize
                reimbursements, reduce claim denials, and streamline your revenue
                cycle.
              </p>
              <p className="mb-4">
                Our experienced team allows healthcare providers to focus on
                patient care while we handle the financial performance with
                precision and transparency.
              </p>
              <Link to="/contact" className="btn btn-primary rounded-pill px-4">
                Get In Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="section commitment__v1">
        <div className="container">
          <div className="row mb-5">
            <div className="col-lg-7 mx-auto text-center">
              <span className="subtitle text-uppercase mb-3" data-aos="fade-up">
                Our Values
              </span>
              <h2 className="mb-3" data-aos="fade-up" data-aos-delay="100">
                Built on Trust &amp; Excellence
              </h2>
            </div>
          </div>

          <div className="row g-4">
            <div className="col-md-4" data-aos="fade-up">
              <div className="commitment-card h-100 text-center">
                <div className="icon mb-3">
                  <i className="bi bi-shield-check"></i>
                </div>
                <h5>Integrity First</h5>
                <p>
                  We operate with complete transparency and honesty in every
                  transaction and client interaction.
                </p>
              </div>
            </div>

            <div className="col-md-4" data-aos="fade-up" data-aos-delay="100">
              <div className="commitment-card h-100 text-center">
                <div className="icon mb-3">
                  <i className="bi bi-graph-up-arrow"></i>
                </div>
                <h5>Results-Driven</h5>
                <p>
                  Your success is our success. We're committed to maximizing your
                  revenue and minimizing denials.
                </p>
              </div>
            </div>

            <div className="col-md-4" data-aos="fade-up" data-aos-delay="200">
              <div className="commitment-card h-100 text-center">
                <div className="icon mb-3">
                  <i className="bi bi-people"></i>
                </div>
                <h5>Partnership Approach</h5>
                <p>
                  We don't just process claims—we become an extension of your
                  team, invested in your long-term growth.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default About
