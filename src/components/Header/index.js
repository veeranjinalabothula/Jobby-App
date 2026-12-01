import Cookies from 'js-cookie'
import { Link, useNavigate } from 'react-router-dom'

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
                        className="website-logo"
                    />
                </Link>

                <ul className="nav-menu">
                    <li>
                        <Link
                            to="/"
                            className="nav-link"
                        >
                            Home
                        </Link>
                    </li>

                    <li>
                        <Link
                            to="/jobs"
                            className="nav-link"
                        >
                            Jobs
                        </Link>
                    </li>
                </ul>

                <button
                    type="button"
                    className="logout-button"
                    onClick={onClickLogout}
                >
                    Logout
                </button>
            </div>
        </nav>
    )
}

export default Header