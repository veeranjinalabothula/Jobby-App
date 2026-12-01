import { useState, useEffect } from 'react'
import Cookies from 'js-cookie'

import LoaderView from '../LoaderView'
import FailureView from '../FailureView'

import './index.css'

const Profile = () => {
    const [profileDetails, setProfileDetails] =
        useState({})
    const [apiStatus, setApiStatus] =
        useState('INITIAL')

    useEffect(() => {
        getProfileData()
    }, [])

    const getProfileData = async () => {
        setApiStatus('LOADING')

        const jwtToken = Cookies.get('jwt_token')

        const options = {
            headers: {
                Authorization: `Bearer ${jwtToken}`,
            },
            method: 'GET',
        }

        const response = await fetch(
            'https://apis.ccbp.in/profile',
            options,
        )

        if (response.ok) {
            const data = await response.json()

            setProfileDetails(data.profile_details)

            setApiStatus('SUCCESS')
        } else {
            setApiStatus('FAILURE')
        }
    }

    const renderProfileView = () => {
        const {
            name,
            profile_image_url,
            short_bio,
        } = profileDetails

        return (
            <div className="profile-card">
                <img
                    src={profile_image_url}
                    alt="profile"
                    className="profile-image"
                />

                <h1 className="profile-name">
                    {name}
                </h1>

                <p className="profile-bio">
                    {short_bio}
                </p>
            </div>
        )
    }

    const renderContent = () => {
        switch (apiStatus) {
            case 'SUCCESS':
                return renderProfileView()

            case 'FAILURE':
                return (
                    <FailureView
                        onRetry={getProfileData}
                    />
                )

            case 'LOADING':
                return <LoaderView />

            default:
                return null
        }
    }

    return (
        <div className="profile-container">
            {renderContent()}
        </div>
    )
}

export default Profile