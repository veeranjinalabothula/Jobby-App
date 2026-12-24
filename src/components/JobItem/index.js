import { Link } from 'react-router-dom'

import './index.css'

const JobItem = ({ jobDetails }) => {
  const {
    id,
    company_logo_url: companyLogoUrl,
    title,
    rating,
    location,
    employment_type: employmentType,
    package_per_annum: packagePerAnnum,
    job_description: jobDescription,
  } = jobDetails

  return (
    <li className="job-item">
      <Link to={`/jobs/${id}`} className="job-link">
        <div className="job-header">
          <img
            src={companyLogoUrl}
            alt="company logo"
            className="job-item-company-logo"
          />

          <div className="job-title-rating">
            <h2 className="job-item-title">{title}</h2>

            <div className="job-rating-row">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="#fbbf24"
                aria-hidden="true"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              <span className="job-rating-text">{rating}</span>
            </div>
          </div>
        </div>

        <div className="job-info">
          <div className="location-type-container">
            <div className="meta-item">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="#f8fafc"
                aria-hidden="true"
              >
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z" />
              </svg>
              <span>{location}</span>
            </div>

            <div className="meta-item">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="#f8fafc"
                aria-hidden="true"
              >
                <path d="M10 4h4a2 2 0 0 1 2 2v2h4a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h4V6a2 2 0 0 1 2-2zm0 4h4V6h-4v2z" />
              </svg>
              <span>{employmentType}</span>
            </div>
          </div>

          <p className="job-item-package">{packagePerAnnum}</p>
        </div>

        <hr className="job-item-separator" />

        <h3 className="description-heading">Description</h3>

        <p className="job-item-description">{jobDescription}</p>
      </Link>
    </li>
  )
}

export default JobItem
