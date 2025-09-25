import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiSend, FiEye, FiUser, FiBriefcase, FiMapPin, FiStar, FiCalendar, FiClock, FiMail, FiPhone, FiCheckCircle } from 'react-icons/fi'
import ShortlistEmailTemplate from '../components/ShortlistEmailTemplate'
import apiService from '../services/api'

const ShortlistNotification = () => {
  const [formData, setFormData] = useState({
    candidate_email: '',
    candidate_name: '',
    job_title: '',
    company_name: '',
    department: '',
    location: '',
    experience_level: '',
    interview_date: '',
    interview_time: '',
    interview_link: '',
    job_description: '',
    hr_contact_email: '',
    hr_contact_phone: ''
  })
  
  const [previewMode, setPreviewMode] = useState(true)
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState(null)

  // Set default values
  useEffect(() => {
    const today = new Date()
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)
    
    setFormData(prev => ({
      ...prev,
      company_name: 'CrayonData',
      department: 'Engineering',
      location: 'San Francisco, CA',
      experience_level: 'Senior',
      interview_date: tomorrow.toISOString().split('T')[0], // Format: yyyy-MM-dd
      interview_time: '2:00 PM - 3:00 PM PST',
      interview_link: 'https://meet.techcorp.com/ai-interview-123',
      hr_contact_email: 'hr@techcorp.com',
      hr_contact_phone: '+1 (555) 123-4567'
    }))
  }, [])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSendNotification = async () => {
    try {
      setSending(true)
      setError(null)
      
      await apiService.sendShortlistNotification(formData)
      setSent(true)
      
    } catch (err) {
      setError(err.message)
    } finally {
      setSending(false)
    }
  }

  const resetForm = () => {
    setFormData({
      candidate_email: '',
      candidate_name: '',
      job_title: '',
      company_name: 'CrayonData',
      department: 'Engineering',
      location: 'San Francisco, CA',
      experience_level: 'Senior',
      interview_date: '',
      interview_time: '',
      interview_link: '',
      job_description: '',
      hr_contact_email: 'hr@techcorp.com',
      hr_contact_phone: '+1 (555) 123-4567'
    })
    setSent(false)
    setError(null)
  }

  if (sent) {
    return (
      <div className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <motion.div
            className="bg-white rounded-xl shadow-soft p-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FiCheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              Notification Sent Successfully!
            </h2>
            <p className="text-gray-600 mb-6">
              The shortlist notification has been sent to {formData.candidate_email}
            </p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={resetForm}
                className="btn-primary"
              >
                Send Another
              </button>
              <button
                onClick={() => setSent(false)}
                className="btn-outline"
              >
                Edit & Resend
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Shortlist Notification</h1>
            <p className="text-gray-600 mt-1">Send AI preliminary interview invitations to shortlisted candidates</p>
          </div>
          <div className="flex gap-2 mt-4 sm:mt-0">
            <Link
              to="/email-demo"
              className="btn-outline flex items-center"
            >
              <FiEye className="mr-2" />
              View Demo
            </Link>
            <button
              onClick={() => setPreviewMode(!previewMode)}
              className={`btn ${previewMode ? 'btn-primary' : 'btn-outline'} flex items-center`}
            >
              <FiEye className="mr-2" />
              {previewMode ? 'Edit Form' : 'Preview Email'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form */}
          <div className={`${previewMode ? 'hidden lg:block' : ''}`}>
            <div className="bg-white rounded-xl shadow-soft p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Candidate Information</h2>
              
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Candidate Name *</label>
                    <input
                      type="text"
                      name="candidate_name"
                      value={formData.candidate_name}
                      onChange={handleInputChange}
                      className="input"
                      placeholder="John Doe"
                      required
                    />
                  </div>
                  <div>
                    <label className="label">Email Address *</label>
                    <input
                      type="email"
                      name="candidate_email"
                      value={formData.candidate_email}
                      onChange={handleInputChange}
                      className="input"
                      placeholder="john.doe@example.com"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="label">Job Title *</label>
                  <input
                    type="text"
                    name="job_title"
                    value={formData.job_title}
                    onChange={handleInputChange}
                    className="input"
                    placeholder="Senior Software Engineer"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Company Name *</label>
                    <input
                      type="text"
                      name="company_name"
                      value={formData.company_name}
                      onChange={handleInputChange}
                      className="input"
                      placeholder="CrayonData"
                      required
                    />
                  </div>
                  <div>
                    <label className="label">Department *</label>
                    <input
                      type="text"
                      name="department"
                      value={formData.department}
                      onChange={handleInputChange}
                      className="input"
                      placeholder="Engineering"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Location *</label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      className="input"
                      placeholder="San Francisco, CA"
                      required
                    />
                  </div>
                  <div>
                    <label className="label">Experience Level *</label>
                    <select
                      name="experience_level"
                      value={formData.experience_level}
                      onChange={handleInputChange}
                      className="input"
                      required
                    >
                      <option value="">Select Level</option>
                      <option value="Entry">Entry Level</option>
                      <option value="Mid">Mid Level</option>
                      <option value="Senior">Senior Level</option>
                      <option value="Lead">Lead Level</option>
                      <option value="Principal">Principal Level</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Interview Date *</label>
                    <input
                      type="date"
                      name="interview_date"
                      value={formData.interview_date}
                      onChange={handleInputChange}
                      className="input"
                      required
                    />
                  </div>
                  <div>
                    <label className="label">Interview Time *</label>
                    <input
                      type="text"
                      name="interview_time"
                      value={formData.interview_time}
                      onChange={handleInputChange}
                      className="input"
                      placeholder="2:00 PM - 3:00 PM PST"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="label">Interview Link *</label>
                  <input
                    type="url"
                    name="interview_link"
                    value={formData.interview_link}
                    onChange={handleInputChange}
                    className="input"
                    placeholder="https://meet.techcorp.com/ai-interview-123"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label">HR Contact Email</label>
                    <input
                      type="email"
                      name="hr_contact_email"
                      value={formData.hr_contact_email}
                      onChange={handleInputChange}
                      className="input"
                      placeholder="hr@techcorp.com"
                    />
                  </div>
                  <div>
                    <label className="label">HR Contact Phone</label>
                    <input
                      type="tel"
                      name="hr_contact_phone"
                      value={formData.hr_contact_phone}
                      onChange={handleInputChange}
                      className="input"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                </div>

                <div>
                  <label className="label">Job Description</label>
                  <textarea
                    name="job_description"
                    value={formData.job_description}
                    onChange={handleInputChange}
                    className="input"
                    rows="4"
                    placeholder="Brief job description or additional context..."
                  />
                </div>
              </div>

              {error && (
                <div className="mt-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                  {error}
                </div>
              )}

              <div className="mt-6 flex gap-4">
                <button
                  onClick={handleSendNotification}
                  disabled={sending || !formData.candidate_name || !formData.candidate_email || !formData.job_title}
                  className="btn-primary flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FiSend className="mr-2" />
                  {sending ? 'Sending...' : 'Send Notification'}
                </button>
                <button
                  onClick={resetForm}
                  className="btn-outline"
                >
                  Reset Form
                </button>
              </div>
            </div>
          </div>

          {/* Preview */}
          <div className={`${!previewMode ? 'hidden lg:block' : ''}`}>
            <div className="bg-white rounded-xl shadow-soft p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Email Preview</h2>
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                <ShortlistEmailTemplate {...formData} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ShortlistNotification
