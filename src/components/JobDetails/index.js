import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Cookies from 'js-cookie'

import Header from '../Header'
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
    const [apiStatus, setApiStatus] = useState(
        apiStatusConstants.initial,
    )

    const { id } = useParams()

    useEffect(() => {
        getJobDetails()
    }, [])

    const getJobDetails = async () => {
        setApiStatus(apiStatusConstants.inProgress)

        const jwtToken = Cookies.get('jwt_token')

        const url = `https://apis.ccbp.in/jobs/${id}`

        const options = {
            headers: {
                Authorization: `Bearer ${jwtToken}`,
            },
        }

        const response = await fetch(url, options)

        if (response.ok) {
            const data = await response.json()

            setJobData(data.job_details)

            setApiStatus(apiStatusConstants.success)
        } else {
            setApiStatus(apiStatusConstants.failure)
        }
    }

    const renderSuccessView = () => (
        <div className="job-card">
            <img
                src={jobData.company_logo_url}
                alt="job details company logo"
                className="company-logo"
            />

            <h1 className="job-title">
                {jobData.title}
            </h1>

            <p className="job-location">
                {jobData.location}
            </p>

            <p className="job-type">
                {jobData.employment_type}
            </p>

            <p className="job-package">
                {jobData.package_per_annum}
            </p>

            <hr />

            <h2>Description</h2>

            <p className="job-description">
                {jobData.job_description}
            </p>

            {jobData.company_website_url && (
                <a
                    href={jobData.company_website_url}
                    target="_blank"
                    rel="noreferrer"
                >
                    Visit Website
                </a>
            )}
        </div>
    )

    const renderLoadingView = () => (
        <div className="loader-container">
            <p>Loading...</p>
        </div>
    )

    const renderFailureView = () => (
        <FailureView onRetry={getJobDetails} />
    )

    const renderJobDetails = () => {
        switch (apiStatus) {
            case apiStatusConstants.success:
                return renderSuccessView()

            case apiStatusConstants.failure:
                return renderFailureView()

            case apiStatusConstants.inProgress:
                return renderLoadingView()

            default:
                return null
        }
    }

    return (
        <>
            <Header />

            <div className="job-details-container">
                {renderJobDetails()}
            </div>
        </>
    )
}

export default JobDetails