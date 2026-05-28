import React from "react";
import { Link } from "react-router-dom";

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const FEATURES = [
  { icon: "bi-award",           title: "Certified Professionals",     desc: "Our team includes CPC, CCS, and CPMA-certified billing experts with deep healthcare industry experience." },
  { icon: "bi-bar-chart-line",  title: "Transparent Reporting",       desc: "Real-time dashboards and detailed reports provide full visibility into collections, denials, and performance." },
  { icon: "bi-chat-dots",       title: "Responsive Communication",    desc: "Proactive updates and fast response times keep you informed at every stage of the revenue cycle." },
  { icon: "bi-shield-lock",     title: "Compliance Focused",          desc: "Full HIPAA compliance with strict security protocols to protect patient data and ensure regulatory adherence." },
  { icon: "bi-lightning-charge",title: "Technology Driven",           desc: "Advanced RCM tools and automation improve accuracy, speed, and overall billing efficiency." },
  { icon: "bi-bullseye",        title: "Goal-Oriented Results",       desc: "We focus on maximizing reimbursements, reducing denials, and strengthening long-term financial performance." },
];

const COMPARISON = [
  { feature: "Clean Claim Rate",          novacare: "98%",       others: "85–90%",     check: false },
  { feature: "Days in AR",                novacare: "< 30 days", others: "45–60 days", check: false },
  { feature: "Dedicated Account Manager", novacare: true,        others: "—",          check: true  },
  { feature: "24/7 Support",              novacare: true,        others: "—",          check: true  },
  { feature: "Real-time Reporting",       novacare: true,        others: "—",          check: true  },
  { feature: "All Specialties Supported", novacare: true,        others: "Limited",    check: true  },
  { feature: "No Long-term Contracts",    novacare: true,        others: "—",          check: true  },
];


export default function WhyChooseUsPage() {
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
            <i className="bi bi-shield-check me-1"></i> Why Partner With Us
          </span>

          
          <h1
            className="hero-title mt-3"
            data-aos="fade-up"
            data-aos-delay="100"
            style={{ color: "#fff" }}
          >
            The NovaCare RCM Solutions<br />
            <em>Difference</em>
          </h1>

          <p
            data-aos="fade-up"
            data-aos-delay="200"
            style={{
              color: "rgba(255,255,255,0.75)", maxWidth: 620,
              margin: "20px auto 36px", fontSize: 17, lineHeight: 1.75,
            }}
          >
            We're not just another billing company. We're your strategic partner
            in maximizing revenue and reducing administrative burden.
          </p>

          <div className="d-flex flex-wrap gap-3 justify-content-center" data-aos="fade-up" data-aos-delay="300">
            <Link
              to="/contact"
              style={{
                background: "#fff", color: "#0a1628", fontWeight: 700,
                borderRadius: 50, padding: "13px 32px", fontSize: 15,
                textDecoration: "none", display: "inline-block",
                boxShadow: "0 4px 16px rgba(0,0,0,0.2)", transition: "transform 0.2s",
              }}
            >
              Request a Free Consultation
            </Link>
            <Link
              to="/services"
              style={{
                background: "transparent", color: "#fff", fontWeight: 600,
                borderRadius: 50, padding: "13px 32px", fontSize: 15,
                textDecoration: "none", display: "inline-block",
                border: "2px solid rgba(255,255,255,0.5)", transition: "border-color 0.2s",
              }}
            >
              Our Services <i className="bi bi-arrow-right ms-2"></i>
            </Link>
          </div>

        </div>
      </section>

    
      <section className="section features__v2 why-choose__v1" id="why-choose">
        <div className="container">

          <div className="section-header text-center mb-5">
            <span className="section-tag" data-aos="fade-up">What Sets Us Apart</span>
            <h2 data-aos="fade-up" data-aos-delay="100">
              Six Reasons to Choose NovaCare RCM Solutions
            </h2>
            <p className="section-subtitle" data-aos="fade-up" data-aos-delay="200">
              We combine expertise, technology, and transparency to deliver
              measurable results for healthcare providers.
            </p>
          </div>

          <div className="row g-4">
            {FEATURES.map((f, i) => (
              <div key={i} className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay={i * 100}>
             
                <div className="feature-card h-100">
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

 
      <section className="section commitment__v1 pricing__v2" id="why-choose-us">
        <div className="container">

          <div className="section-header text-center mb-5">
            <span className="section-tag" data-aos="fade-up">The Choice Is Clear</span>
            <h2 data-aos="fade-up" data-aos-delay="100">
              NovaCare RCM Solutions vs. The Competition
            </h2>
            <p className="section-subtitle" data-aos="fade-up" data-aos-delay="200">
              See how NovaCare RCM outperforms traditional billing companies with
              better results, transparency, and provider-focused service.
            </p>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-10" data-aos="fade-up" data-aos-delay="300">
              <div
                style={{
                  background: "#fff", borderRadius: 20,
                  boxShadow: "0 4px 32px rgba(0,0,0,0.08)",
                  border: "1px solid #e2e8f0", overflow: "hidden",
                }}
              >
                <div className="table-responsive">
                  <table className="table align-middle mb-0">
                    <thead>
                      <tr style={{ background: "#f4f7fb", borderBottom: "2px solid #e8edf5" }}>
                        <th style={{ padding: "18px 24px", fontWeight: 700, color: "#1a2332", fontSize: 15 }}>
                          Feature
                        </th>
                        <th className="text-center" style={{ padding: "18px 24px", fontWeight: 700, fontSize: 15 }}>
                 
                          <span style={{
                            display: "inline-block",
                            background: "#0a1628", color: "#fff",
                            borderRadius: 8, padding: "5px 18px", fontSize: 14,
                          }}>
                            NovaCare RCM
                          </span>
                        </th>
                        <th className="text-center" style={{ padding: "18px 24px", fontWeight: 700, color: "#9ca3af", fontSize: 15 }}>
                          Others
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {COMPARISON.map((row, i) => (
                        <tr key={i} style={{ borderBottom: "1px solid #f0f4f8" }}>
                          <td style={{ padding: "16px 24px", color: "#374151", fontWeight: 500 }}>
                            {row.feature}
                          </td>
                          <td className="text-center" style={{ padding: "16px 24px" }}>
                            {row.check
                              ? <i className="bi bi-check-circle-fill" style={{ color: "#22c55e", fontSize: 22 }}></i>
                              : <span style={{ fontWeight: 700, color: "#0a1628", fontSize: 15 }}>{row.novacare}</span>
                            }
                          </td>
                          <td className="text-center" style={{ padding: "16px 24px", color: "#9ca3af" }}>
                            {row.others}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

 
      <section
        className="promise__v1"
        style={{ background: "linear-gradient(135deg, #0a1628 0%, #0d2341 100%)", padding: "80px 0" }}
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-9 mx-auto text-center">
              <span className="section-tag" data-aos="fade-up" style={{ color: "rgba(255,255,255,0.6)" }}>
                Our Commitment
              </span>
              <h2
                data-aos="fade-up"
                data-aos-delay="100"
                style={{ color: "#fff", fontWeight: 700, fontSize: "clamp(1.8rem,4vw,2.5rem)", margin: "16px 0 20px" }}
              >
                Our Promise to You
              </h2>
              <p
                data-aos="fade-up"
                data-aos-delay="150"
                style={{ color: "rgba(255,255,255,0.75)", fontSize: 17, lineHeight: 1.8, maxWidth: 680, margin: "0 auto" }}
              >
                As a new company, we bring fresh perspectives, modern technology,
                and an unwavering commitment to your success. We are dedicated to
                earning your trust through exceptional service, transparent
                communication, and measurable results.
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
                  <span className="cta-tag">Free Audit</span>
                  <h2 className="mt-3 mb-3">Ready to Experience the Difference?</h2>
                  <p>
                    Partner with NovaCare RCM Solutions and transform your revenue
                    cycle today. Schedule a free billing audit and see the results.
                  </p>
                </div>
                <div className="col-lg-4 text-lg-end">
                  <div className="d-flex flex-column gap-3">
                    <Link to="/contact" className="btn btn-cta-white">
                      Start Your Free Audit →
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