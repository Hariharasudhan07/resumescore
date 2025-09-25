import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowLeft, FiFileText, FiUpload, FiBarChart2, FiUsers } from 'react-icons/fi'
import apiService from '../services/api'

const JobDetail = () => {
  const { jobId } = useParams()
  const navigate = useNavigate()
  
  const [job, setJob] = useState(null)
  const [jdText, setJdText] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchJobDetails = async () => {
      if (!jobId) return
      
      try {
        setLoading(true)
        const jobData = await apiService.getJob(jobId)
        setJob(jobData)
        
        if (jobData.has_jd) {
          try {
            const { jd_text } = await apiService.getJobDescription(jobId)
            setJdText(jd_text)
          } catch (err) {
            console.error('Error fetching job description:', err)
          }
        }
        
        setError(null)
      } catch (err) {
        console.error('Error fetching job details:', err)
        setError('Failed to load job details. Please try again later.')
      } finally {
        setLoading(false)
      }
    }

    fetchJobDetails()
  }, [jobId])

  if (loading) {
    return (
      <div className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
        </div>
      </div>
    )
  }

  if (error || !job) {
    return (
      <div className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error || 'Job not found'}
        </div>
      </div>
    )
  }

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8">
      <div className="flex items-center mb-8">
        <button
          onClick={() => navigate(-1)}
          className="mr-4 p-2 rounded-full hover:bg-gray-100"
        >
          <FiArrowLeft className="h-5 w-5 text-gray-500" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">{job.title}</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div 
          className="lg:col-span-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="bg-white rounded-xl shadow-soft p-6 md:p-8 mb-6">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-1">Job Details</h2>
                <p className="text-gray-500">Basic information about the position</p>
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
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Department</h3>
                <p className="text-gray-900">{job.department}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Location</h3>
                <p className="text-gray-900">{job.location}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Experience Level</h3>
                <p className="text-gray-900">{job.experience_level}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Job ID</h3>
                <p className="text-gray-900">{job.id}</p>
              </div>
            </div>
          </div>
          
          {job.has_jd && (
            <div className="bg-white rounded-xl shadow-soft p-6 md:p-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-1">Job Description</h2>
                  <p className="text-gray-500">Detailed requirements and responsibilities</p>
                </div>
                <Link 
                  to={`/jobs/${job.id}/jd`}
                  className="btn-outline text-sm py-1.5"
                >
                  Edit JD
                </Link>
              </div>
              
              <div className="prose max-w-none">
                {jdText.split('\n').map((paragraph, index) => (
                  paragraph ? <p key={index}>{paragraph}</p> : <br key={index} />
                ))}
              </div>
            </div>
          )}
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <div className="bg-white rounded-xl shadow-soft p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Actions</h2>
            
            <div className="space-y-3">
              <Link 
                to={`/jobs/${job.id}/jd`}
                className="btn-primary w-full justify-center flex items-center"
              >
                <FiFileText className="mr-2" />
                {job.has_jd ? 'Edit Job Description' : 'Add Job Description'}
              </Link>
              
              <Link 
                to={`/jobs/${job.id}/resumes`}
                className={`btn-secondary w-full justify-center flex items-center ${!job.has_jd ? 'opacity-50 cursor-not-allowed' : ''}`}
                onClick={e => !job.has_jd && e.preventDefault()}
              >
                <FiUpload className="mr-2" />
                Upload Resumes
              </Link>
              
              {job.resume_count > 0 && (
                <Link 
                  to={`/jobs/${job.id}/results`}
                  className="btn-accent w-full justify-center flex items-center"
                >
                  <FiBarChart2 className="mr-2" />
                  View Results
                </Link>
              )}

              <Link 
                to={`/jobs/${job.id}/shortlisted`}
                className="btn-outline w-full justify-center flex items-center"
              >
                <FiUsers className="mr-2" />
                Shortlisted Candidates
              </Link>
            </div>
            
            {!job.has_jd && (
              <div className="mt-6 p-4 bg-yellow-50 border border-yellow-100 rounded-lg">
                <p className="text-sm text-yellow-800">
                  Please add a job description before uploading resumes.
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default JobDetail
