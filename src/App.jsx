import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiFileText, FiUpload, FiBarChart2, FiArrowRight } from 'react-icons/fi'

// Import components
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Dashboard from './pages/Dashboard'
import Jobs from './pages/Jobs'
import JobCreate from './pages/JobCreate'
import JobDetail from './pages/JobDetail'
import JobDescription from './pages/JobDescription'
import ResumeUpload from './pages/ResumeUpload'
import Results from './pages/Results'
import ShortlistNotification from './pages/ShortlistNotification'
import ShortlistedCandidates from './pages/ShortlistedCandidates'
import EmailDemo from './pages/EmailDemo'
import NotFound from './pages/NotFound'
import Interview from './pages/Interview'
import HRInterviews from './pages/HRInterviews'

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/jobs/create" element={<JobCreate />} />
            <Route path="/jobs/:jobId" element={<JobDetail />} />
            <Route path="/jobs/:jobId/jd" element={<JobDescription />} />
            <Route path="/jobs/:jobId/resumes" element={<ResumeUpload />} />
            <Route path="/jobs/:jobId/results" element={<Results />} />
            <Route path="/jobs/:jobId/shortlisted" element={<ShortlistedCandidates />} />
            <Route path="/jobs/:jobId/interview" element={<Interview />} />
            <Route path="/jobs/:jobId/hr/interviews" element={<HRInterviews />} />
            <Route path="/notifications/shortlist" element={<ShortlistNotification />} />
            <Route path="/email-demo" element={<EmailDemo />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  )
}

// Temporary Landing Page
function LandingPage() {
  return (
    <div className="bg-gradient-to-br from-primary-500 to-secondary-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="py-20 md:py-28">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                AI-Powered Resume Screening Made Simple
              </h1>
              <p className="text-xl text-white/80 mb-8">
                Streamline your hiring process with our intelligent resume screening platform. Save time and find the best candidates faster.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="btn bg-white text-primary-600 hover:bg-gray-100">
                  Get Started <FiArrowRight className="ml-2" />
                </button>
                <button className="btn border border-white text-white hover:bg-white/10">
                  Learn More
                </button>
              </div>
            </motion.div>

            <motion.div
              className="hidden md:block"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="bg-white p-6 rounded-2xl shadow-medium">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="text-sm text-gray-500">ResumeScore</div>
                </div>
                <div className="space-y-4">
                  <div className="h-8 bg-gray-100 rounded-md w-3/4"></div>
                  <div className="h-24 bg-gray-100 rounded-md"></div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="h-16 bg-primary-100 rounded-md"></div>
                    <div className="h-16 bg-secondary-100 rounded-md"></div>
                  </div>
                  <div className="h-12 bg-accent-100 rounded-md"></div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Features Section */}
        <div className="py-16 bg-white rounded-t-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our platform uses advanced AI to analyze resumes and match them to your job requirements
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<FiFileText className="h-8 w-8 text-primary-500" />}
              title="Create Job Listings"
              description="Define your job requirements and upload job descriptions to set screening criteria."
            />
            <FeatureCard
              icon={<FiUpload className="h-8 w-8 text-secondary-500" />}
              title="Upload Resumes"
              description="Upload candidate resumes in bulk. We support PDF, DOCX, and TXT formats."
            />
            <FeatureCard
              icon={<FiBarChart2 className="h-8 w-8 text-accent-500" />}
              title="Get Instant Results"
              description="Receive detailed scoring and analysis for each candidate based on job fit."
            />
          </div>
        </div>
      </div>
    </div>
  )
}

function FeatureCard({ icon, title, description }) {
  return (
    <motion.div
      className="bg-white p-6 rounded-xl shadow-soft border border-gray-100"
      whileHover={{ y: -5, boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)' }}
      transition={{ duration: 0.2 }}
    >
      <div className="rounded-full bg-gray-50 w-16 h-16 flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </motion.div>
  )
}

export default App
