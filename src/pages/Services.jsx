import { Link } from 'react-router-dom'

const Services = () => {
  const services = [
    {
      icon: 'bi-file-medical',
      title: 'Medical Billing & Coding',
      desc: 'Accurate coding and billing to maximize reimbursements and minimize errors.'
    },
    {
      icon: 'bi-clipboard-check',
      title: 'Eligibility Verification',
      desc: 'Real-time insurance eligibility checks to prevent claim rejections.'
    },
    {
      icon: 'bi-send-check',
      title: 'Claim Submission',
      desc: 'Fast, clean claim submission with high first-pass acceptance rates.'
    },
    {
      icon: 'bi-shield-exclamation',
      title: 'Denial Management',
      desc: 'Proactive denial analysis and appeals to recover lost revenue.'
    },
    {
      icon: 'bi-cash-coin',
      title: 'Payment Posting',
      desc: 'Accurate, timely payment posting and reconciliation for full transparency.'
    },
    {
      icon: 'bi-person-badge',
      title: 'Provider Credentialing',
      desc: 'End-to-end credentialing and enrollment with all major payers.'
    },
    {
      icon: 'bi-graph-up',
      title: 'Revenue Cycle Reporting',
      desc: 'Detailed analytics and KPIs to optimize your financial performance.'
    },
    {
      icon: 'bi-headset',
      title: 'Patient Billing Support',
      desc: 'Professional patient statements and support for billing inquiries.'
    }
  ]

  return (
    <main>
      <section className="page-hero py-5 bg-light">
        <div className="container py-4">
          <div className="row">
            <div className="col-lg-8 mx-auto text-center">
              <span className="hero-subtitle text-uppercase" data-aos="fade-up">
                Our Services
              </span>
              <h1 className="hero-title mb-3" data-aos="fade-up" data-aos-delay="100">
                Complete Revenue Cycle Management
              </h1>
              <p className="hero-description" data-aos="fade-up" data-aos-delay="200">
                From eligibility verification to denial management, we cover every
                step of your revenue cycle so you can focus on what matters most:
                patient care.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="row g-4">
            {services.map((service, idx) => (
              <div
                className="col-md-6 col-lg-3"
                key={idx}
                data-aos="fade-up"
                data-aos-delay={idx * 100}
              >
                <div className="commitment-card h-100 text-center">
                  <div className="icon mb-3">
                    <i className={`bi ${service.icon}`}></i>
                  </div>
                  <h5>{service.title}</h5>
                  <p>{service.desc}</p>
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
                <h2 className="mb-3">Ready to Optimize Your Revenue Cycle?</h2>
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

export default Services
