import { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })
  const [status, setStatus] = useState('')

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('Sending...')
    // Replace this with your real backend / email API call
    setTimeout(() => {
      setStatus('Thank you! We will get back to you soon.')
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
    }, 1000)
  }

  return (
    <main>
      <section className="page-hero py-5 bg-light">
        <div className="container py-4">
          <div className="row">
            <div className="col-lg-8 mx-auto text-center">
              <span className="hero-subtitle text-uppercase" data-aos="fade-up">
                Get In Touch
              </span>
              <h1 className="hero-title mb-3" data-aos="fade-up" data-aos-delay="100">
                Contact NovaCare RCM Solution
              </h1>
              <p className="hero-description" data-aos="fade-up" data-aos-delay="200">
                Have questions about our services? Reach out to our team for a
                free consultation and billing audit.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="row g-5">
            {/* Contact Info */}
            <div className="col-lg-5" data-aos="fade-right">
              <h2 className="mb-4">Let's Talk</h2>
              <p className="mb-4">
                We're here to help you optimize your revenue cycle. Get in touch
                with us through any of the channels below.
              </p>

              <div className="quick-contact">
                <a className="d-flex mb-3" href="tel:+16462309642">
                  <i className="bi bi-telephone-fill me-3 fs-5"></i>
                  <span>+1 (646)-230-9642</span>
                </a>

                <a className="d-flex mb-3" href="tel:+16395262675">
                  <i className="bi bi-telephone-fill me-3 fs-5"></i>
                  <span>+1 (639)-526-2675</span>
                </a>

                <a className="d-flex mb-3" href="mailto:NovaCareRCM@outlook.com">
                  <i className="bi bi-envelope-fill me-3 fs-5"></i>
                  <span>NovaCareRCM@outlook.com</span>
                </a>

                <p className="d-flex mb-3">
                  <i className="bi bi-geo-alt-fill me-3 fs-5"></i>
                  <span>8E, 65th St, New York 10065</span>
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="col-lg-7" data-aos="fade-left">
              <div className="p-4 p-md-5 rounded-4 shadow-sm bg-white">
                <h3 className="mb-4">Send Us a Message</h3>

                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      className="form-control"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Email *</label>
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      className="form-control"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Subject</label>
                    <input
                      type="text"
                      name="subject"
                      className="form-control"
                      value={formData.subject}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label">Message *</label>
                    <textarea
                      name="message"
                      rows="5"
                      className="form-control"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>

                  <div className="col-12">
                    <button
                      type="button"
                      onClick={handleSubmit}
                      className="btn btn-primary btn-lg px-4"
                    >
                      Send Message
                    </button>
                  </div>

                  {status && (
                    <div className="col-12">
                      <p className="text-success mb-0">{status}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Contact
