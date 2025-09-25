import axios from 'axios';

// Define types based on backend schemas
/**
 * @typedef {Object} JobCreate
 * @property {string} title
 * @property {string} department
 * @property {string} location
 * @property {string} experience_level
 */

/**
 * @typedef {Object} Job
 * @property {string} id
 * @property {string} title
 * @property {string} department
 * @property {string} location
 * @property {string} experience_level
 * @property {boolean} has_jd
 * @property {number} resume_count
 */

/**
 * @typedef {Object} ResumeResult
 * @property {string} filename
 * @property {number} score
 * @property {string} reason
 * @property {boolean} shortlisted
 * @property {string=} candidate_name
 * @property {string=} email
 * @property {string=} phone
 * @property {number=} skill_match
 * @property {number=} relevant_experience
 * @property {number=} domain_alignment
 * @property {number=} education
 * @property {number=} location_match
 * @property {number=} overall_fit
 * @property {number=} rank
 * @property {number=} percentile
 */

/**
 * @typedef {Object} ResultsResponse
 * @property {Job} job
 * @property {ResumeResult[]} results
 */

// Create axios instance
const api = axios.create({
  baseURL: 'https://resumescore-al4q.onrender.com',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add response interceptor for better error handling
api.interceptors.response.use(
  response => response,
  error => {
    // Log the error for debugging
    console.error('API Error:', error);

    // Check if the error is related to the Groq API key
    if (error.response &&
        error.response.data &&
        error.response.data.detail &&
        error.response.data.detail.includes('GROQ_API_KEY')) {
      console.error('Groq API Key Error:', error.response.data.detail);
    }

    return Promise.reject(error);
  }
);

// API functions
const apiService = {
  // Jobs
  getJobs: async () => {
    try {
      const response = await api.get('/jobs');
      return response.data;
    } catch (error) {
      console.error('Error fetching jobs:', error);
      throw error;
    }
  },

  getJob: async (jobId) => {
    try {
      const response = await api.get(`/jobs/${jobId}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching job ${jobId}:`, error);
      throw error;
    }
  },

  createJob: async (jobData) => {
    try {
      const response = await api.post('/jobs', jobData);
      return response.data;
    } catch (error) {
      console.error('Error creating job:', error);
      throw error;
    }
  },

  // Job Description
  getJobDescription: async (jobId) => {
    try {
      const response = await api.get(`/jobs/${jobId}/jd`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching job description for job ${jobId}:`, error);
      throw error;
    }
  },

  uploadJobDescription: async (jobId, jdText) => {
    try {
      // Create form data with the correct field name
      const formData = new FormData();
      formData.append('jd_text', jdText);

      // Set the correct content type for form data
      const response = await api.post(`/jobs/${jobId}/jd`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      console.error(`Error uploading job description for job ${jobId}:`, error);
      throw error;
    }
  },

  uploadJobDescriptionFile: async (jobId, file) => {
    try {
      const formData = new FormData();
      formData.append('jd_file', file);

      const response = await api.post(`/jobs/${jobId}/jd`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      console.error(`Error uploading job description file for job ${jobId}:`, error);
      throw error;
    }
  },

  // Resumes
  uploadResumes: async (jobId, files) => {
    try {
      const formData = new FormData();
      files.forEach(file => {
        formData.append('files', file);
      });

      const response = await api.post(`/jobs/${jobId}/resumes`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      console.error(`Error uploading resumes for job ${jobId}:`, error);
      throw error;
    }
  },

  // Results
  getResults: async (jobId) => {
    try {
      const response = await api.get(`/jobs/${jobId}/results`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching results for job ${jobId}:`, error);
      throw error;
    }
  },

  updateShortlist: async (jobId, filename, shortlisted) => {
    try {
      await api.patch(`/jobs/${jobId}/resumes/${filename}/shortlist`, { shortlisted });
    } catch (error) {
      console.error(`Error updating shortlist status for resume ${filename}:`, error);
      throw error;
    }
  },

  // Shortlisted Candidates
  getShortlistedCandidates: async (jobId) => {
    try {
      const response = await api.get(`/jobs/${jobId}/shortlisted`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching shortlisted candidates for job ${jobId}:`, error);
      throw error;
    }
  },

  addShortlistedCandidate: async (jobId, candidateData) => {
    try {
      const response = await api.post(`/jobs/${jobId}/shortlisted`, candidateData);
      return response.data;
    } catch (error) {
      console.error(`Error adding shortlisted candidate for job ${jobId}:`, error);
      throw error;
    }
  },

  updateShortlistedCandidate: async (jobId, candidateId, updateData) => {
    try {
      const response = await api.put(`/jobs/${jobId}/shortlisted/${candidateId}`, updateData);
      return response.data;
    } catch (error) {
      console.error(`Error updating shortlisted candidate ${candidateId}:`, error);
      throw error;
    }
  },

  removeShortlistedCandidate: async (jobId, candidateId) => {
    try {
      const response = await api.delete(`/jobs/${jobId}/shortlisted/${candidateId}`);
      return response.data;
    } catch (error) {
      console.error(`Error removing shortlisted candidate ${candidateId}:`, error);
      throw error;
    }
  },

  sendBulkShortlistEmails: async (jobId, emailData) => {
    try {
      const response = await api.post(`/jobs/${jobId}/shortlisted/send-emails`, emailData);
      return response.data;
    } catch (error) {
      console.error(`Error sending bulk emails for job ${jobId}:`, error);
      throw error;
    }
  },

  // Notifications
  sendShortlistNotification: async (notificationData) => {
    try {
      const response = await api.post('/notifications/shortlist', notificationData);
      return response.data;
    } catch (error) {
      console.error('Error sending shortlist notification:', error);
      throw error;
    }
  },

  // Interviews
  interviewVerify: async ({ job_id, code }) => {
    const response = await api.post('/interviews/verify', { job_id, code });
    return response.data; // { session_id, candidate_name, email, phone, resume_filename }
  },
  interviewSignup: async ({ job_id, candidate_name, email, phone }) => {
    const response = await api.post('/interviews/signup', {
      job_id,
      candidate_name,
      email,
      phone,
    });
    return response.data; // { session_id, status }
  },

  interviewStart: async (sessionId) => {
    const response = await api.post('/interviews/start', { session_id: sessionId });
    return response.data; // { session_id, first_question, status }
  },

  interviewComplete: async (sessionId) => {
    const response = await api.post('/interviews/complete', { session_id: sessionId });
    return response.data; // { session_id, status, evaluation }
  },

  listInterviewsByJob: async (jobId) => {
    const response = await api.get(`/interviews/${jobId}`);
    return response.data; // { items }
  },

  interviewsSummary: async () => {
    const response = await api.get('/interviews/summary');
    return response.data; // { items: [{ job, counts, avg_overall_score, total_interviews }] }
  },
};

export default apiService;
