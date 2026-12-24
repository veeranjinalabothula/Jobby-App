import { render, screen } from '@testing-library/react'
import App from './App'

test('redirects unauthenticated users to login page', () => {
  window.history.pushState({}, 'Home', '/')
  render(<App />)

  expect(screen.getByLabelText(/username/i)).toBeInTheDocument()
  expect(screen.getByLabelText(/password/i)).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument()
})

test('renders not found page for unknown routes', () => {
  window.history.pushState({}, 'Not Found', '/some-unknown-route')
  render(<App />)

  expect(screen.getByText(/page not found/i)).toBeInTheDocument()
  expect(
    screen.getByRole('link', { name: /go to home/i }),
  ).toBeInTheDocument()
})
