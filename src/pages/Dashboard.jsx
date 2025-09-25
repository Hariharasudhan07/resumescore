import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiPlus, FiFileText, FiUpload, FiBarChart2, FiUsers, FiCheckCircle, FiClock, FiBriefcase } from 'react-icons/fi'
import apiService from '../services/api'

const Dashboard = () => {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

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

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <Link
          to="/jobs/create"
          className="btn-primary flex items-center"
        >
          <FiPlus className="mr-2" />
          New Job
        </Link>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
        </div>
      ) : error ? (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      ) : jobs.length === 0 ? (
        <div className="bg-white rounded-xl shadow-soft p-8 text-center">
          <div className="mx-auto w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center mb-4">
            <FiBriefcase className="h-8 w-8 text-primary-500" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">No jobs yet</h2>
          <p className="text-gray-500 mb-6">Create your first job to start screening resumes</p>
          <Link to="/jobs/create" className="btn-primary inline-flex items-center">
            <FiPlus className="mr-2" />
            Create Job
          </Link>
        </div>
      ) : (
        <>
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <motion.div
              className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl shadow-soft p-6 text-white"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-center">
                <div className="p-3 bg-white/20 rounded-lg">
                  <FiUsers className="h-6 w-6" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium mb-1">Total Jobs</h3>
                  <p className="text-3xl font-bold">{jobs.length}</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-xl shadow-soft p-6 text-white"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <div className="flex items-center">
                <div className="p-3 bg-white/20 rounded-lg">
                  <FiUpload className="h-6 w-6" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium mb-1">Resumes Processed</h3>
                  <p className="text-3xl font-bold">
                    {jobs.reduce((total, job) => total + job.resume_count, 0)}
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-accent-500 to-accent-600 rounded-xl shadow-soft p-6 text-white"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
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
          </div>

          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Jobs</h2>

          <motion.div
            className="grid grid-cols-1 gap-6"
            variants={container}
            initial="hidden"
            animate="show"
          >
            {jobs.map(job => (
              <motion.div
                key={job.id}
                className="bg-white rounded-xl shadow-soft overflow-hidden"
                variants={item}
              >
                <div className="p-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">{job.title}</h3>
                      <div className="flex items-center text-gray-500 text-sm mb-4">
                        <span>{job.department}</span>
                        <span className="mx-2">•</span>
                        <span>{job.location}</span>
                        <span className="mx-2">•</span>
                        <span>{job.experience_level}</span>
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

                  <div className="flex flex-wrap gap-2 mt-4">
                    <Link
                      to={`/jobs/${job.id}`}
                      className="btn-outline text-sm py-1.5"
                    >
                      <FiUsers className="mr-1.5" />
                      View Details
                    </Link>

                    <Link
                      to={`/jobs/${job.id}/jd`}
                      className="btn-outline text-sm py-1.5"
                    >
                      <FiFileText className="mr-1.5" />
                      {job.has_jd ? 'Edit JD' : 'Add JD'}
                    </Link>

                    <Link
                      to={`/jobs/${job.id}/resumes`}
                      className={`btn-outline text-sm py-1.5 ${!job.has_jd ? 'opacity-50 cursor-not-allowed' : ''}`}
                      onClick={e => !job.has_jd && e.preventDefault()}
                    >
                      <FiUpload className="mr-1.5" />
                      Upload Resumes
                    </Link>

                    {job.resume_count > 0 && (
                      <Link
                        to={`/jobs/${job.id}/results`}
                        className="btn-outline text-sm py-1.5"
                      >
                        <FiBarChart2 className="mr-1.5" />
                        View Results
                      </Link>
                    )}

                    <Link
                      to={`/jobs/${job.id}/hr/interviews`}
                      className="btn-outline text-sm py-1.5"
                    >
                      HR Interviews
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </>
      )}
    </div>
  )
}

export default Dashboard
