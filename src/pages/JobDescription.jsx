import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowLeft, FiUpload, FiFile } from 'react-icons/fi'
import apiService from '../services/api'

const JobDescription = () => {
  const { jobId } = useParams()
  const navigate = useNavigate()

  const [job, setJob] = useState(null)
  const [jdText, setJdText] = useState('')
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)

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

  const handleTextChange = (e) => {
    setJdText(e.target.value)
  }

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0])
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!jobId) return

    setSubmitting(true)
    setError(null)
    setSuccess(null)

    try {
      // Make sure we have either text or file
      if (!file && !jdText.trim()) {
        setError('Please provide a job description text or upload a file.')
        setSubmitting(false)
        return
      }

      if (file) {
        console.log('Uploading file:', file)
        await apiService.uploadJobDescriptionFile(jobId, file)
      } else {
        console.log('Uploading text of length:', jdText.length)
        await apiService.uploadJobDescription(jobId, jdText)
      }

      setSuccess('Job description saved successfully!')

      // Refresh job data
      const updatedJob = await apiService.getJob(jobId)
      setJob(updatedJob)

      setSubmitting(false)

      // Redirect after a short delay
      setTimeout(() => {
        navigate(`/jobs/${jobId}/resumes`)
      }, 1500)

    } catch (err) {
      console.error('Error saving job description:', err)
      if (err.response && err.response.data && err.response.data.detail) {
        setError(`Failed to save job description: ${err.response.data.detail}`)
      } else {
        setError('Failed to save job description. Please try again.')
      }
      setSubmitting(false)
    }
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

  if (!job) {
    return (
      <div className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          Job not found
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
        <h1 className="text-2xl font-bold text-gray-900">
          {job.has_jd ? 'Edit Job Description' : 'Add Job Description'}
        </h1>
      </div>

      <motion.div
        className="bg-white rounded-xl shadow-soft p-6 md:p-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-3xl mx-auto">
          {error && (
            <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
              {success}
            </div>
          )}

          <div className="mb-6">
            <h2 className="text-lg font-medium text-gray-900 mb-1">
              {job.title}
            </h2>
            <div className="text-sm text-gray-500">
              {job.department} • {job.location} • {job.experience_level}
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <label htmlFor="jd_text" className="label">
                Job Description
              </label>
              <textarea
                id="jd_text"
                value={jdText}
                onChange={handleTextChange}
                className="input min-h-[300px]"
                placeholder="Enter the full job description here..."
              />
              <p className="mt-2 text-sm text-gray-500">
                Provide a detailed job description including responsibilities, requirements, and qualifications.
              </p>
            </div>

            <div className="mb-8">
              <div className="label">Or Upload a File</div>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg">
                <div className="space-y-1 text-center">
                  <FiUpload className="mx-auto h-12 w-12 text-gray-400" />
                  <div className="flex text-sm text-gray-600">
                    <label
                      htmlFor="file-upload"
                      className="relative cursor-pointer bg-white rounded-md font-medium text-primary-600 hover:text-primary-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary-500"
                    >
                      <span>Upload a file</span>
                      <input
                        id="file-upload"
                        name="file-upload"
                        type="file"
                        className="sr-only"
                        accept=".txt"
                        onChange={handleFileChange}
                      />
                    </label>
                    <p className="pl-1">or drag and drop</p>
                  </div>
                  <p className="text-xs text-gray-500">
                    TXT file up to 10MB
                  </p>
                </div>
              </div>
              {file && (
                <div className="mt-2 flex items-center text-sm text-gray-700">
                  <FiFile className="mr-2 text-gray-500" />
                  {file.name}
                </div>
              )}
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="btn-outline mr-4"
                disabled={submitting}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-primary"
                disabled={submitting}
              >
                {submitting ? (
                  <span className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Saving...
                  </span>
                ) : (
                  'Save Job Description'
                )}
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  )
}

export default JobDescription
