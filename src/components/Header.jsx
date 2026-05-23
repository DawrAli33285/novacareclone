import { NavLink, Link, useLocation } from 'react-router-dom'

const Header = () => {
  const location = useLocation()

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About Us' },
    { path: '/services', label: 'Services' },
    { path: '/specialties', label: 'Specialties' },
    { path: '/why-choose-us', label: 'Why Choose Us' },
    { path: '/contact', label: 'Contact' }
  ]

  return (
    <header className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
      <div className="container">
        {/* Logo */}
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
          <img src="/assets/images/logo.svg" alt="NovaCare" height="36" />
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu */}
        <div className="collapse navbar-collapse justify-content-center" id="mainNavbar">
          <ul className="navbar-nav align-items-lg-center gap-lg-2">
            {navLinks.map((link) => (
              <li className="nav-item" key={link.path}>
                <NavLink
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `nav-link nav-pill ${isActive ? 'active' : ''}`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Actions */}
        <div className="d-none d-lg-flex align-items-center gap-3">
          <a
            href="tel:+16462309642"
            className="text-decoration-none fw-semibold text-dark"
          >
            <i className="bi bi-telephone me-1"></i> +1 (646)-230-9642
          </a>

          <Link to="/contact" className="btn btn-primary rounded-pill px-4">
            Free Consultation
          </Link>
        </div>
      </div>
    </header>
  )
}

export default Header
