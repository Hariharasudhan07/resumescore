import { Link } from 'react-router-dom'
import { FiHome } from 'react-icons/fi'

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="text-6xl font-bold text-primary-500 mb-4">404</div>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Page Not Found</h1>
      <p className="text-gray-500 mb-8">The page you are looking for doesn't exist or has been moved.</p>
      <Link to="/" className="btn-primary flex items-center">
        <FiHome className="mr-2" />
        Back to Dashboard
      </Link>
    </div>
  )
}

export default NotFound
