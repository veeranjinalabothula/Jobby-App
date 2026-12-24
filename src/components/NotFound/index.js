import { Link } from 'react-router-dom'

import Header from '../Header'

import './index.css'

const NotFound = () => (
  <>
    <Header />

    <div className="not-found-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/jobby-app-not-found-img.png"
        alt="not found"
        className="not-found-image"
      />

      <h1 className="not-found-heading">Page Not Found</h1>

      <p className="not-found-description">
        We are sorry, the page you requested could not be found.
      </p>

      <Link to="/" className="not-found-home-link">
        Go to Home
      </Link>
    </div>
  </>
)

export default NotFound
