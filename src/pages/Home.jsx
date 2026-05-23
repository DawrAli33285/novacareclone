import { Link } from 'react-router-dom'
import TopCarousel from '../components/TopCarousel'

const stats = [
  { value: '98%', label: 'Clean Claim Rate' },
  { value: '30%', label: 'Revenue Increase' },
  { value: '72hr', label: 'Avg. Claim Turnaround' },
  { value: '500+', label: 'Providers Served' },
]

const features = [
  {
    icon: 'bi-person-check',
    title: 'Certified Billing Experts',
    desc: 'Experienced medical billing professionals dedicated to improving accuracy, compliance, and reimbursement rates.',
  },
  {
    icon: 'bi-graph-up',
    title: 'Revenue Performance Reporting',
    desc: 'Detailed reporting and insights to track collections, identify issues, and optimize your revenue cycle performance.',
  },
  {
    icon: 'bi-headset',
    title: 'Dedicated Account Support',
    desc: 'Direct access to knowledgeable account managers for timely support, updates, and clear communication.',
  },
  {
    icon: 'bi-shield-lock',
    title: 'HIPAA-Compliant Security',
    desc: 'Secure systems and strict compliance standards to protect patient data and ensure regulatory adherence.',
  },
]

const services = [
  { icon: 'bi-file-earmark-medical', title: 'Medical Billing & Coding', desc: 'Accurate coding and billing across all specialties to maximize reimbursements.' },
  { icon: 'bi-check2-circle', title: 'Eligibility Verification', desc: 'Real-time insurance verification before patient visits to reduce denials.' },
  { icon: 'bi-send-check', title: 'Claim Submission', desc: 'Clean claims submitted electronically within 24 hours of service.' },
  { icon: 'bi-arrow-counterclockwise', title: 'Denial Management', desc: 'Aggressive follow-up and appeals process to recover denied claims.' },
  { icon: 'bi-credit-card', title: 'Payment Posting', desc: 'Accurate and timely posting of all payments, adjustments, and denials.' },
  { icon: 'bi-award', title: 'Provider Credentialing', desc: 'Full credentialing and re-credentialing with all major payers.' },
]

const testimonials = [
  {
    name: 'Dr. Sarah Mitchell',
    role: 'Internal Medicine, New York',
    text: 'NovaCare transformed our billing process. Our collections increased by 35% in the first three months. I finally have time to focus on my patients.',
    rating: 5,
  },
  {
    name: 'Dr. James Thornton',
    role: 'Orthopedic Surgery, Texas',
    text: 'The denial rate dropped from 18% to under 3%. Their team is responsive, knowledgeable, and genuinely invested in our practice success.',
    rating: 5,
  },
  {
    name: 'Dr. Priya Sharma',
    role: 'Family Practice, California',
    text: 'Switching to NovaCare was the best business decision we made. The reporting dashboard gives us full transparency into every claim.',
    rating: 5,
  },
]

const Home = () => {
  return (
    <>
      <TopCarousel />

      <main>

        {/* ── STATS BAR ── */}
        <section className="stats-bar">
          <div className="container">
            <div className="row g-0">
              {stats.map((s, i) => (
                <div className="col-6 col-md-3" key={i}>
                  <div className="stat-item">
                    <span className="stat-value">{s.value}</span>
                    <span className="stat-label">{s.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── HERO ── */}
        <section className="hero__v6 section" id="home">
          <div className="container">
            <div className="row align-items-center gy-5">
              <div className="col-lg-6">
                <span className="hero-badge" data-aos="fade-up">
                  <i className="bi bi-shield-check me-2"></i>HIPAA Compliant &amp; Secure
                </span>
                <h1 className="hero-title mt-3 mb-4" data-aos="fade-up" data-aos-delay="100">
                  Comprehensive Medical Billing &amp; RCM Services for <em>All Specialties</em>
                </h1>
                <p className="hero-description mb-5" data-aos="fade-up" data-aos-delay="200">
                  Improve cash flow, reduce denials, and focus on patient care.
                  Our experts handle your entire revenue cycle with precision and transparency.
                </p>
                <div className="d-flex flex-wrap gap-3" data-aos="fade-up" data-aos-delay="300">
                  <Link className="btn btn-hero-primary" to="/contact">
                    Get Started Free
                  </Link>
                  <Link className="btn btn-hero-outline" to="/services">
                    Explore Services
                    <i className="bi bi-arrow-right ms-2"></i>
                  </Link>
                </div>
                <div className="hero-trust mt-5" data-aos="fade-up" data-aos-delay="400">
                  <div className="trust-avatars">
                    {['A','B','C','D'].map((l,i) => (
                      <span key={i} className="avatar-circle">{l}</span>
                    ))}
                  </div>
                  <p className="trust-text">Trusted by <strong>500+ healthcare providers</strong> across the USA</p>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="hero-img-wrap" data-aos="fade-left" data-aos-delay="200">
                  <div className="hero-img-badge">
                    <i className="bi bi-graph-up-arrow"></i>
                    <div>
                      <strong>+35%</strong>
                      <span>Avg. Revenue Boost</span>
                    </div>
                  </div>
                  <img
                    className="hero-main-img"
                    src="https://images.pexels.com/photos/6238096/pexels-photo-6238096.jpeg"
                    alt="Medical billing professionals"
                  />
                  <div className="hero-img-card">
                    <img
                      src="https://www.novacarercmsolution.com/assets/images/img3.jpeg"
                      alt="Healthcare team"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── WHY CHOOSE US ── */}
        <section className="section features__v2" id="features">
          <div className="container">
            <div className="section-header text-center mb-5">
              <span className="section-tag" data-aos="fade-up">Why NovaCare</span>
              <h2 data-aos="fade-up" data-aos-delay="100">Built for Healthcare Providers</h2>
              <p className="section-subtitle" data-aos="fade-up" data-aos-delay="200">
                We deliver reliable, compliant, and results-driven medical billing
                so you can focus entirely on patient care.
              </p>
            </div>
            <div className="row g-4">
              {features.map((f, i) => (
                <div className="col-md-6 col-lg-3" key={i} data-aos="fade-up" data-aos-delay={i * 100}>
                  <div className="feature-card">
                    <div className="feature-icon">
                      <i className={`bi ${f.icon}`}></i>
                    </div>
                    <h4>{f.title}</h4>
                    <p>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SERVICES GRID ── */}
        <section className="section services-grid__v1">
          <div className="container">
            <div className="row align-items-center gy-5">
              <div className="col-lg-4">
                <span className="section-tag" data-aos="fade-up">Our Services</span>
                <h2 className="mt-3 mb-4" data-aos="fade-up" data-aos-delay="100">
                  Everything You Need in One Place
                </h2>
                <p className="text-muted mb-4" data-aos="fade-up" data-aos-delay="150">
                  From claim submission to denial management, we handle every
                  aspect of your revenue cycle with precision.
                </p>
                <Link to="/services" className="btn btn-hero-primary" data-aos="fade-up" data-aos-delay="200">
                  View All Services <i className="bi bi-arrow-right ms-2"></i>
                </Link>
              </div>
              <div className="col-lg-8">
                <div className="row g-3">
                  {services.map((s, i) => (
                    <div className="col-sm-6" key={i} data-aos="fade-up" data-aos-delay={i * 80}>
                      <div className="service-card">
                        <div className="service-icon">
                          <i className={`bi ${s.icon}`}></i>
                        </div>
                        <div>
                          <h5>{s.title}</h5>
                          <p>{s.desc}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── COMMITMENT ── */}
        <section className="section commitment__v1">
          <div className="container">
            <div className="row mb-5">
              <div className="col-lg-6 mx-auto text-center">
                <span className="section-tag" data-aos="fade-up">Our Commitment</span>
                <h2 className="mt-3 mb-3" data-aos="fade-up" data-aos-delay="100">
                  Built on Trust &amp; Excellence
                </h2>
                <p className="text-muted" data-aos="fade-up" data-aos-delay="200">
                  Driven by a passion to revolutionize medical billing with modern
                  technology and unwavering dedication to your success.
                </p>
              </div>
            </div>
            <div className="row g-4">
              {[
                { icon: 'bi-shield-check', title: 'Integrity First', desc: 'Complete transparency and honesty in every transaction and client interaction.' },
                { icon: 'bi-graph-up-arrow', title: 'Results-Driven', desc: "Your success is our success. We're committed to maximizing revenue and minimizing denials." },
                { icon: 'bi-people', title: 'Partnership Approach', desc: "We become an extension of your team, invested in your long-term growth." },
              ].map((c, i) => (
                <div className="col-md-4" key={i} data-aos="fade-up" data-aos-delay={i * 100}>
                  <div className="commitment-card h-100 text-center">
                    <div className="icon mb-4">
                      <i className={`bi ${c.icon}`}></i>
                    </div>
                    <h5>{c.title}</h5>
                    <p>{c.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── TESTIMONIALS ── */}
        <section className="section testimonials__v1">
          <div className="container">
            <div className="section-header text-center mb-5">
              <span className="section-tag" data-aos="fade-up">Client Stories</span>
              <h2 className="mt-3" data-aos="fade-up" data-aos-delay="100">What Providers Say About Us</h2>
            </div>
            <div className="row g-4">
              {testimonials.map((t, i) => (
                <div className="col-md-4" key={i} data-aos="fade-up" data-aos-delay={i * 100}>
                  <div className="testimonial-card h-100">
                    <div className="stars mb-3">
                      {Array(t.rating).fill(0).map((_, j) => (
                        <i key={j} className="bi bi-star-fill"></i>
                      ))}
                    </div>
                    <p className="testimonial-text">"{t.text}"</p>
                    <div className="testimonial-author mt-4">
                      <div className="author-avatar">{t.name.charAt(0)}</div>
                      <div>
                        <strong>{t.name}</strong>
                        <span>{t.role}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="section cta__v1">
          <div className="container">
            <div className="col-lg-10 mx-auto">
              <div className="cta-box" data-aos="fade-up">
                <div className="row align-items-center gy-4">
                  <div className="col-lg-8">
                    <span className="cta-tag">Free Consultation</span>
                    <h2 className="mt-3 mb-3">Ready to Optimize Your Revenue Cycle?</h2>
                    <p>
                      Schedule a free billing audit today and discover how NovaCare
                      can increase your revenue while reducing administrative burden.
                    </p>
                  </div>
                  <div className="col-lg-4 text-lg-end">
                    <div className="d-flex flex-column gap-3">
                      <Link to="/contact" className="btn btn-cta-white">
                        Request Free Audit
                      </Link>
                      <a href="tel:+16462309642" className="btn btn-cta-outline">
                        <i className="bi bi-telephone me-2"></i> +1 (646)-230-9642
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>
    </>
  )
}

export default Home