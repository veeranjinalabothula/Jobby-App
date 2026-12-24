import { ThreeDots } from 'react-loader-spinner'

import './index.css'

const LoaderView = ({ compact = false }) => (
  <div
    className={compact ? 'loader-container loader-compact' : 'loader-container'}
    data-testid="loader"
  >
    <ThreeDots height="50" width="50" color="#6366f1" ariaLabel="loading" />
  </div>
)

export default LoaderView
