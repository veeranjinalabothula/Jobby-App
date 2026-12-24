import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie'

import './index.css'

const LoginForm = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showErrorMsg, setShowErrorMsg] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const navigate = useNavigate()

  const onSubmitSuccess = jwtToken => {
    Cookies.set('jwt_token', jwtToken, {
      expires: 30,
    })

    navigate('/', { replace: true })
  }

  const onSubmitFailure = errorMessage => {
    setShowErrorMsg(true)
    setErrorMsg(errorMessage)
  }

  const submitForm = async event => {
    event.preventDefault()

    if (!username.trim() || !password.trim()) {
      onSubmitFailure('Username and password are required')
      return
    }

    setIsSubmitting(true)
    setShowErrorMsg(false)

    const userDetails = {
      username: username.trim(),
      password,
    }

    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    try {
      const response = await fetch('https://apis.ccbp.in/login', options)
      const data = await response.json()

      if (response.ok) {
        onSubmitSuccess(data.jwt_token)
      } else {
        onSubmitFailure(data.error_msg || 'Invalid username or password')
      }
    } catch {
      onSubmitFailure('Unable to connect to server. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const jwtToken = Cookies.get('jwt_token')

  if (jwtToken !== undefined) {
    return <Navigate to="/" replace />
  }

  return (
    <div className="login-container">
      <form className="login-form-container" onSubmit={submitForm}>
        <img
          src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
          alt="website logo"
          className="login-website-logo"
        />

        <div className="input-container">
          <label htmlFor="username" className="input-label">
            USERNAME
          </label>

          <input
            id="username"
            type="text"
            className="input-field"
            value={username}
            placeholder="Username"
            autoComplete="username"
            onChange={event => setUsername(event.target.value)}
          />
        </div>

        <div className="input-container">
          <label htmlFor="password" className="input-label">
            PASSWORD
          </label>

          <input
            id="password"
            type="password"
            className="input-field"
            value={password}
            placeholder="Password"
            autoComplete="current-password"
            onChange={event => setPassword(event.target.value)}
          />
        </div>

        <button
          type="submit"
          className="login-button"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Logging in...' : 'Login'}
        </button>

        {showErrorMsg && <p className="error-message">*{errorMsg}</p>}
      </form>
    </div>
  )
}

export default LoginForm
