import React from 'react'
import { Link } from 'react-router-dom'
import { FiArrowLeft } from 'react-icons/fi'
import ShortlistEmailTemplate from '../components/ShortlistEmailTemplate'

const EmailDemo = () => {
  const sampleData = {
    candidate_name: "Sarah Johnson",
    job_title: "Senior Full Stack Developer",
    company_name: "CrayonData",
    department: "Engineering",
    location: "San Francisco, CA",
    experience_level: "Senior",
    interview_date: "March 20, 2024",
    interview_time: "10:00 AM - 11:00 AM PST",
    interview_link: "https://meet.techcorp.com/ai-interview-456",
    job_description: "We are looking for a Senior Full Stack Developer to join our growing engineering team. You'll work on cutting-edge web applications using React, Node.js, and cloud technologies.",
    hr_contact_email: "hr@techcorp.com",
    hr_contact_phone: "+1 (555) 123-4567"
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Link 
                to="/notifications/shortlist"
                className="flex items-center text-gray-600 hover:text-gray-900 mr-4"
              >
                <FiArrowLeft className="h-5 w-5 mr-2" />
                Back to Form
              </Link>
              <h1 className="text-xl font-semibold text-gray-900">
                Email Template Demo
              </h1>
            </div>
            <Link
              to="/notifications/shortlist"
              className="btn-primary"
            >
              Create Your Own
            </Link>
          </div>
        </div>
      </div>

      {/* Email Preview */}
      <div className="py-8">
        <ShortlistEmailTemplate {...sampleData} />
      </div>
    </div>
  )
}

export default EmailDemo
