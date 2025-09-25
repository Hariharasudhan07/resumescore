import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowLeft, FiDownload, FiStar, FiFilter, FiChevronDown, FiChevronUp, FiMail, FiPhone, FiCheckCircle, FiUsers } from 'react-icons/fi'
import apiService from '../services/api'

const Results = () => {
  const { jobId } = useParams()
  const navigate = useNavigate()
  
  const [job, setJob] = useState(null)
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [sortBy, setSortBy] = useState('score')
  const [sortOrder, setSortOrder] = useState('desc')
  const [filterShortlisted, setFilterShortlisted] = useState(null)
  const [expandedResult, setExpandedResult] = useState(null)
  const [comparisonMode, setComparisonMode] = useState(false)
  const [shortlistMessage, setShortlistMessage] = useState(null)

  useEffect(() => {
    const fetchResults = async () => {
      if (!jobId) return
      
      try {
        setLoading(true)
        const data = await apiService.getResults(jobId)
        setJob(data.job)
        setResults(data.results)
        setError(null)
      } catch (err) {
        console.error('Error fetching results:', err)
        setError('Failed to load results. Please try again later.')
      } finally {
        setLoading(false)
      }
    }

    fetchResults()
  }, [jobId])

  const handleShortlistToggle = async (filename, shortlisted) => {
    if (!jobId) return
    
    try {
      await apiService.updateShortlist(jobId, filename, shortlisted)
      
      // If shortlisting, also add to shortlisted candidates database
      if (shortlisted) {
        const result = results.find(r => r.filename === filename)
        
        // Check if we have the minimum required contact information
        if (result) {
          const hasContactInfo = result.candidate_name && result.email
          
          if (hasContactInfo) {
            // We have contact info, add to shortlisted candidates
            try {
              const candidateData = {
                candidate_name: result.candidate_name,
                email: result.email,
                phone: result.phone || '',
                resume_filename: filename,
                score: result.score
              }
              console.log('Sending candidate data:', candidateData)
              await apiService.addShortlistedCandidate(jobId, candidateData)
              console.log(`Successfully added ${result.candidate_name} to shortlisted candidates`)
              setShortlistMessage({
                type: 'success',
                text: `Successfully added ${result.candidate_name} to shortlisted candidates!`
              })
              setTimeout(() => setShortlistMessage(null), 3000)
            } catch (error) {
              console.error('Error adding to shortlisted candidates:', error)
              // Show user-friendly error message
              if (error.response?.status === 422) {
                alert(`Failed to add candidate to shortlist: Invalid data format. Please check the candidate information.`)
              } else {
                alert(`Failed to add candidate to shortlist: ${error.message}`)
              }
            }
          } else {
            // Missing contact info, still shortlist but show warning
            console.warn(`Shortlisting ${filename} but missing contact information (name: ${result.candidate_name}, email: ${result.email})`)
            
            // Try to add with available information or defaults
            try {
              const candidateData = {
                candidate_name: result.candidate_name || filename.replace('.pdf', '').replace('.docx', '').replace('.txt', ''),
                email: result.email || 'no-email@example.com',
                phone: result.phone || '',
                resume_filename: filename,
                score: result.score
              }
              console.log('Sending fallback candidate data:', candidateData)
              await apiService.addShortlistedCandidate(jobId, candidateData)
              console.log(`Added ${filename} to shortlisted candidates with limited contact info`)
              setShortlistMessage({
                type: 'warning',
                text: `Added ${filename} to shortlisted candidates but contact info may be incomplete. Please verify in the shortlisted candidates page.`
              })
              setTimeout(() => setShortlistMessage(null), 5000)
            } catch (error) {
              console.error('Error adding to shortlisted candidates:', error)
              if (error.response?.status === 422) {
                alert(`Added to shortlist but failed to add to candidates list: Invalid data format. Please add contact information manually.`)
              } else {
                alert(`Added to shortlist but failed to add to candidates list. Please add contact information manually.`)
              }
            }
          }
        }
      } else {
        // If unshortlisting, remove from shortlisted candidates database
        try {
          const shortlistedCandidates = await apiService.getShortlistedCandidates(jobId)
          const candidate = shortlistedCandidates.candidates.find(c => c.resume_filename === filename)
          if (candidate) {
            await apiService.removeShortlistedCandidate(jobId, candidate.id)
            console.log(`Removed ${candidate.candidate_name} from shortlisted candidates`)
            setShortlistMessage({
              type: 'info',
              text: `Removed ${candidate.candidate_name} from shortlisted candidates`
            })
            setTimeout(() => setShortlistMessage(null), 3000)
          }
        } catch (error) {
          console.error('Error removing from shortlisted candidates:', error)
        }
      }
      
      // Update local state
      setResults(prev => 
        prev.map(result => 
          result.filename === filename 
            ? { ...result, shortlisted } 
            : result
        )
      )
    } catch (err) {
      console.error('Error updating shortlist status:', err)
      alert(`Failed to update shortlist status: ${err.message}`)
    }
  }

  const toggleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')
    } else {
      setSortBy(field)
      setSortOrder('desc')
    }
  }

  const toggleExpand = (filename) => {
    setExpandedResult(prev => prev === filename ? null : filename)
  }

  const filteredResults = results.filter(result => 
    filterShortlisted === null || result.shortlisted === filterShortlisted
  )

  const sortedResults = [...filteredResults].sort((a, b) => {
    if (sortBy === 'score') {
      return sortOrder === 'asc' ? a.score - b.score : b.score - a.score
    } else {
      return sortOrder === 'asc' 
        ? a.filename.localeCompare(b.filename) 
        : b.filename.localeCompare(a.filename)
    }
  })

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-blue-600'
    if (score >= 40) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getScoreBgColor = (score) => {
    if (score >= 80) return 'bg-green-100'
    if (score >= 60) return 'bg-blue-100'
    if (score >= 40) return 'bg-yellow-100'
    return 'bg-red-100'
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

  if (error || !job) {
    return (
      <div className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error || 'Job not found'}
        </div>
      </div>
    )
  }

  if (results.length === 0) {
    return (
      <div className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center mb-8">
          <button
            onClick={() => navigate(-1)}
            className="mr-4 p-2 rounded-full hover:bg-gray-100"
          >
            <FiArrowLeft className="h-5 w-5 text-gray-500" />
          </button>
          <h1 className="text-2xl font-bold text-gray-900">Results</h1>
        </div>
        
        <div className="bg-white rounded-xl shadow-soft p-8 text-center">
          <div className="mx-auto w-16 h-16 bg-yellow-50 rounded-full flex items-center justify-center mb-4">
            <FiFilter className="h-8 w-8 text-yellow-500" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">No results found</h2>
          <p className="text-gray-500 mb-6">Upload resumes to see screening results</p>
          <Link to={`/jobs/${jobId}/resumes`} className="btn-primary inline-flex items-center">
            Upload Resumes
          </Link>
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
        <h1 className="text-2xl font-bold text-gray-900">Screening Results</h1>
      </div>

      {/* Shortlist Message */}
      {shortlistMessage && (
        <motion.div
          className={`mb-6 p-4 rounded-lg ${
            shortlistMessage.type === 'success' 
              ? 'bg-green-50 border border-green-200 text-green-800'
              : shortlistMessage.type === 'warning'
              ? 'bg-yellow-50 border border-yellow-200 text-yellow-800'
              : 'bg-blue-50 border border-blue-200 text-blue-800'
          }`}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
        >
          <div className="flex items-center">
            <div className="flex-shrink-0">
              {shortlistMessage.type === 'success' && (
                <FiCheckCircle className="h-5 w-5 text-green-400" />
              )}
              {shortlistMessage.type === 'warning' && (
                <FiStar className="h-5 w-5 text-yellow-400" />
              )}
              {shortlistMessage.type === 'info' && (
                <FiUsers className="h-5 w-5 text-blue-400" />
              )}
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium">{shortlistMessage.text}</p>
            </div>
          </div>
        </motion.div>
      )}

      <div className="mb-6">
        <div className="bg-white rounded-xl shadow-soft p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-1">
            {job.title}
          </h2>
          <div className="text-sm text-gray-500 mb-4">
            {job.department} • {job.location} • {job.experience_level}
          </div>
          
          <div className="flex flex-wrap gap-4">
            <div className="bg-primary-50 rounded-lg px-4 py-3">
              <div className="text-sm text-primary-700 font-medium">Total Resumes</div>
              <div className="text-2xl font-bold text-primary-900">{results.length}</div>
            </div>
            
            <div className="bg-green-50 rounded-lg px-4 py-3">
              <div className="text-sm text-green-700 font-medium">Shortlisted</div>
              <div className="text-2xl font-bold text-green-900">
                {results.filter(r => r.shortlisted).length}
              </div>
            </div>
            
            <div className="bg-yellow-50 rounded-lg px-4 py-3">
              <div className="text-sm text-yellow-700 font-medium">Average Score</div>
              <div className="text-2xl font-bold text-yellow-900">
                {Math.round(results.reduce((sum, r) => sum + r.score, 0) / results.length)}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-soft overflow-hidden">
        <div className="p-4 border-b border-gray-200 flex flex-wrap gap-4 items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => toggleSort('score')}
              className={`flex items-center px-3 py-1.5 rounded ${
                sortBy === 'score' ? 'bg-gray-100' : 'hover:bg-gray-50'
              }`}
            >
              Sort by Score
              {sortBy === 'score' && (
                sortOrder === 'desc' ? <FiChevronDown className="ml-1" /> : <FiChevronUp className="ml-1" />
              )}
            </button>
            
            <button
              onClick={() => toggleSort('filename')}
              className={`flex items-center px-3 py-1.5 rounded ${
                sortBy === 'filename' ? 'bg-gray-100' : 'hover:bg-gray-50'
              }`}
            >
              Sort by Name
              {sortBy === 'filename' && (
                sortOrder === 'desc' ? <FiChevronDown className="ml-1" /> : <FiChevronUp className="ml-1" />
              )}
            </button>
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setComparisonMode(prev => !prev)}
              className={`px-3 py-1.5 rounded text-sm ${comparisonMode ? 'bg-blue-100 text-blue-800 font-medium' : 'hover:bg-gray-50'}`}
            >
              {comparisonMode ? 'Hide Comparison' : 'Show Comparison'}
            </button>
            <button
              onClick={() => setFilterShortlisted(null)}
              className={`px-3 py-1.5 rounded text-sm ${
                filterShortlisted === null ? 'bg-gray-100 font-medium' : 'hover:bg-gray-50'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilterShortlisted(true)}
              className={`px-3 py-1.5 rounded text-sm ${
                filterShortlisted === true ? 'bg-green-100 text-green-800 font-medium' : 'hover:bg-gray-50'
              }`}
            >
              Shortlisted
            </button>
            <button
              onClick={() => setFilterShortlisted(false)}
              className={`px-3 py-1.5 rounded text-sm ${
                filterShortlisted === false ? 'bg-gray-100 font-medium' : 'hover:bg-gray-50'
              }`}
            >
              Not Shortlisted
            </button>
          </div>
          
          <div className="flex items-center">
            <Link
              to={`/jobs/${jobId}/shortlisted`}
              className="btn-primary text-sm py-2 px-4 flex items-center"
            >
              <FiUsers className="mr-2" />
              View Shortlisted Candidates
            </Link>
          </div>
        </div>
        
        <motion.div 
          className="divide-y divide-gray-200"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {sortedResults.map((result) => (
            <motion.div 
              key={result.filename}
              className={`p-4 ${result.shortlisted ? 'bg-green-50' : 'bg-white'}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div 
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${getScoreBgColor(result.score)} ${getScoreColor(result.score)}`}
                  >
                    {result.score}
                  </div>
                  <div className="ml-4 flex-1">
                    <h3 className="text-lg font-medium text-gray-900">
                      {result.candidate_name || result.filename}
                    </h3>
                    <div className="text-sm text-gray-500 mb-2">
                      {result.candidate_name ? result.filename : ''}
                    </div>
                    
                    {/* Contact Information */}
                    {(result.email || result.phone) && (
                      <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                        {result.email && (
                          <div className="flex items-center gap-1">
                            <FiMail className="h-4 w-4 text-gray-400" />
                            <span className="hover:text-gray-900">{result.email}</span>
                          </div>
                        )}
                        {result.phone && (
                          <div className="flex items-center gap-1">
                            <FiPhone className="h-4 w-4 text-gray-400" />
                            <span className="hover:text-gray-900">{result.phone}</span>
                          </div>
                        )}
                      </div>
                    )}
                    
                    {/* Comparison chips */}
                    {comparisonMode && (
                      <div className="mt-2 flex flex-wrap gap-2 text-xs text-gray-600">
                        {typeof result.rank === 'number' && (
                          <span className="px-2 py-0.5 bg-gray-100 rounded">Rank #{result.rank}</span>
                        )}
                        {typeof result.percentile === 'number' && (
                          <span className="px-2 py-0.5 bg-gray-100 rounded">Top {Math.round(result.percentile)}%</span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => handleShortlistToggle(result.filename, !result.shortlisted)}
                    className={`p-2 rounded-full ${
                      result.shortlisted 
                        ? 'text-yellow-500 bg-yellow-50 hover:bg-yellow-100' 
                        : 'text-gray-400 hover:text-yellow-500 hover:bg-yellow-50'
                    }`}
                  >
                    <FiStar className="h-5 w-5" />
                  </button>
                  
                  <button
                    onClick={() => toggleExpand(result.filename)}
                    className="p-2 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-50"
                  >
                    {expandedResult === result.filename ? <FiChevronUp /> : <FiChevronDown />}
                  </button>
                </div>
              </div>
              
            {expandedResult === result.filename && (
                <div className="mt-4 pl-16">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="text-sm font-medium text-gray-700 mb-3">Evaluation</h4>
                    {/* Category breakdown */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
                      <CategoryScore label="Skill match" value={result.skill_match} />
                      <CategoryScore label="Relevant experience" value={result.relevant_experience} />
                      <CategoryScore label="Domain alignment" value={result.domain_alignment} />
                      <CategoryScore label="Education" value={result.education} />
                      <CategoryScore label="Location" value={result.location_match} />
                      <CategoryScore label="Overall fit" value={result.overall_fit ?? result.score} />
                    </div>
                    {/* Explainability */}
                    <div className="mt-2 text-gray-600">
                      {result.reason}
                    </div>
                  {/* Contact info */}
                  {(result.email || result.phone) && (
                    <div className="mt-4">
                      <h4 className="text-sm font-medium text-gray-700 mb-3">Contact Information</h4>
                      <div className="flex flex-wrap gap-4">
                        {result.email && (
                          <div className="flex items-center gap-2 text-sm text-gray-700">
                            <FiMail className="h-4 w-4 text-gray-400" />
                            <a 
                              href={`mailto:${result.email}`}
                              className="text-blue-600 hover:text-blue-800 hover:underline"
                            >
                              {result.email}
                            </a>
                          </div>
                        )}
                        {result.phone && (
                          <div className="flex items-center gap-2 text-sm text-gray-700">
                            <FiPhone className="h-4 w-4 text-gray-400" />
                            <a 
                              href={`tel:${result.phone}`}
                              className="text-blue-600 hover:text-blue-800 hover:underline"
                            >
                              {result.phone}
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

export default Results

// Helper component for category chips
function CategoryScore({ label, value }) {
  if (typeof value !== 'number') return (
    <div className="bg-white border border-dashed border-gray-200 rounded p-3 text-sm text-gray-400">
      {label}
    </div>
  )
  const color = value >= 80 ? 'text-green-700 bg-green-100' : value >= 60 ? 'text-blue-700 bg-blue-100' : value >= 40 ? 'text-yellow-700 bg-yellow-100' : 'text-red-700 bg-red-100'
  return (
    <div className={`rounded p-3 flex items-center justify-between ${color}`}>
      <span className="text-sm font-medium">{label}</span>
      <span className="text-base font-semibold">{value}</span>
    </div>
  )
}
