import { Link } from 'react-router-dom'

const keyValues = [
  'Accuracy & Compliance',
  'HIPAA-Secure Processes',
  'Revenue Optimization',
  'Dedicated Client Support',
  'Transparency & Accountability',
]

const values = [
  { icon: 'bi-bullseye',         title: 'Accuracy',    desc: 'We maintain a 98% clean claim rate through meticulous attention to detail and rigorous quality control.' },
  { icon: 'bi-shield-lock',      title: 'Compliance',  desc: 'Full HIPAA compliance with secure data handling and regular security audits.' },
  { icon: 'bi-people',           title: 'Partnership', desc: 'We work as an extension of your team, with dedicated account managers for personalized service.' },
  { icon: 'bi-lightning-charge', title: 'Efficiency',  desc: 'Streamlined processes and advanced technology to maximize your revenue cycle performance.' },
]

const journey = [
  { year: '2008', title: 'Founded',            desc: 'Started with a vision to revolutionize medical billing.' },
  { year: '2012', title: '500+ Clients',       desc: 'Expanded to serve healthcare providers nationwide.' },
  { year: '2018', title: 'Technology Upgrade', desc: 'Invested in cutting-edge RCM technology.' },
  { year: '2024', title: 'Industry Leader',    desc: 'Recognized as a top medical billing company.' },
  { year: '2025', title: 'Global Expansion',   desc: 'Scaling operations globally with advanced automation, AI-driven analytics, and enhanced compliance standards.' },
]

const stats = [
  { value: '98%',  label: 'Clean Claim Rate' },
  { value: '500+', label: 'Providers Served' },
  { value: '15+',  label: 'Years Experience' },
  { value: '24/7', label: 'Support Available' },
]

const About = () => {
  return (
    <main>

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

  
      <section className="section about__v1" id="about">
        <div className="container">
          <div className="row align-items-stretch gy-5">

         
            <div className="col-lg-7" data-aos="fade-up">
              <span className="section-tag">About Us</span>
              <h1 className="mt-3 mb-4">Nova Care RCM Solutions</h1>
              <p className="lead text-muted">
                A premier financial management firm specializing in Revenue Cycle Management (RCM)
                and diversified billing services.
              </p>
              <p>
                <strong>We bridge the gap between service delivery and financial realization.</strong>
              </p>
              <p>
                By leveraging industry-compliant processes and advanced billing methodologies, we
                ensure our clients—ranging from healthcare providers to municipal contractors—maximize
                their cash flow, minimize denials, and maintain impeccable financial records.
              </p>

              <h5 className="mt-4 mb-3">Key Values and Vision</h5>
              <ul className="list-unstyled key-values">
                {keyValues.map((v, i) => (
                  <li key={i} className="d-flex align-items-start mb-2">
                    <i className="bi bi-check-circle-fill text-primary me-2 mt-1"></i>
                    <span>{v}</span>
                  </li>
                ))}
              </ul>

              <div className="d-flex flex-wrap gap-3 mt-5" data-aos="fade-up" data-aos-delay="300">
                <Link className="btn btn-hero-primary" to="/contact">
                  Get a Free Consultation
                </Link>
                <Link className="btn btn-hero-outline" to="/services">
                  Our Services
                  <i className="bi bi-arrow-right ms-2"></i>
                </Link>
              </div>
            </div>

      
            <div className="col-lg-5" data-aos="fade-left" data-aos-delay="150">

             
              <div
                className="mission-card p-4 p-lg-5 rounded-4 mb-4"
                style={{
                  background: 'linear-gradient(135deg, #0a1628 0%, #0d2341 100%)',
                  color: '#fff',
                  border: 'none',
                }}
              >
                <div
                  className="mission-icon mb-3"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 56, height: 56,
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.12)',
                    color: '#fff',
                    fontSize: 24,
                  }}
                >
                  <i className="bi bi-bullseye"></i>
                </div>
                <h3 className="mb-3" style={{ color: '#fff', fontWeight: 700 }}>Mission Statement</h3>
                <p className="mb-0" style={{ color: 'rgba(255,255,255,0.8)', lineHeight: 1.75 }}>
                  To deliver precision-driven billing and revenue management solutions that empower
                  organizations to focus on their core operations while we ensure their financial
                  stability through accuracy, transparency, and compliance.
                </p>
              </div>

              <div className="about-image-card rounded-4 overflow-hidden" data-aos="fade-up" data-aos-delay="250">
                <img
                  src="https://www.novacarercmsolution.com/assets/images/img2.jpeg"
                  alt="Nova Care RCM team at work"
                  className="img-fluid w-100"
                  loading="lazy"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="section features__v2" id="values">
        <div className="container">
          <div className="section-header text-center mb-5">
            <span className="section-tag" data-aos="fade-up">Our Values</span>
            <h2 data-aos="fade-up" data-aos-delay="100">What Sets Us Apart</h2>
            <p className="section-subtitle" data-aos="fade-up" data-aos-delay="200">
              Built on a foundation of integrity, precision, and care — everything we do is
              designed to protect your practice's financial health.
            </p>
          </div>
          <div className="row g-4">
            {values.map((v, i) => (
              <div className="col-md-6 col-lg-3" key={i} data-aos="fade-up" data-aos-delay={i * 100}>
                <div className="feature-card h-100">
                  <div className="feature-icon">
                    <i className={`bi ${v.icon}`}></i>
                  </div>
                  <h4>{v.title}</h4>
                  <p>{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section commitment__v1">
        <div className="container">
          <div className="row mb-5">
            <div className="col-lg-6 mx-auto text-center">
              <span className="section-tag" data-aos="fade-up">Why NovaCare</span>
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
              { icon: 'bi-shield-check',   title: 'Integrity First',      desc: 'Complete transparency and honesty in every transaction and client interaction.' },
              { icon: 'bi-graph-up-arrow', title: 'Results-Driven',       desc: "Your success is our success. We're committed to maximizing revenue and minimizing denials." },
              { icon: 'bi-people',         title: 'Partnership Approach', desc: "We become an extension of your team, invested in your long-term growth." },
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

    
      <section
        className="section journey__v1"
        style={{ background: '#f8fafc' }}
      >
        <div className="container">
          <div className="section-header text-center mb-5">
            <span className="section-tag" data-aos="fade-up">Our Journey</span>
            <h2 data-aos="fade-up" data-aos-delay="100">15+ Years of Excellence</h2>
            <p className="section-subtitle" data-aos="fade-up" data-aos-delay="200">
              From a single vision to serving 500+ healthcare providers — here's how
              NovaCare became a trusted name in medical billing.
            </p>
          </div>

          <div style={{ position: 'relative', maxWidth: 800, margin: '0 auto' }}>

         
            <div style={{
              position: 'absolute',
              left: '50%',
              top: 0, bottom: 0,
              width: 2,
              background: 'linear-gradient(180deg, #0a1628, #1a3a5c)',
              transform: 'translateX(-50%)',
              borderRadius: 2,
            }} />

            {journey.map((j, i) => {
              const isLeft = i % 2 === 0
              return (
                <div
                  key={i}
                  className="d-flex align-items-center mb-4"
                  data-aos={isLeft ? 'fade-right' : 'fade-left'}
                  data-aos-delay={i * 100}
                  style={{
                    flexDirection: isLeft ? 'row' : 'row-reverse',
                    position: 'relative',
                  }}
                >
            
                  <div style={{
                    width: 'calc(50% - 32px)',
                    background: '#fff',
                    border: '1px solid #e2e8f0',
                    borderRadius: 16,
                    padding: '24px 28px',
                    boxShadow: '0 2px 16px rgba(0,0,0,0.07)',
                  }}>
                
                    <span style={{
                      display: 'inline-block',
                      background: '#0a1628',
                      color: '#fff',
                      borderRadius: 50,
                      padding: '4px 14px',
                      fontSize: 13,
                      fontWeight: 700,
                      marginBottom: 10,
                      letterSpacing: 0.5,
                    }}>
                      {j.year}
                    </span>
                    <h5 style={{ fontWeight: 700, color: '#1a2332', marginBottom: 6 }}>{j.title}</h5>
                    <p style={{ color: '#6b7a8d', fontSize: 14, lineHeight: 1.65, margin: 0 }}>{j.desc}</p>
                  </div>

             
                  <div style={{
                    position: 'absolute',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: 18, height: 18,
                    borderRadius: '50%',
                    background: '#0a1628',
                    border: '3px solid #fff',
                    boxShadow: '0 0 0 3px #0a1628',
                    zIndex: 1,
                    flexShrink: 0,
                  }} />
                </div>
              )
            })}
          </div>
        </div>
      </section>

    
      <section className="section features__v2">
        <div className="container">
          <div className="section-header text-center mb-5">
            <span className="section-tag" data-aos="fade-up">Trusted Nationwide</span>
            <h2 data-aos="fade-up" data-aos-delay="100">Providers Who Trust NovaCare</h2>
          </div>
          <div className="d-flex justify-content-center" data-aos="fade-up" data-aos-delay="200">
            <div className="hero-trust">
              <div className="trust-avatars">
                {['A','B','C','D'].map((l, i) => (
                  <span key={i} className="avatar-circle">{l}</span>
                ))}
              </div>
              <p className="trust-text">
                Trusted by <strong>500+ healthcare providers</strong> across the USA
              </p>
            </div>
          </div>
        </div>
      </section>

     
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
  )
}

export default About