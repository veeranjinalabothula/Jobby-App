import Cookies from 'js-cookie'
import { Link, NavLink, useNavigate } from 'react-router-dom'

import './index.css'

const Header = () => {
  const navigate = useNavigate()

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    navigate('/login', { replace: true })
  }

  return (
    <nav className="header-container">
      <div className="header-content">
        <Link to="/" className="logo-link">
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="header-website-logo"
          />
        </Link>

        <ul className="nav-menu">
          <li>
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive ? 'nav-link active-nav-link' : 'nav-link'
              }
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/jobs"
              className={({ isActive }) =>
                isActive ? 'nav-link active-nav-link' : 'nav-link'
              }
            >
              Jobs
            </NavLink>
          </li>
        </ul>

        <button
          type="button"
          className="logout-button"
          onClick={onClickLogout}
        >
          Logout
        </button>

        <ul className="mobile-nav-menu">
          <li>
            <NavLink
              to="/"
              end
              aria-label="Home"
              className={({ isActive }) =>
                isActive ? 'mobile-nav-link active-nav-link' : 'mobile-nav-link'
              }
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 3l9 8h-3v10h-5v-6h-2v6H6V11H3l9-8z" />
              </svg>
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/jobs"
              aria-label="Jobs"
              className={({ isActive }) =>
                isActive ? 'mobile-nav-link active-nav-link' : 'mobile-nav-link'
              }
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M10 4h4a2 2 0 0 1 2 2v2h4a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h4V6a2 2 0 0 1 2-2zm0 4h4V6h-4v2z" />
              </svg>
            </NavLink>
          </li>

          <li>
            <button
              type="button"
              className="mobile-logout-button"
              aria-label="Logout"
              onClick={onClickLogout}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
            </button>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Header
