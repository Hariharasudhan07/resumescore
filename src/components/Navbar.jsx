import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiMenu, FiX, FiSearch, FiUser, FiBell } from 'react-icons/fi'

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo and desktop navigation */}
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <motion.div 
                className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-bold text-xl"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                RS
              </motion.div>
              <span className="ml-2 text-xl font-semibold text-gray-900">ResumeScore</span>
            </Link>
            
            <div className="hidden md:ml-8 md:flex md:space-x-6">
              <NavLink to="/dashboard">Dashboard</NavLink>
              <NavLink to="/jobs">Jobs</NavLink>
              <NavLink to="/notifications/shortlist">Notifications</NavLink>
            </div>
          </div>
          
          {/* Right side actions */}
          <div className="flex items-center">
            <div className="hidden md:flex md:items-center md:space-x-4">
              <button className="p-2 rounded-full text-gray-500 hover:text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500">
                <FiSearch className="h-5 w-5" />
              </button>
              
              <button className="p-2 rounded-full text-gray-500 hover:text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500">
                <FiBell className="h-5 w-5" />
              </button>
              
              <div className="relative">
                <button className="flex items-center p-1 rounded-full border-2 border-transparent hover:border-primary-500 focus:outline-none focus:border-primary-500 transition-all duration-200">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-medium text-sm">
                    HR
                  </div>
                </button>
              </div>
            </div>
            
            {/* Mobile menu button */}
            <div className="flex md:hidden">
              <button
                type="button"
                className="p-2 rounded-md text-gray-500 hover:text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                <span className="sr-only">{mobileMenuOpen ? 'Close menu' : 'Open menu'}</span>
                {mobileMenuOpen ? (
                  <FiX className="h-6 w-6" />
                ) : (
                  <FiMenu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      {mobileMenuOpen && (
        <motion.div 
          className="md:hidden"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-gray-200">
            <MobileNavLink to="/dashboard">Dashboard</MobileNavLink>
            <MobileNavLink to="/jobs">Jobs</MobileNavLink>
            <MobileNavLink to="/notifications/shortlist">Notifications</MobileNavLink>
            <MobileNavLink to="/resumes">Resumes</MobileNavLink>
            <MobileNavLink to="/results">Results</MobileNavLink>
          </div>
          <div className="pt-4 pb-3 border-t border-gray-200">
            <div className="flex items-center px-5">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-medium text-sm">
                HR
              </div>
              <div className="ml-3">
                <div className="text-base font-medium text-gray-800">HR Manager</div>
                <div className="text-sm font-medium text-gray-500">hr@example.com</div>
              </div>
              <button className="ml-auto p-2 rounded-full text-gray-500 hover:text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500">
                <FiBell className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-3 px-2 space-y-1">
              <MobileNavLink to="/profile">Your Profile</MobileNavLink>
              <MobileNavLink to="/settings">Settings</MobileNavLink>
              <MobileNavLink to="/logout">Sign out</MobileNavLink>
            </div>
          </div>
        </motion.div>
      )}
    </nav>
  )
}

const NavLink = ({ to, children }) => {
  return (
    <Link
      to={to}
      className="text-gray-700 hover:text-primary-600 hover:bg-gray-50 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
    >
      {children}
    </Link>
  )
}

const MobileNavLink = ({ to, children }) => {
  return (
    <Link
      to={to}
      className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50 transition-colors duration-200"
    >
      {children}
    </Link>
  )
}

export default Navbar
