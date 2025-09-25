import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  FiUsers, FiMail, FiPhone, FiCalendar, FiClock, FiSend, FiPlus, 
  FiEdit, FiTrash2, FiCheckCircle, FiX, FiArrowLeft, FiUserPlus 
} from 'react-icons/fi'
import apiService from '../services/api'

const ShortlistedCandidates = () => {
  const { jobId } = useParams()
  const [job, setJob] = useState(null)
  const [candidates, setCandidates] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showEmailForm, setShowEmailForm] = useState(false)
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  // Email form state
  const [emailForm, setEmailForm] = useState({
    interview_date: '',
    time_slots: [''],
    interview_link: '',
    hr_contact_email: '',
    hr_contact_phone: ''
  })

  // Add candidate form state
  const [showAddForm, setShowAddForm] = useState(false)
  const [newCandidate, setNewCandidate] = useState({
    candidate_name: '',
    email: '',
    phone: '',
    resume_filename: '',
    score: 0
  })

  useEffect(() => {
    fetchShortlistedCandidates()
  }, [jobId])

  const fetchShortlistedCandidates = async () => {
    try {
      setLoading(true)
      const data = await apiService.getShortlistedCandidates(jobId)
      setJob(data.job)
      setCandidates(data.candidates)
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleAddCandidate = async () => {
    try {
      await apiService.addShortlistedCandidate(jobId, newCandidate)

      setShowAddForm(false)
      setNewCandidate({
        candidate_name: '',
        email: '',
        phone: '',
        resume_filename: '',
        score: 0
      })
      fetchShortlistedCandidates()
    } catch (err) {
      setError(err.message)
    }
  }

  const handleRemoveCandidate = async (candidateId) => {
    try {
      await apiService.removeShortlistedCandidate(jobId, candidateId)
      fetchShortlistedCandidates()
    } catch (err) {
      setError(err.message)
    }
  }

  const handleAddTimeSlot = () => {
    setEmailForm(prev => ({
      ...prev,
      time_slots: [...prev.time_slots, '']
    }))
  }

  const handleRemoveTimeSlot = (index) => {
    if (emailForm.time_slots.length > 1) {
      setEmailForm(prev => ({
        ...prev,
        time_slots: prev.time_slots.filter((_, i) => i !== index)
      }))
    }
  }

  const handleTimeSlotChange = (index, value) => {
    setEmailForm(prev => ({
      ...prev,
      time_slots: prev.time_slots.map((slot, i) => i === index ? value : slot)
    }))
  }

  const handleSendEmails = async () => {
    try {
      setSending(true)
      await apiService.sendBulkShortlistEmails(jobId, {
        job_id: jobId,
        ...emailForm
      })

      setSent(true)
      setShowEmailForm(false)
    } catch (err) {
      setError(err.message)
    } finally {
      setSending(false)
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

  if (error) {
    return (
      <div className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      </div>
    )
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
              Emails Sent Successfully!
            </h2>
            <p className="text-gray-600 mb-6">
              All shortlisted candidates have been notified about their AI preliminary interviews.
            </p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => setSent(false)}
                className="btn-primary"
              >
                Back to Candidates
              </button>
              <Link
                to={`/jobs/${jobId}`}
                className="btn-outline"
              >
                Back to Job Details
              </Link>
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
          <div className="flex items-center">
            <Link
              to={`/jobs/${jobId}`}
              className="flex items-center text-gray-600 hover:text-gray-900 mr-4"
            >
              <FiArrowLeft className="h-5 w-5 mr-2" />
              Back to Job
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Shortlisted Candidates</h1>
              <p className="text-gray-600 mt-1">{job?.title} - {job?.department}</p>
            </div>
          </div>
          <div className="flex gap-2 mt-4 sm:mt-0">
            <button
              onClick={() => setShowAddForm(true)}
              className="btn-outline flex items-center"
            >
              <FiUserPlus className="mr-2" />
              Add Candidate
            </button>
            {candidates.length > 0 && (
              <button
                onClick={() => setShowEmailForm(true)}
                className="btn-primary flex items-center"
              >
                <FiSend className="mr-2" />
                Send Emails
              </button>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl shadow-soft p-6 text-white">
            <div className="flex items-center">
              <div className="p-3 bg-white/20 rounded-lg">
                <FiUsers className="h-6 w-6" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-medium mb-1">Total Shortlisted</h3>
                <p className="text-3xl font-bold">{candidates.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-soft p-6 text-white">
            <div className="flex items-center">
              <div className="p-3 bg-white/20 rounded-lg">
                <FiCalendar className="h-6 w-6" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-medium mb-1">Scheduled</h3>
                <p className="text-3xl font-bold">
                  {candidates.filter(c => c.interview_scheduled).length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl shadow-soft p-6 text-white">
            <div className="flex items-center">
              <div className="p-3 bg-white/20 rounded-lg">
                <FiClock className="h-6 w-6" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-medium mb-1">Pending</h3>
                <p className="text-3xl font-bold">
                  {candidates.filter(c => !c.interview_scheduled).length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Candidates List */}
        {candidates.length === 0 ? (
          <div className="bg-white rounded-xl shadow-soft p-8 text-center">
            <div className="mx-auto w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center mb-4">
              <FiUsers className="h-8 w-8 text-primary-500" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              No Shortlisted Candidates
            </h2>
            <p className="text-gray-500 mb-6">
              Add candidates to the shortlist to start sending interview invitations.
            </p>
            <button
              onClick={() => setShowAddForm(true)}
              className="btn-primary inline-flex items-center"
            >
              <FiUserPlus className="mr-2" />
              Add First Candidate
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {candidates.map((candidate, index) => (
              <motion.div
                key={candidate.id}
                className="bg-white rounded-xl shadow-soft p-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {candidate.candidate_name}
                    </h3>
                    <div className="flex flex-wrap items-center text-gray-500 text-sm gap-4 mb-3">
                      <div className="flex items-center">
                        <FiMail className="h-4 w-4 mr-1" />
                        <span>{candidate.email}</span>
                      </div>
                      {candidate.phone && (
                        <div className="flex items-center">
                          <FiPhone className="h-4 w-4 mr-1" />
                          <span>{candidate.phone}</span>
                        </div>
                      )}
                      <div className="flex items-center">
                        <span className="font-medium">Score:</span>
                        <span className="ml-1">{candidate.score}/100</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    {candidate.interview_scheduled ? (
                      <span className="badge-success">Scheduled</span>
                    ) : (
                      <span className="badge-warning">Pending</span>
                    )}
                    <button
                      onClick={() => handleRemoveCandidate(candidate.id)}
                      className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <FiTrash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {candidate.interview_scheduled && candidate.interview_time_slot && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <div className="flex items-center text-green-800">
                      <FiCalendar className="h-4 w-4 mr-2" />
                      <span className="font-medium">Interview Scheduled:</span>
                      <span className="ml-2">{candidate.interview_time_slot}</span>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}

        {/* Add Candidate Modal */}
        {showAddForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <motion.div
              className="bg-white rounded-xl shadow-medium p-6 w-full max-w-md"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Add Candidate</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="label">Candidate Name *</label>
                  <input
                    type="text"
                    value={newCandidate.candidate_name}
                    onChange={(e) => setNewCandidate(prev => ({ ...prev, candidate_name: e.target.value }))}
                    className="input"
                    placeholder="John Doe"
                  />
                </div>
                
                <div>
                  <label className="label">Email *</label>
                  <input
                    type="email"
                    value={newCandidate.email}
                    onChange={(e) => setNewCandidate(prev => ({ ...prev, email: e.target.value }))}
                    className="input"
                    placeholder="john.doe@example.com"
                  />
                </div>
                
                <div>
                  <label className="label">Phone</label>
                  <input
                    type="tel"
                    value={newCandidate.phone}
                    onChange={(e) => setNewCandidate(prev => ({ ...prev, phone: e.target.value }))}
                    className="input"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
                
                <div>
                  <label className="label">Resume Filename</label>
                  <input
                    type="text"
                    value={newCandidate.resume_filename}
                    onChange={(e) => setNewCandidate(prev => ({ ...prev, resume_filename: e.target.value }))}
                    className="input"
                    placeholder="john_doe_resume.pdf"
                  />
                </div>
                
                <div>
                  <label className="label">Score (0-100)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={newCandidate.score}
                    onChange={(e) => setNewCandidate(prev => ({ ...prev, score: parseInt(e.target.value) || 0 }))}
                    className="input"
                    placeholder="85"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={handleAddCandidate}
                  disabled={!newCandidate.candidate_name || !newCandidate.email}
                  className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Add Candidate
                </button>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="btn-outline flex-1"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {/* Send Emails Modal */}
        {showEmailForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <motion.div
              className="bg-white rounded-xl shadow-medium p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Send Interview Emails</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="label">Interview Date *</label>
                  <input
                    type="date"
                    value={emailForm.interview_date}
                    onChange={(e) => setEmailForm(prev => ({ ...prev, interview_date: e.target.value }))}
                    className="input"
                    required
                  />
                </div>

                <div>
                  <label className="label">Time Slots *</label>
                  <div className="space-y-2">
                    {emailForm.time_slots.map((slot, index) => (
                      <div key={index} className="flex gap-2">
                        <input
                          type="text"
                          value={slot}
                          onChange={(e) => handleTimeSlotChange(index, e.target.value)}
                          className="input flex-1"
                          placeholder="10:00 AM - 11:00 AM PST"
                        />
                        {emailForm.time_slots.length > 1 && (
                          <button
                            onClick={() => handleRemoveTimeSlot(index)}
                            className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg"
                          >
                            <FiX className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    ))}
                    <button
                      onClick={handleAddTimeSlot}
                      className="btn-outline text-sm py-2 px-4"
                    >
                      <FiPlus className="mr-2" />
                      Add Time Slot
                    </button>
                  </div>
                </div>

                <div>
                  <label className="label">Interview Link *</label>
                  <input
                    type="url"
                    value={emailForm.interview_link}
                    onChange={(e) => setEmailForm(prev => ({ ...prev, interview_link: e.target.value }))}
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
                      value={emailForm.hr_contact_email}
                      onChange={(e) => setEmailForm(prev => ({ ...prev, hr_contact_email: e.target.value }))}
                      className="input"
                      placeholder="hr@techcorp.com"
                    />
                  </div>
                  <div>
                    <label className="label">HR Contact Phone</label>
                    <input
                      type="tel"
                      value={emailForm.hr_contact_phone}
                      onChange={(e) => setEmailForm(prev => ({ ...prev, hr_contact_phone: e.target.value }))}
                      className="input"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-medium text-blue-900 mb-2">Email Preview</h4>
                  <p className="text-sm text-blue-800">
                    This will send personalized AI interview invitations to <strong>{candidates.length} candidates</strong>.
                    Time slots will be automatically assigned to candidates in order.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={handleSendEmails}
                  disabled={sending || !emailForm.interview_date || !emailForm.interview_link || emailForm.time_slots.some(slot => !slot.trim())}
                  className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FiSend className="mr-2" />
                  {sending ? 'Sending...' : `Send to ${candidates.length} Candidates`}
                </button>
                <button
                  onClick={() => setShowEmailForm(false)}
                  className="btn-outline flex-1"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ShortlistedCandidates
