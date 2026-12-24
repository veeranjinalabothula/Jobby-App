import { useEffect, useState, useCallback } from 'react'
import { Link, useParams } from 'react-router-dom'
import Cookies from 'js-cookie'

import Header from '../Header'
import LoaderView from '../LoaderView'
import FailureView from '../FailureView'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

const JobDetails = () => {
  const [jobData, setJobData] = useState({})
  const [similarJobs, setSimilarJobs] = useState([])
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)

  const { id } = useParams()

  const getJobDetails = useCallback(async () => {
    setApiStatus(apiStatusConstants.inProgress)

    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/jobs/${id}`

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    try {
      const response = await fetch(url, options)

      if (response.ok) {
        const data = await response.json()
        setJobData(data.job_details || {})
        setSimilarJobs(data.similar_jobs || [])
        setApiStatus(apiStatusConstants.success)
      } else {
        setApiStatus(apiStatusConstants.failure)
      }
    } catch {
      setApiStatus(apiStatusConstants.failure)
    }
  }, [id])

  useEffect(() => {
    getJobDetails()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [getJobDetails])

  const renderSuccessView = () => {
    const {
      company_logo_url: companyLogoUrl,
      company_website_url: companyWebsiteUrl,
      title,
      rating,
      location,
      employment_type: employmentType,
      package_per_annum: packagePerAnnum,
      job_description: jobDescription,
      skills = [],
      life_at_company: lifeAtCompany,
    } = jobData

    return (
      <div className="job-details-content">
        <Link to="/jobs" className="back-to-jobs-link">
          ← Back to Jobs
        </Link>

        <div className="job-details-card">
          <div className="job-details-header">
            <img
              src={companyLogoUrl}
              alt="job details company logo"
              className="job-details-company-logo"
            />

            <div className="job-details-title-group">
              <h1 className="job-details-title">{title}</h1>

              <div className="job-details-rating">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="#fbbf24"
                  aria-hidden="true"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
                <span>{rating}</span>
              </div>
            </div>
          </div>

          <div className="job-details-meta-row">
            <div className="job-details-meta-left">
              <div className="job-details-meta-item">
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

              <div className="job-details-meta-item">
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

            <p className="job-details-package">{packagePerAnnum}</p>
          </div>

          <hr className="job-details-separator" />

          <div className="job-details-description-header">
            <h2 className="section-heading">Description</h2>

            {companyWebsiteUrl && (
              <a
                href={companyWebsiteUrl}
                target="_blank"
                rel="noreferrer"
                className="visit-link"
              >
                Visit
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </a>
            )}
          </div>

          <p className="job-details-description">{jobDescription}</p>

          {skills.length > 0 && (
            <>
              <h2 className="section-heading skills-heading">Skills</h2>

              <ul className="skills-list">
                {skills.map(skill => (
                  <li key={skill.name} className="skill-item">
                    <img
                      src={skill.image_url}
                      alt={skill.name}
                      className="skill-image"
                    />
                    <span className="skill-name">{skill.name}</span>
                  </li>
                ))}
              </ul>
            </>
          )}

          {lifeAtCompany && (
            <>
              <h2 className="section-heading life-heading">Life at Company</h2>

              <div className="life-at-company-container">
                <p className="life-description">{lifeAtCompany.description}</p>
                <img
                  src={lifeAtCompany.image_url}
                  alt="life at company"
                  className="life-image"
                />
              </div>
            </>
          )}
        </div>

        {similarJobs.length > 0 && (
          <section className="similar-jobs-section">
            <h2 className="similar-jobs-heading">Similar Jobs</h2>

            <ul className="similar-jobs-list">
              {similarJobs.map(eachJob => (
                <li key={eachJob.id} className="similar-job-card">
                  <Link
                    to={`/jobs/${eachJob.id}`}
                    className="similar-job-link"
                  >
                    <div className="similar-job-header">
                      <img
                        src={eachJob.company_logo_url}
                        alt="similar job company logo"
                        className="similar-job-logo"
                      />

                      <div>
                        <h3 className="similar-job-title">{eachJob.title}</h3>
                        <div className="job-details-rating">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="#fbbf24"
                            aria-hidden="true"
                          >
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                          </svg>
                          <span>{eachJob.rating}</span>
                        </div>
                      </div>
                    </div>

                    <h4 className="similar-desc-heading">Description</h4>
                    <p className="similar-job-description">
                      {eachJob.job_description}
                    </p>

                    <div className="similar-job-meta">
                      <div className="job-details-meta-item">
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="#f8fafc"
                          aria-hidden="true"
                        >
                          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z" />
                        </svg>
                        <span>{eachJob.location}</span>
                      </div>

                      <div className="job-details-meta-item">
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="#f8fafc"
                          aria-hidden="true"
                        >
                          <path d="M10 4h4a2 2 0 0 1 2 2v2h4a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h4V6a2 2 0 0 1 2-2zm0 4h4V6h-4v2z" />
                        </svg>
                        <span>{eachJob.employment_type}</span>
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    )
  }

  const renderJobDetails = () => {
    switch (apiStatus) {
      case apiStatusConstants.success:
        return renderSuccessView()

      case apiStatusConstants.failure:
        return <FailureView onRetry={getJobDetails} />

      case apiStatusConstants.inProgress:
        return <LoaderView />

      default:
        return null
    }
  }

  return (
    <>
      <Header />

      <div className="job-details-container">{renderJobDetails()}</div>
    </>
  )
}

export default JobDetails
