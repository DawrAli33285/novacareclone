import { Link } from 'react-router-dom'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer pt-5 pb-5">
      <div className="container">
        <div className="row justify-content-between mb-5 g-xl-5">
          {/* About */}
          <div className="col-md-4 mb-5 mb-lg-0">
            <img
              src="/assets/images/logo.svg"
              alt="NovaCare RCM Solution"
              height="40"
              className="mb-3"
            />
            <p className="mb-4">
              Comprehensive medical billing and revenue cycle management services
              for healthcare providers across all specialties.
            </p>
          </div>

          {/* Links */}
          <div className="col-md-7">
            <div className="row g-2">
              {/* Quick Links */}
              <div className="col-md-6 col-lg-4 mb-4 mb-lg-0">
                <h3 className="mb-3">Quick Links</h3>
                <ul className="list-unstyled">
                  <li><Link to="/">Home</Link></li>
                  <li><Link to="/about">About Us</Link></li>
                  <li><Link to="/services">Services</Link></li>
                  <li><Link to="/specialties">Specialties</Link></li>
                  <li><Link to="/why-choose-us">Why Choose Us</Link></li>
                  <li><Link to="/contact">Contact</Link></li>
                </ul>
              </div>

              {/* Our Services */}
              <div className="col-md-6 col-lg-4 mb-4 mb-lg-0">
                <h3 className="mb-3">Our Services</h3>
                <ul className="list-unstyled">
                  <li>Medical Billing &amp; Coding</li>
                  <li>Eligibility Verification</li>
                  <li>Claim Submission</li>
                  <li>Denial Management</li>
                  <li>Payment Posting</li>
                  <li>Provider Credentialing</li>
                </ul>
              </div>

              {/* Contact */}
              <div className="col-md-6 col-lg-4 mb-4 mb-lg-0 quick-contact">
                <h3 className="mb-3">Contact Us</h3>

                <a className="d-flex mb-2" href="tel:+16462309642">
                  <i className="bi bi-telephone-fill me-3"></i>
                  <span>+1 (646)-230-9642</span>
                </a>

                <a className="d-flex mb-3" href="tel:+16395262675">
                  <i className="bi bi-telephone-fill me-3"></i>
                  <span>+1 (639)-526-2675</span>
                </a>

                <a className="d-flex mb-3" href="mailto:NovaCareRCM@outlook.com">
                  <i className="bi bi-envelope-fill me-3"></i>
                  <span>NovaCareRCM@outlook.com</span>
                </a>

                <p className="d-flex mb-3">
                  <i className="bi bi-geo-alt-fill me-3"></i>
                  <span>8E, 65th St, New york 10065</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="row credits pt-3 align-items-center">
          <div className="col-xl-8 text-center text-xl-start mb-3 mb-xl-0">
            © {currentYear} NovaCare RCM Solutions. All rights reserved.
          </div>

          <div className="col-xl-4 d-flex justify-content-center justify-content-xl-end gap-3">
            <span className="badge bg-success">HIPAA Compliant</span>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
