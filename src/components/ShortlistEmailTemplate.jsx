import React from 'react'
import { FiCheckCircle, FiCalendar, FiClock, FiUser, FiBriefcase, FiMapPin, FiStar, FiArrowRight, FiVideo, FiMessageCircle } from 'react-icons/fi'

const ShortlistEmailTemplate = ({ 
  candidateName = "John Doe",
  jobTitle = "Senior Software Engineer",
  companyName = "CrayonData",
  department = "Engineering",
  location = "San Francisco, CA",
  experienceLevel = "Senior",
  interviewDate = "March 15, 2024",
  interviewTime = "2:00 PM - 3:00 PM PST",
  interviewLink = "https://meet.techcorp.com/ai-interview-123",
  jobDescription = "We are looking for a Senior Software Engineer to join our team...",
  hrContactEmail = "hr@techcorp.com",
  hrContactPhone = "+1 (555) 123-4567"
}) => {
  return (
    <div className="max-w-4xl mx-auto bg-white">
      {/* Email Container */}
      <div className="bg-gray-50 min-h-screen p-4">
        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-medium overflow-hidden">
          
          {/* Header */}
          <div className="bg-gradient-to-br from-primary-500 to-secondary-600 p-8 text-white">
            <div className="flex items-center mb-4">
              <div className="h-12 w-12 rounded-xl bg-white/20 flex items-center justify-center text-white font-bold text-xl mr-4">
                RS
              </div>
              <div>
                <h1 className="text-2xl font-bold">ResumeScore</h1>
                <p className="text-white/80">AI-Powered Recruitment Platform</p>
              </div>
            </div>
            
            <div className="flex items-center bg-white/20 rounded-lg p-4">
              <FiCheckCircle className="h-6 w-6 text-green-300 mr-3" />
              <div>
                <h2 className="text-xl font-semibold">Congratulations! You've Been Shortlisted</h2>
                <p className="text-white/90">Your application has impressed our AI screening system</p>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="p-8">
            {/* Greeting */}
            <div className="mb-8">
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                Hello {candidateName}!
              </h3>
              <p className="text-gray-600 text-lg">
                We're excited to inform you that your application for the <strong>{jobTitle}</strong> position at <strong>{companyName}</strong> has been shortlisted by our AI screening system.
              </p>
            </div>

            {/* Job Details Card */}
            <div className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-xl p-6 mb-8 border border-primary-100">
              <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <FiBriefcase className="h-5 w-5 mr-2 text-primary-600" />
                Position Details
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center text-gray-700">
                  <FiBriefcase className="h-4 w-4 mr-2 text-primary-500" />
                  <span className="font-medium">Position:</span>
                  <span className="ml-2">{jobTitle}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <FiUser className="h-4 w-4 mr-2 text-primary-500" />
                  <span className="font-medium">Department:</span>
                  <span className="ml-2">{department}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <FiMapPin className="h-4 w-4 mr-2 text-primary-500" />
                  <span className="font-medium">Location:</span>
                  <span className="ml-2">{location}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <FiStar className="h-4 w-4 mr-2 text-primary-500" />
                  <span className="font-medium">Level:</span>
                  <span className="ml-2">{experienceLevel}</span>
                </div>
              </div>
            </div>

            {/* AI Interview Section */}
            <div className="bg-gradient-to-br from-accent-50 to-green-50 rounded-xl p-6 mb-8 border border-accent-100">
              <div className="flex items-start mb-4">
                <div className="p-3 bg-accent-100 rounded-lg mr-4">
                  <FiVideo className="h-6 w-6 text-accent-600" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    Next Step: AI Preliminary Interview
                  </h4>
                  <p className="text-gray-600">
                    Our AI agent will conduct a preliminary interview based on the job requirements. This innovative approach helps us better understand your qualifications and fit for the role.
                  </p>
                </div>
              </div>

              {/* Interview Details */}
              <div className="bg-white rounded-lg p-4 border border-accent-200">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div className="flex items-center text-gray-700">
                    <FiCalendar className="h-4 w-4 mr-2 text-accent-500" />
                    <span className="font-medium">Date:</span>
                    <span className="ml-2">{interviewDate}</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <FiClock className="h-4 w-4 mr-2 text-accent-500" />
                    <span className="font-medium">Time:</span>
                    <span className="ml-2">{interviewTime}</span>
                  </div>
                </div>
                
                <div className="bg-accent-100 rounded-lg p-4 mb-4">
                  <h5 className="font-semibold text-accent-800 mb-2">What to Expect:</h5>
                  <ul className="text-sm text-accent-700 space-y-1">
                    <li>• AI-powered questions based on job requirements</li>
                    <li>• Technical and behavioral assessments</li>
                    <li>• Real-time evaluation and feedback</li>
                    <li>• Duration: Approximately 45-60 minutes</li>
                  </ul>
                </div>

                <a 
                  href={interviewLink}
                  className="btn-accent w-full flex items-center justify-center text-center"
                >
                  <FiVideo className="mr-2" />
                  Join AI Interview
                  <FiArrowRight className="ml-2" />
                </a>
              </div>
            </div>

            {/* Preparation Tips */}
            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <FiMessageCircle className="h-5 w-5 mr-2 text-gray-600" />
                Preparation Tips
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium text-gray-800 mb-2">Technical Preparation:</h5>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Review the job description thoroughly</li>
                    <li>• Prepare examples of relevant projects</li>
                    <li>• Be ready to discuss your technical skills</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium text-gray-800 mb-2">General Tips:</h5>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Test your internet connection beforehand</li>
                    <li>• Find a quiet, well-lit environment</li>
                    <li>• Have your resume and portfolio ready</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="border-t border-gray-200 pt-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Need Help?</h4>
              <div className="flex flex-col sm:flex-row gap-4 text-sm text-gray-600">
                <div className="flex items-center">
                  <span className="font-medium mr-2">Email:</span>
                  <a href={`mailto:${hrContactEmail}`} className="text-primary-600 hover:text-primary-700">
                    {hrContactEmail}
                  </a>
                </div>
                <div className="flex items-center">
                  <span className="font-medium mr-2">Phone:</span>
                  <a href={`tel:${hrContactPhone}`} className="text-primary-600 hover:text-primary-700">
                    {hrContactPhone}
                  </a>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-8 pt-6 border-t border-gray-200 text-center text-sm text-gray-500">
              <p className="mb-2">
                This email was sent by ResumeScore AI Recruitment Platform
              </p>
              <p>
                If you have any questions about this process, please don't hesitate to contact us.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ShortlistEmailTemplate
