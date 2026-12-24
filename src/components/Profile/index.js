import { useState, useEffect, useCallback } from 'react'
import Cookies from 'js-cookie'

import LoaderView from '../LoaderView'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  loading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const Profile = () => {
  const [profileDetails, setProfileDetails] = useState({})
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)

  const getProfileData = useCallback(async () => {
    setApiStatus(apiStatusConstants.loading)

    const jwtToken = Cookies.get('jwt_token')

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    try {
      const response = await fetch('https://apis.ccbp.in/profile', options)

      if (response.ok) {
        const data = await response.json()
        setProfileDetails(data.profile_details)
        setApiStatus(apiStatusConstants.success)
      } else {
        setApiStatus(apiStatusConstants.failure)
      }
    } catch {
      setApiStatus(apiStatusConstants.failure)
    }
  }, [])

  useEffect(() => {
    getProfileData()
  }, [getProfileData])

  const renderProfileView = () => {
    const { name, profile_image_url: profileImageUrl, short_bio: shortBio } =
      profileDetails

    return (
      <div className="profile-card">
        <img
          src={profileImageUrl}
          alt="profile"
          className="profile-image"
        />

        <h1 className="profile-name">{name}</h1>

        <p className="profile-bio">{shortBio}</p>
      </div>
    )
  }

  const renderFailureView = () => (
    <div className="profile-failure-container">
      <button
        type="button"
        className="profile-retry-button"
        onClick={getProfileData}
      >
        Retry
      </button>
    </div>
  )

  const renderContent = () => {
    switch (apiStatus) {
      case apiStatusConstants.success:
        return renderProfileView()

      case apiStatusConstants.failure:
        return renderFailureView()

      case apiStatusConstants.loading:
        return <LoaderView compact />

      default:
        return null
    }
  }

  return <div className="profile-container">{renderContent()}</div>
}

export default Profile
