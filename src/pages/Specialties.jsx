import React from "react";
import { Link } from "react-router-dom";

const SPECIALTIES = [
  { icon: "bi-heart-pulse",      title: "Cardiology",               desc: "Comprehensive billing for cardiac procedures and diagnostics." },
  { icon: "bi-activity",         title: "Neurology",                desc: "Specialized coding for neurological treatments and testing." },
  { icon: "bi-person-arms-up",   title: "Orthopedics",              desc: "Expert billing for orthopedic surgeries and rehabilitation." },
  { icon: "bi-eye",              title: "Ophthalmology",            desc: "Accurate coding for vision care and surgical procedures." },
  { icon: "bi-people",           title: "Pediatrics",               desc: "Specialized billing for pediatric care and vaccinations." },
  { icon: "bi-hospital",         title: "Internal Medicine",        desc: "Comprehensive billing for primary care services." },
  { icon: "bi-activity",         title: "Emergency Medicine",       desc: "Expert coding for ED services and critical care." },
  { icon: "bi-droplet",          title: "Dermatology",              desc: "Specialized billing for dermatological procedures." },
  { icon: "bi-lightning-charge", title: "Pain & Spine Management",  desc: "Expert coding for chronic pain therapies and spinal procedures." },
  { icon: "bi-person-heart",     title: "Psychiatry",               desc: "Specialized billing for psychiatric evaluations and medication management." },
  { icon: "bi-gender-female",    title: "OB/GYN",                  desc: "Comprehensive billing for obstetrics and gynecology services." },
  { icon: "bi-capsule",          title: "Gastroenterology",         desc: "Expert coding for digestive system procedures and diagnostics." },
  { icon: "bi-heart",            title: "Oncology",                 desc: "Accurate billing for cancer treatments, chemotherapy, and radiation services." },
  { icon: "bi-droplet-half",     title: "Urology",                  desc: "Specialized billing for urinary tract and male reproductive procedures." },
  { icon: "bi-camera",           title: "Radiology",                desc: "Comprehensive billing for imaging services including MRI, CT, and X-rays." },
  { icon: "bi-shield-plus",      title: "Anesthesiology",           desc: "Precise billing for anesthesia services and surgical support." },
  { icon: "bi-scissors",         title: "General Surgery",          desc: "Expert coding for inpatient and outpatient surgical procedures." },
  { icon: "bi-house-heart",      title: "Family Medicine",          desc: "Complete billing support for family and preventive care services." },
  { icon: "bi-calendar-check",   title: "Appointment Scheduling",   desc: "Efficient scheduling and patient coordination services for practices." },
  { icon: "bi-footprints",       title: "Podiatry",                 desc: "Comprehensive billing for foot and ankle treatments and surgeries." },
  { icon: "bi-brain",            title: "Mental Health",            desc: "Accurate billing for psychiatry, therapy, and behavioral health services." },
];

const COVERAGE_TAGS = [
  "Anesthesiology","Gastroenterology","Oncology","Psychiatry","Urology",
  "Radiology","General Surgery","Family Practice","OB/GYN","Pulmonology",
  "Rheumatology","Nephrology","Endocrinology","Pain Management",
  "Physical Therapy","Chiropractic",
];

const STATS = [
  { value: "50+",  label: "Specialties Served", bg: "#0a1628", color: "#fff"     },
  { value: "98%",  label: "Coding Accuracy",    bg: "#0d2341", color: "#fff"     },
  { value: "15+",  label: "Years Experience",   bg: "#1a3a5c", color: "#fff"     },
  { value: "24/7", label: "Support Available",  bg: "#f4f7fb", color: "#0a1628"  },
];

const CHECKLIST = [
  "Specialty-specific coding expertise",
  "Deep understanding of payer requirements",
  "Compliance with specialty-specific regulations",
  "Customized reporting & analytics",
  "Dedicated specialty account managers",
];



export default function SpecialtiesPage() {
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
            <i className="bi bi-shield-check me-1"></i> All Specialties Supported
          </span>

      
          <h1
            className="hero-title mt-3"
            data-aos="fade-up"
            data-aos-delay="100"
            style={{ color: "#fff" }}
          >
            Medical Billing for Every Specialty <br />
            <em>We Cover Them All</em>
          </h1>

          <p
            data-aos="fade-up"
            data-aos-delay="200"
            style={{
              color: "rgba(255,255,255,0.75)", maxWidth: 660,
              margin: "20px auto 36px", fontSize: 17, lineHeight: 1.75,
            }}
          >
            We provide customized billing solutions for all medical specialties. Our certified
            coders have expertise across the full spectrum of healthcare services.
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

      
      <section className="section specialties__v2 features__v2" id="specialties">
        <div className="container">

          <div className="section-header text-center mb-5">
            <span className="section-tag" data-aos="fade-up">Featured Specialties</span>
            <h2 data-aos="fade-up" data-aos-delay="100">Expertise Across All Medical Fields</h2>
            <p className="section-subtitle" data-aos="fade-up" data-aos-delay="200">
              NovaCare RCM Solutions provides specialty-focused billing services
              designed to improve accuracy, compliance, and reimbursement.
            </p>
          </div>

          <div className="row g-4">
            {SPECIALTIES.map((s, i) => (
              <div key={i} className="col-md-6 col-lg-3" data-aos="fade-up" data-aos-delay={i * 50}>
               
                <div className="feature-card h-100">
                  <div className="feature-icon">
                    <i className={`bi ${s.icon}`}></i>
                  </div>
                  <h4>{s.title}</h4>
                  <p>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

        
          <div className="row mt-5">
            <div className="col-lg-8 mx-auto text-center" data-aos="fade-up">
              <div
                style={{
                  background: "#f4f7fb", borderRadius: 20,
                  padding: "36px 32px", border: "1px solid #e2e8f0",
                }}
              >
                <h4 style={{ fontWeight: 700, marginBottom: 8 }}>
                  Complete Coverage — And Many More Specialties
                </h4>
                <p className="text-muted mb-4">
                  Our billing experts support virtually every medical specialty with
                  accuracy, compliance, and optimized reimbursement.
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
                  {COVERAGE_TAGS.map((tag, i) => (
                    <span
                      key={i}
                      style={{
                        background: "#fff", border: "1px solid #d0daea",
                        borderRadius: 50, padding: "5px 14px",
                        fontSize: 13, color: "#374151", fontWeight: 500,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

    
      <section className="section commitment__v1">
        <div className="container">
          <div className="row align-items-center gy-5">

       
            <div className="col-lg-6" data-aos="fade-right">
              <span className="section-tag">Tailored Approach</span>
              <h2 className="mt-3 mb-4" style={{ fontWeight: 700 }}>
                Customized Solutions for Your Practice
              </h2>
              <p className="text-muted mb-4" style={{ lineHeight: 1.75 }}>
                Every medical specialty has unique billing challenges. NovaCare RCM
                understands specialty-specific coding, payer rules, and compliance
                requirements — ensuring maximum reimbursement with minimal denials.
              </p>

              <ul className="list-unstyled mb-4">
                {CHECKLIST.map((item, i) => (
                  <li
                    key={i}
                    className="d-flex align-items-start mb-3"
                    data-aos="fade-up"
                    data-aos-delay={i * 80}
                  >
                    <i className="bi bi-check-circle-fill text-success me-2 mt-1" style={{ flexShrink: 0 }}></i>
                    <span style={{ color: "#374151" }}>{item}</span>
                  </li>
                ))}
              </ul>

       
              <Link className="btn btn-hero-primary" to="/contact">
                Discuss Your Specialty Needs
                <i className="bi bi-arrow-right ms-2"></i>
              </Link>
            </div>

            <div className="col-lg-6">
              <div className="row g-4">
                {STATS.map((s, i) => (
                  <div key={i} className="col-6" data-aos="zoom-in" data-aos-delay={100 + i * 100}>
                    <div
                      className="p-4 rounded-4 text-center h-100"
                      style={{ background: s.bg, borderRadius: 16 }}
                    >
                      <h2 className="fw-bold mb-1" style={{ color: s.color, fontSize: "2.2rem" }}>
                        {s.value}
                      </h2>
                      <p className="mb-0" style={{ color: s.color === "#fff" ? "rgba(255,255,255,0.75)" : "#6b7a8d", fontSize: 14 }}>
                        {s.label}
                      </p>
                    </div>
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
                  <span className="cta-tag">All Specialties Welcome</span>
                  <h2 className="mt-3 mb-3">Don't See Your Specialty?</h2>
                  <p>
                    We work with all medical specialties. Contact us today to discuss
                    your specific billing and revenue cycle needs — we have a solution for you.
                  </p>
                </div>
                <div className="col-lg-4 text-lg-end">
                  <div className="d-flex flex-column gap-3">
                    <Link to="/contact" className="btn btn-cta-white">
                      Contact Us Today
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