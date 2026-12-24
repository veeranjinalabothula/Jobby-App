import { useState, useEffect, useCallback } from 'react'
import Cookies from 'js-cookie'

import Header from '../Header'
import Profile from '../Profile'
import FiltersGroup from '../FiltersGroup'
import JobItem from '../JobItem'
import LoaderView from '../LoaderView'
import FailureView from '../FailureView'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  loading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const Jobs = () => {
  const [jobsList, setJobsList] = useState([])
  const [searchInput, setSearchInput] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedEmploymentTypes, setSelectedEmploymentTypes] = useState([])
  const [selectedSalaryRange, setSelectedSalaryRange] = useState('')
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)

  const getJobsData = useCallback(async () => {
    setApiStatus(apiStatusConstants.loading)

    const jwtToken = Cookies.get('jwt_token')
    const employmentTypeParam = selectedEmploymentTypes.join(',')
    const encodedSearch = encodeURIComponent(searchQuery.trim())

    const url = `https://apis.ccbp.in/jobs?employment_type=${employmentTypeParam}&minimum_package=${selectedSalaryRange}&search=${encodedSearch}`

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
        setJobsList(data.jobs || [])
        setApiStatus(apiStatusConstants.success)
      } else {
        setApiStatus(apiStatusConstants.failure)
      }
    } catch {
      setApiStatus(apiStatusConstants.failure)
    }
  }, [selectedEmploymentTypes, selectedSalaryRange, searchQuery])

  useEffect(() => {
    getJobsData()
  }, [getJobsData])

  const onToggleEmploymentType = employmentTypeId => {
    setSelectedEmploymentTypes(prevTypes =>
      prevTypes.includes(employmentTypeId)
        ? prevTypes.filter(typeId => typeId !== employmentTypeId)
        : [...prevTypes, employmentTypeId],
    )
  }

  const onChangeSalaryRange = salaryRangeId => {
    setSelectedSalaryRange(salaryRangeId)
  }

  const onClearFilters = () => {
    setSelectedEmploymentTypes([])
    setSelectedSalaryRange('')
    setSearchInput('')
    setSearchQuery('')
  }

  const onChangeSearch = event => {
    const value = event.target.value
    setSearchInput(value)
    if (value === '') {
      setSearchQuery('')
    }
  }

  const onClickSearch = () => {
    setSearchQuery(searchInput)
  }

  const onKeyDownSearch = event => {
    if (event.key === 'Enter') {
      setSearchQuery(searchInput)
    }
  }

  const hasActiveFilters =
    selectedEmploymentTypes.length > 0 ||
    selectedSalaryRange !== '' ||
    searchQuery.trim() !== ''

  const renderSearchBar = () => (
    <div className="search-container">
      <input
        type="search"
        value={searchInput}
        placeholder="Search"
        className="search-input"
        aria-label="Search jobs"
        onChange={onChangeSearch}
        onKeyDown={onKeyDownSearch}
      />

      <button
        type="button"
        className="search-button"
        data-testid="searchButton"
        aria-label="Search"
        onClick={onClickSearch}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      </button>
    </div>
  )

  const renderJobsList = () => {
    if (jobsList.length === 0) {
      return (
        <div className="no-jobs-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
            alt="no jobs"
            className="no-jobs-image"
          />
          <h1 className="no-jobs-heading">No Jobs Found</h1>
          <p className="no-jobs-description">
            We could not find any jobs. Try other filters.
          </p>
        </div>
      )
    }

    return (
      <ul className="jobs-list">
        {jobsList.map(eachJob => (
          <JobItem key={eachJob.id} jobDetails={eachJob} />
        ))}
      </ul>
    )
  }

  const renderContent = () => {
    switch (apiStatus) {
      case apiStatusConstants.success:
        return renderJobsList()

      case apiStatusConstants.failure:
        return <FailureView onRetry={getJobsData} />

      case apiStatusConstants.loading:
        return <LoaderView />

      default:
        return null
    }
  }

  return (
    <>
      <Header />

      <div className="jobs-container">
        <div className="jobs-content">
          <div className="mobile-search-wrapper">{renderSearchBar()}</div>

          <aside className="left-section">
            <Profile />
            <FiltersGroup
              selectedEmploymentTypes={selectedEmploymentTypes}
              selectedSalaryRange={selectedSalaryRange}
              onToggleEmploymentType={onToggleEmploymentType}
              onChangeSalaryRange={onChangeSalaryRange}
              onClearFilters={onClearFilters}
              hasActiveFilters={hasActiveFilters}
            />
          </aside>

          <main className="right-section">
            <div className="desktop-search-wrapper">{renderSearchBar()}</div>
            {renderContent()}
          </main>
        </div>
      </div>
    </>
  )
}

export default Jobs
