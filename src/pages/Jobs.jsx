import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiPlus, FiFileText, FiUpload, FiBarChart2, FiUsers, FiCheckCircle, FiClock, FiBriefcase, FiMapPin, FiHome, FiStar } from 'react-icons/fi'
import apiService from '../services/api'

const Jobs = () => {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true)
        const data = await apiService.getJobs()
        setJobs(data)
        setError(null)
      } catch (err) {
        console.error('Error fetching jobs:', err)
        setError('Failed to load jobs. Please try again later.')
      } finally {
        setLoading(false)
      }
    }

    fetchJobs()
  }, [])

  // Filter jobs based on search term and status
  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.location.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = filterStatus === 'all' ||
                         (filterStatus === 'active' && job.has_jd) ||
                         (filterStatus === 'incomplete' && !job.has_jd)
    
    return matchesSearch && matchesStatus
  })

  // Animation variants
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  }

  if (loading) {
    return (
      <div className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      </div>
    )
  }

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Jobs</h1>
          <p className="text-gray-600 mt-1">Manage and view all your job postings</p>
        </div>
        <Link
          to="/jobs/create"
          className="btn-primary flex items-center mt-4 sm:mt-0"
        >
          <FiPlus className="mr-2" />
          New Job
        </Link>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <motion.div
          className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl shadow-soft p-6 text-white"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center">
            <div className="p-3 bg-white/20 rounded-lg">
              <FiBriefcase className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium mb-1">Total Jobs</h3>
              <p className="text-3xl font-bold">{jobs.length}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-soft p-6 text-white"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <div className="flex items-center">
            <div className="p-3 bg-white/20 rounded-lg">
              <FiCheckCircle className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium mb-1">Active Jobs</h3>
              <p className="text-3xl font-bold">
                {jobs.filter(job => job.has_jd).length}
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl shadow-soft p-6 text-white"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <div className="flex items-center">
            <div className="p-3 bg-white/20 rounded-lg">
              <FiClock className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium mb-1">Incomplete</h3>
              <p className="text-3xl font-bold">
                {jobs.filter(job => !job.has_jd).length}
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-xl shadow-soft p-6 text-white"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
        >
          <div className="flex items-center">
            <div className="p-3 bg-white/20 rounded-lg">
              <FiUpload className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium mb-1">Resumes</h3>
              <p className="text-3xl font-bold">
                {jobs.reduce((total, job) => total + job.resume_count, 0)}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-soft p-6 mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <input
                type="text"
                placeholder="Search jobs by title, department, or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <FiUsers className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filterStatus === 'all'
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All Jobs
            </button>
            <button
              onClick={() => setFilterStatus('active')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filterStatus === 'active'
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Active
            </button>
            <button
              onClick={() => setFilterStatus('incomplete')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filterStatus === 'incomplete'
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Incomplete
            </button>
          </div>
        </div>
      </div>

      {/* Jobs List */}
      {filteredJobs.length === 0 ? (
        <div className="bg-white rounded-xl shadow-soft p-8 text-center">
          <div className="mx-auto w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center mb-4">
            <FiBriefcase className="h-8 w-8 text-primary-500" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            {searchTerm || filterStatus !== 'all' ? 'No jobs found' : 'No jobs yet'}
          </h2>
          <p className="text-gray-500 mb-6">
            {searchTerm || filterStatus !== 'all' 
              ? 'Try adjusting your search or filter criteria'
              : 'Create your first job to start screening resumes'
            }
          </p>
          {!searchTerm && filterStatus === 'all' && (
            <Link to="/jobs/create" className="btn-primary inline-flex items-center">
              <FiPlus className="mr-2" />
              Create Job
            </Link>
          )}
        </div>
      ) : (
        <motion.div
          className="grid grid-cols-1 gap-6"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {filteredJobs.map(job => (
            <motion.div
              key={job.id}
              className="bg-white rounded-xl shadow-soft overflow-hidden hover:shadow-medium transition-shadow duration-200"
              variants={item}
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{job.title}</h3>
                    <div className="flex flex-wrap items-center text-gray-500 text-sm gap-4 mb-3">
                      <div className="flex items-center">
                        <FiHome className="h-4 w-4 mr-1" />
                        <span>{job.department}</span>
                      </div>
                      <div className="flex items-center">
                        <FiMapPin className="h-4 w-4 mr-1" />
                        <span>{job.location}</span>
                      </div>
                      <div className="flex items-center">
                        <FiStar className="h-4 w-4 mr-1" />
                        <span>{job.experience_level}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    {job.has_jd ? (
                      <span className="badge-success">JD Added</span>
                    ) : (
                      <span className="badge-warning">Needs JD</span>
                    )}
                    {job.resume_count > 0 && (
                      <span className="badge-primary">{job.resume_count} Resumes</span>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link
                    to={`/jobs/${job.id}`}
                    className="btn-primary text-sm py-2 px-4"
                  >
                    <FiUsers className="mr-1.5" />
                    View Details
                  </Link>

                  <Link
                    to={`/jobs/${job.id}/jd`}
                    className="btn-outline text-sm py-2 px-4"
                  >
                    <FiFileText className="mr-1.5" />
                    {job.has_jd ? 'Edit JD' : 'Add JD'}
                  </Link>

                  <Link
                    to={`/jobs/${job.id}/resumes`}
                    className={`btn-outline text-sm py-2 px-4 ${!job.has_jd ? 'opacity-50 cursor-not-allowed' : ''}`}
                    onClick={e => !job.has_jd && e.preventDefault()}
                  >
                    <FiUpload className="mr-1.5" />
                    Upload Resumes
                  </Link>

                  {job.resume_count > 0 && (
                    <Link
                      to={`/jobs/${job.id}/results`}
                      className="btn-accent text-sm py-2 px-4"
                    >
                      <FiBarChart2 className="mr-1.5" />
                      View Results
                    </Link>
                  )}

                  <Link
                    to={`/jobs/${job.id}/shortlisted`}
                    className="btn-secondary text-sm py-2 px-4"
                  >
                    <FiUsers className="mr-1.5" />
                    Shortlisted
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  )
}

export default Jobs
