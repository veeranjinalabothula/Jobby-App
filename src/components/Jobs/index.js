import { useState, useEffect } from 'react'
import Cookies from 'js-cookie'

import Header from '../Header'
import Profile from '../Profile'
import JobItem from '../JobItem'
import FailureView from '../FailureView'

import './index.css'

const Jobs = () => {
    const [jobsList, setJobsList] = useState([])
    const [searchInput, setSearchInput] = useState('')
    const [apiStatus, setApiStatus] = useState('INITIAL')

    useEffect(() => {
        getJobsData()
    }, [])

    const getJobsData = async () => {
        setApiStatus('LOADING')

        const jwtToken = Cookies.get('jwt_token')

        const url = `https://apis.ccbp.in/jobs?search=${searchInput}`

        const options = {
            headers: {
                Authorization: `Bearer ${jwtToken}`,
            },
            method: 'GET',
        }

        const response = await fetch(url, options)

        if (response.ok) {
            const data = await response.json()

            setJobsList(data.jobs)
            setApiStatus('SUCCESS')
        } else {
            setApiStatus('FAILURE')
        }
    }

    const onChangeSearch = event => {
        setSearchInput(event.target.value)
    }

    const onClickSearch = () => {
        getJobsData()
    }

    const renderJobsList = () => {
        if (jobsList.length === 0) {
            return (
                <div className="no-jobs-container">
                    <h1>No Jobs Found</h1>
                    <p>Try different search keywords</p>
                </div>
            )
        }

        return (
            <ul className="jobs-list">
                {jobsList.map(eachJob => (
                    <JobItem
                        key={eachJob.id}
                        jobDetails={eachJob}
                    />
                ))}
            </ul>
        )
    }

    const renderContent = () => {
        switch (apiStatus) {
            case 'SUCCESS':
                return renderJobsList()

            case 'FAILURE':
                return (
                    <FailureView
                        onRetry={getJobsData}
                    />
                )

            case 'LOADING':
                return (
                    <div className="loader-container">
                        <p>Loading...</p>
                    </div>
                )

            default:
                return null
        }
    }

    return (
        <>
            <Header />

            <div className="jobs-container">
                <div className="left-section">
                    <Profile />
                </div>

                <div className="right-section">
                    <div className="search-container">
                        <input
                            type="search"
                            value={searchInput}
                            placeholder="Search"
                            className="search-input"
                            onChange={onChangeSearch}
                        />

                        <button
                            type="button"
                            className="search-button"
                            onClick={onClickSearch}
                        >
                            Search
                        </button>
                    </div>

                    {renderContent()}
                </div>
            </div>
        </>
    )
}

export default Jobs