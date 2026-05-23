import { Link } from 'react-router-dom'

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: 'bi-person-check',
      title: 'Certified Billing Experts',
      desc: 'Experienced medical billing professionals dedicated to improving accuracy, compliance, and reimbursement rates.'
    },
    {
      icon: 'bi-graph-up',
      title: 'Revenue Performance Reporting',
      desc: 'Detailed reporting and insights to track collections, identify issues, and optimize your revenue cycle performance.'
    },
    {
      icon: 'bi-headset',
      title: 'Dedicated Account Support',
      desc: 'Direct access to knowledgeable account managers for timely support, updates, and clear communication.'
    },
    {
      icon: 'bi-shield-lock',
      title: 'HIPAA-Compliant Security',
      desc: 'Secure systems and strict compliance standards to protect patient data and ensure regulatory adherence.'
    },
    {
      icon: 'bi-cash-stack',
      title: 'Higher Collections',
      desc: 'Proven strategies to increase your collection rates and reduce A/R days for stronger cash flow.'
    },
    {
      icon: 'bi-clock-history',
      title: '24/7 Availability',
      desc: 'Round-the-clock support to keep your revenue cycle running smoothly without interruptions.'
    }
  ]

  return (
    <main>
      <section className="page-hero py-5 bg-light">
        <div className="container py-4">
          <div className="row">
            <div className="col-lg-8 mx-auto text-center">
              <span className="hero-subtitle text-uppercase" data-aos="fade-up">
                Why Choose Us
              </span>
              <h1 className="hero-title mb-3" data-aos="fade-up" data-aos-delay="100">
                The NovaCare Advantage
              </h1>
              <p className="hero-description" data-aos="fade-up" data-aos-delay="200">
                Discover why healthcare providers across the country trust NovaCare
                RCM Solution to manage their revenue cycle with precision and care.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="row g-4">
            {reasons.map((item, idx) => (
              <div
                className="col-md-6 col-lg-4"
                key={idx}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 100}
              >
                <div className="commitment-card h-100 text-center">
                  <div className="icon mb-3">
                    <i className={`bi ${item.icon}`}></i>
                  </div>
                  <h5>{item.title}</h5>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section cta__v1">
        <div className="container">
          <div className="row">
            <div className="col-lg-10 mx-auto">
              <div className="cta-box text-center" data-aos="fade-up">
                <h2 className="mb-3">Experience the Difference</h2>
                <p className="mb-4">
                  Schedule a free consultation and billing audit today.
                </p>
                <div className="cta-actions d-flex flex-column flex-md-row justify-content-center gap-3">
                  <Link to="/contact" className="btn btn-primary btn-lg">
                    Request Free Billing Audit
                  </Link>
                  <a href="tel:+16462309642" className="btn btn-secondary btn-lg">
                    <i className="bi bi-telephone me-2"></i> +1 (646)-230-9642
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default WhyChooseUs
