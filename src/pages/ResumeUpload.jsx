import { useState, useEffect, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowLeft, FiUpload, FiFile, FiX, FiCheck } from 'react-icons/fi'
import apiService from '../services/api'

const ResumeUpload = () => {
  const { jobId } = useParams()
  const navigate = useNavigate()

  const [job, setJob] = useState(null)
  const [files, setFiles] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)
  const [uploadProgress, setUploadProgress] = useState(0)

  useEffect(() => {
    const fetchJobDetails = async () => {
      if (!jobId) return

      try {
        setLoading(true)
        const jobData = await apiService.getJob(jobId)
        setJob(jobData)

        if (!jobData.has_jd) {
          navigate(`/jobs/${jobId}/jd`)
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
  }, [jobId, navigate])

  const onDrop = useCallback((acceptedFiles) => {
    const validFiles = acceptedFiles.filter(file =>
      file.type === 'application/pdf' ||
      file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
      file.type === 'text/plain'
    )

    if (validFiles.length !== acceptedFiles.length) {
      setError('Some files were rejected. Only PDF, DOCX, and TXT files are allowed.')
    }

    setFiles(prev => [...prev, ...validFiles])
  }, [])

  const handleFileChange = (e) => {
    if (e.target.files) {
      const fileArray = Array.from(e.target.files)
      onDrop(fileArray)
    }
  }

  const removeFile = (index) => {
    setFiles(prev => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!jobId || files.length === 0) return

    setSubmitting(true)
    setError(null)
    setSuccess(null)

    try {
      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval)
            return 90
          }
          return prev + 10
        })
      }, 500)

      await apiService.uploadResumes(jobId, files)

      clearInterval(progressInterval)
      setUploadProgress(100)

      setSuccess(`Successfully uploaded ${files.length} resume${files.length > 1 ? 's' : ''}!`)

      // Refresh job data
      const updatedJob = await apiService.getJob(jobId)
      setJob(updatedJob)

      setSubmitting(false)

      // Redirect after a short delay
      setTimeout(() => {
        navigate(`/jobs/${jobId}/results`)
      }, 1500)

    } catch (err) {
      console.error('Error uploading resumes:', err)

      // Check for specific error messages
      if (err.response && err.response.data) {
        const errorData = err.response.data;

        // Check for Groq API key error
        if (errorData.detail && errorData.detail.includes("GROQ_API_KEY")) {
          setError('Failed to process resumes: The Groq API key is missing. Please contact the administrator to set up the API key.');
        } else if (errorData.detail) {
          setError(`Failed to upload resumes: ${errorData.detail}`);
        } else {
          setError('Failed to upload resumes. Please try again.');
        }
      } else if (err.message && err.message.includes("GROQ_API_KEY")) {
        setError('Failed to process resumes: The Groq API key is missing. Please contact the administrator to set up the API key.');
      } else {
        setError('Failed to upload resumes. Please try again.');
      }

      setUploadProgress(0)
      setSubmitting(false)
    }
  }

  const handleDragOver = (e) => {
    e.preventDefault()
  }

  const handleDrop = (e) => {
    e.preventDefault()
    if (e.dataTransfer.files) {
      const fileArray = Array.from(e.dataTransfer.files)
      onDrop(fileArray)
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
        <h1 className="text-2xl font-bold text-gray-900">Upload Resumes</h1>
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
            <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg flex items-center">
              <FiCheck className="h-5 w-5 mr-2" />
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
              <div
                className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg"
                onDragOver={handleDragOver}
                onDrop={handleDrop}
              >
                <div className="space-y-1 text-center">
                  <FiUpload className="mx-auto h-12 w-12 text-gray-400" />
                  <div className="flex text-sm text-gray-600">
                    <label
                      htmlFor="file-upload"
                      className="relative cursor-pointer bg-white rounded-md font-medium text-primary-600 hover:text-primary-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary-500"
                    >
                      <span>Upload resumes</span>
                      <input
                        id="file-upload"
                        name="file-upload"
                        type="file"
                        className="sr-only"
                        accept=".pdf,.docx,.txt"
                        multiple
                        onChange={handleFileChange}
                        disabled={submitting}
                      />
                    </label>
                    <p className="pl-1">or drag and drop</p>
                  </div>
                  <p className="text-xs text-gray-500">
                    PDF, DOCX, TXT files up to 10MB each
                  </p>
                </div>
              </div>
            </div>

            {files.length > 0 && (
              <div className="mb-8">
                <h3 className="text-sm font-medium text-gray-700 mb-3">
                  Selected Files ({files.length})
                </h3>
                <ul className="divide-y divide-gray-200 border border-gray-200 rounded-lg overflow-hidden">
                  {files.map((file, index) => (
                    <li key={index} className="px-4 py-3 flex items-center justify-between bg-white">
                      <div className="flex items-center">
                        <FiFile className="h-5 w-5 text-gray-400 mr-3" />
                        <span className="text-sm text-gray-900 truncate max-w-xs">
                          {file.name}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFile(index)}
                        className="text-gray-400 hover:text-gray-500"
                        disabled={submitting}
                      >
                        <FiX className="h-5 w-5" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {submitting && (
              <div className="mb-6">
                <div className="flex justify-between text-sm font-medium text-gray-700 mb-1">
                  <span>Uploading...</span>
                  <span>{uploadProgress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div
                    className="bg-primary-600 h-2.5 rounded-full transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  ></div>
                </div>
              </div>
            )}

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
                disabled={submitting || files.length === 0}
              >
                {submitting ? 'Processing...' : 'Upload and Process'}
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  )
}

export default ResumeUpload
