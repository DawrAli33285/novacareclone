import React, { useState } from "react";
import { Link } from "react-router-dom";

/* ------------------------------------------------------------------ */
/* FAQ Data                                                            */
/* ------------------------------------------------------------------ */

const FAQS = [
  {
    id: "faq1",
    q: "How long does it take to get started?",
    a: "We can typically have your practice up and running within 2-4 weeks, depending on the complexity of your operations and existing systems.",
  },
  {
    id: "faq2",
    q: "Do you require long-term contracts?",
    a: "No, we don't require long-term contracts. We earn your business every day through exceptional service and results.",
  },
  {
    id: "faq3",
    q: "How do you charge for your services?",
    a: "Our pricing is transparent and typically based on a percentage of collections. Contact us for a customized quote for your practice.",
  },
  {
    id: "faq4",
    q: "Can you work with my current practice management system?",
    a: "Yes, we integrate with most major practice management and EHR systems. Our team handles the integration seamlessly.",
  },
];

const CONTACT_INFO = [
  { icon: "bi-telephone", label: "Phone",   value: "+1 (646)-230-9642",       href: "tel:+16462309642" },
  { icon: "bi-send",      label: "Email",   value: "NovaCareRCM@outlook.com", href: "mailto:NovaCareRCM@outlook.com" },
  { icon: "bi-geo-alt",   label: "Address", value: "8E, 65th St, New York 10065", href: null },
];

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function ContactPage() {
  const [form, setForm]     = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [openFaq, setOpenFaq] = useState("faq1");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      await new Promise((res) => setTimeout(res, 1200));
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
     
      <section
        className="services-hero-dark"
        style={{ background: "linear-gradient(135deg, #0a1628 0%, #0d2341 50%, #0a1f3d 100%)", padding: "100px 0 80px" }}
      >
        <div className="container text-center">

          <span
            className="hero-badge"
            data-aos="fade-down"
            style={{
              display: "inline-flex", alignItems: "center", gap: 6,
              background: "rgba(255,255,255,0.12)", color: "#fff",
              border: "1px solid rgba(255,255,255,0.25)", borderRadius: 50,
              padding: "8px 20px", fontSize: 13, fontWeight: 500, marginBottom: 20,
            }}
          >
            <i className="bi bi-shield-check me-1"></i> Free Consultation
          </span>

     
          <h1
            className="hero-title mt-3"
            data-aos="fade-up"
            data-aos-delay="100"
            style={{ color: "#fff" }}
          >
            Get in Touch with <br />
            <em>NovaCare RCM</em>
          </h1>

          <p
            data-aos="fade-up"
            data-aos-delay="200"
            style={{
              color: "rgba(255,255,255,0.75)", maxWidth: 580,
              margin: "20px auto 36px", fontSize: 17, lineHeight: 1.75,
            }}
          >
            Ready to optimize your revenue cycle? Schedule a free consultation
            and billing audit today. Our team is here to help.
          </p>

          <div className="d-flex flex-wrap gap-3 justify-content-center" data-aos="fade-up" data-aos-delay="300">
      
            <a
              href="#contact"
              style={{
                background: "#fff", color: "#0a1628", fontWeight: 700,
                borderRadius: 50, padding: "13px 32px", fontSize: 15,
                textDecoration: "none", display: "inline-block",
                boxShadow: "0 4px 16px rgba(0,0,0,0.2)", transition: "transform 0.2s",
              }}
            >
              Send Us a Message
            </a>
            <a
              href="tel:+16462309642"
              style={{
                background: "transparent", color: "#fff", fontWeight: 600,
                borderRadius: 50, padding: "13px 32px", fontSize: 15,
                textDecoration: "none", display: "inline-block",
                border: "2px solid rgba(255,255,255,0.5)", transition: "border-color 0.2s",
              }}
            >
              <i className="bi bi-telephone me-2"></i>Call Us Now
            </a>
          </div>

        </div>
      </section>

      <section className="section contact__v2" id="contact">
        <div className="container">

          <div className="section-header text-center mb-5">
            <span className="section-tag" data-aos="fade-up">Contact</span>
            <h2 data-aos="fade-up" data-aos-delay="100">Contact Us</h2>
            <p className="section-subtitle" data-aos="fade-up" data-aos-delay="200">
              Ready to optimize your revenue cycle? Reach out to our team
              for a free consultation and billing audit.
            </p>
          </div>

          <div className="row gy-5 align-items-start">

            
            <div className="col-md-5">
              <div className="d-flex flex-column gap-4">
                {CONTACT_INFO.map((item, i) => (
                  <div
                    key={i}
                    className="d-flex align-items-start gap-3"
                    data-aos="fade-up"
                    data-aos-delay={i * 100}
                  >
                   
                    <div
                      className="feature-icon"
                      style={{
                        width: 54, height: 54, borderRadius: "50%",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        flexShrink: 0, fontSize: 22,
                      }}
                    >
                      <i className={`bi ${item.icon}`}></i>
                    </div>
                    <span style={{ paddingTop: 6 }}>
                      <span className="d-block text-muted" style={{ fontSize: 13, marginBottom: 4 }}>
                        {item.label}
                      </span>
                      {item.href ? (
                        <a
                          href={item.href}
                          style={{ color: "#1a2332", fontWeight: 600, fontSize: 16, textDecoration: "none" }}
                        >
                          {item.value}
                        </a>
                      ) : (
                        <strong style={{ color: "#1a2332", fontSize: 16 }}>{item.value}</strong>
                      )}
                    </span>
                  </div>
                ))}

                
                <div className="hero-trust mt-3" data-aos="fade-up" data-aos-delay="400">
                  <div className="trust-avatars">
                    {["A","B","C","D"].map((l, i) => (
                      <span key={i} className="avatar-circle">{l}</span>
                    ))}
                  </div>
                  <p className="trust-text">
                    Trusted by <strong>500+ healthcare providers</strong> across the USA
                  </p>
                </div>
              </div>
            </div>

         
            <div className="col-md-7">
              <div
                className="form-wrapper"
                data-aos="fade-up"
                data-aos-delay="200"
                style={{
                  background: "#f4f7fb",
                  borderRadius: 20,
                  padding: "36px 32px",
                  border: "1px solid #e2e8f0",
                }}
              >
                <form id="contactForm" onSubmit={handleSubmit}>

                  <div className="mb-3">
                    <label className="mb-2 fw-semibold" htmlFor="name" style={{ fontSize: 14, color: "#374151" }}>Name</label>
                    <input
                      className="form-control"
                      id="name" type="text" name="name"
                      value={form.name} onChange={handleChange} required
                      style={{ borderRadius: 10, border: "1px solid #d0daea", padding: "11px 14px" }}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="mb-2 fw-semibold" htmlFor="email" style={{ fontSize: 14, color: "#374151" }}>Email</label>
                    <input
                      className="form-control"
                      id="email" type="email" name="email"
                      value={form.email} onChange={handleChange} required
                      style={{ borderRadius: 10, border: "1px solid #d0daea", padding: "11px 14px" }}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="mb-2 fw-semibold" htmlFor="subject" style={{ fontSize: 14, color: "#374151" }}>Subject</label>
                    <input
                      className="form-control"
                      id="subject" type="text" name="subject"
                      value={form.subject} onChange={handleChange}
                      style={{ borderRadius: 10, border: "1px solid #d0daea", padding: "11px 14px" }}
                    />
                  </div>

                  <div className="mb-4">
                    <label className="mb-2 fw-semibold" htmlFor="message" style={{ fontSize: 14, color: "#374151" }}>Message</label>
                    <textarea
                      className="form-control"
                      id="message" name="message" rows="5"
                      value={form.message} onChange={handleChange} required
                      style={{ borderRadius: 10, border: "1px solid #d0daea", padding: "11px 14px", resize: "vertical" }}
                    ></textarea>
                  </div>

          
                  <button
                    className="btn btn-hero-primary fw-semibold"
                    type="submit"
                    disabled={loading}
                  >
                    {loading ? (
                      <><span className="spinner-border spinner-border-sm me-2" role="status"></span>Sending…</>
                    ) : (
                      <>Send Message <i className="bi bi-send ms-2"></i></>
                    )}
                  </button>

                </form>

                {status === "success" && (
                  <div className="mt-3 alert alert-success" style={{ borderRadius: 10 }}>
                    ✓ Message sent successfully! We'll be in touch soon.
                  </div>
                )}
                {status === "error" && (
                  <div className="mt-3 alert alert-danger" style={{ borderRadius: 10 }}>
                    Message sending failed. Please try again later.
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="section commitment__v1 faq__v2" id="faq">
        <div className="container">

          <div className="section-header text-center mb-5">
            <span className="section-tag" data-aos="fade-up">FAQ</span>
            <h2 data-aos="fade-up" data-aos-delay="100">Frequently Asked Questions</h2>
            <p className="section-subtitle" data-aos="fade-up" data-aos-delay="200">
              Find answers to the most common questions about our medical billing
              and RCM services.
            </p>
          </div>

          <div className="row">
            <div className="col-md-8 mx-auto" data-aos="fade-up" data-aos-delay="200">
              <div
                style={{
                  background: "#fff",
                  borderRadius: 20,
                  overflow: "hidden",
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 2px 20px rgba(0,0,0,0.05)",
                }}
              >
                {FAQS.map((faq, i) => (
                  <div
                    key={faq.id}
                    style={{ borderBottom: i < FAQS.length - 1 ? "1px solid #e8edf5" : "none" }}
                  >
                    <button
                      onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                      style={{
                        width: "100%", textAlign: "left",
                        background: openFaq === faq.id ? "#f4f7fb" : "#fff",
                        border: "none", padding: "20px 24px",
                        fontWeight: 600, fontSize: 15, color: "#1a2332",
                        cursor: "pointer", display: "flex",
                        justifyContent: "space-between", alignItems: "center",
                        transition: "background 0.2s",
                      }}
                    >
                      {faq.q}
                     
                      <span
                        style={{
                          width: 28, height: 28, borderRadius: "50%",
                          background: openFaq === faq.id ? "#0a1628" : "#f4f7fb",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          flexShrink: 0, marginLeft: 12, transition: "background 0.2s",
                        }}
                      >
                        <i
                          className={`bi bi-chevron-${openFaq === faq.id ? "up" : "down"}`}
                          style={{ color: openFaq === faq.id ? "#fff" : "#6b7a8d", fontSize: 12 }}
                        ></i>
                      </span>
                    </button>
                    {openFaq === faq.id && (
                      <div style={{ padding: "4px 24px 20px", color: "#6b7a8d", lineHeight: 1.75, fontSize: 15 }}>
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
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

    </>
  );
}   