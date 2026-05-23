import { Link } from 'react-router-dom'

const Specialties = () => {
  const specialties = [
    { icon: 'bi-heart-pulse', name: 'Cardiology' },
    { icon: 'bi-bandaid', name: 'Dermatology' },
    { icon: 'bi-person-arms-up', name: 'Orthopedics' },
    { icon: 'bi-eye', name: 'Ophthalmology' },
    { icon: 'bi-brain', name: 'Neurology' },
    { icon: 'bi-lungs', name: 'Pulmonology' },
    { icon: 'bi-gender-female', name: 'OB/GYN' },
    { icon: 'bi-emoji-smile', name: 'Pediatrics' },
    { icon: 'bi-prescription2', name: 'Internal Medicine' },
    { icon: 'bi-hospital', name: 'Family Practice' },
    { icon: 'bi-clipboard-pulse', name: 'Gastroenterology' },
    { icon: 'bi-activity', name: 'Urology' },
    { icon: 'bi-droplet', name: 'Nephrology' },
    { icon: 'bi-thermometer-half', name: 'Endocrinology' },
    { icon: 'bi-shield-plus', name: 'Mental Health' },
    { icon: 'bi-truck', name: 'Emergency Medicine' }
  ]

  return (
    <main>
      <section className="page-hero py-5 bg-light">
        <div className="container py-4">
          <div className="row">
            <div className="col-lg-8 mx-auto text-center">
              <span className="hero-subtitle text-uppercase" data-aos="fade-up">
                Specialties We Serve
              </span>
              <h1 className="hero-title mb-3" data-aos="fade-up" data-aos-delay="100">
                Expert Billing Across All Medical Specialties
              </h1>
              <p className="hero-description" data-aos="fade-up" data-aos-delay="200">
                Our team has deep experience across a wide range of medical
                specialties, ensuring accurate coding and maximum reimbursement
                for your practice.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="row g-4">
            {specialties.map((item, idx) => (
              <div
                className="col-6 col-md-4 col-lg-3"
                key={idx}
                data-aos="fade-up"
                data-aos-delay={(idx % 4) * 100}
              >
                <div className="commitment-card h-100 text-center">
                  <div className="icon mb-3">
                    <i className={`bi ${item.icon}`}></i>
                  </div>
                  <h5 className="mb-0">{item.name}</h5>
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
                <h2 className="mb-3">Don't See Your Specialty?</h2>
                <p className="mb-4">
                  We work with practices of all types and sizes. Contact us to
                  learn how we can support your specific needs.
                </p>
                <div className="cta-actions d-flex flex-column flex-md-row justify-content-center gap-3">
                  <Link to="/contact" className="btn btn-primary btn-lg">
                    Contact Us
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

export default Specialties
