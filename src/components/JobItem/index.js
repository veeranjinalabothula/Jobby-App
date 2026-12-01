import { Link } from 'react-router-dom'

import './index.css'

const JobItem = props => {
    const { jobDetails } = props

    const {
        id,
        company_logo_url,
        title,
        rating,
        location,
        employment_type,
        package_per_annum,
        job_description,
    } = jobDetails

    return (
        <li className="job-item">
            <Link
                to={`/jobs/${id}`}
                className="job-link"
            >
                <div className="job-header">
                    <img
                        src={company_logo_url}
                        alt="company logo"
                        className="company-logo"
                    />

                    <div>
                        <h1 className="job-title">
                            {title}
                        </h1>

                        <p className="rating">
                            ⭐ {rating}
                        </p>
                    </div>
                </div>

                <div className="job-info">
                    <div className="location-type-container">
                        <p className="location">
                            📍 {location}
                        </p>

                        <p className="employment-type">
                            💼 {employment_type}
                        </p>
                    </div>

                    <p className="package">
                        {package_per_annum}
                    </p>
                </div>

                <hr className="separator" />

                <h3 className="description-heading">
                    Description
                </h3>

                <p className="description">
                    {job_description}
                </p>
            </Link>
        </li>
    )
}

export default JobItem