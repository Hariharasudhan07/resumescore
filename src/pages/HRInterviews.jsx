import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import api from '../services/api'

export default function HRInterviews() {
  const { jobId } = useParams()
  const [items, setItems] = useState([])
  const [summary, setSummary] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    (async () => {
      try {
        const [listRes, sumRes] = await Promise.all([
          api.listInterviewsByJob(jobId),
          api.interviewsSummary(),
        ])
        setItems(listRes.items || [])
        // pick the current job summary if present
        const cur = (sumRes.items || []).find(s => s.job?.id === jobId)
        setSummary(cur || null)
      } finally {
        setLoading(false)
      }
    })()
  }, [jobId])

  if (loading) return <div className="p-6">Loading...</div>

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Interviews</h1>
      {summary && (
        <div className="mb-4 grid grid-cols-4 gap-3">
          <div className="p-3 rounded border bg-white">
            <div className="text-xs text-gray-500">Scheduled</div>
            <div className="text-xl font-semibold">{summary.counts?.['Scheduled'] || 0}</div>
          </div>
          <div className="p-3 rounded border bg-white">
            <div className="text-xs text-gray-500">In Progress</div>
            <div className="text-xl font-semibold">{summary.counts?.['In Progress'] || 0}</div>
          </div>
          <div className="p-3 rounded border bg-white">
            <div className="text-xs text-gray-500">Completed</div>
            <div className="text-xl font-semibold">{summary.counts?.['Completed'] || 0}</div>
          </div>
          <div className="p-3 rounded border bg-white">
            <div className="text-xs text-gray-500">Avg Score</div>
            <div className="text-xl font-semibold">{summary.avg_overall_score ?? '-'}</div>
          </div>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="table w-full">
          <thead>
            <tr>
              <th>Candidate</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Status</th>
              <th>Started</th>
              <th>Completed</th>
              <th>Score</th>
            </tr>
          </thead>
          <tbody>
            {items.map(it => {
              const score = it.evaluation?.overall_score ?? '-'
              return (
                <tr key={it.id}>
                  <td>{it.candidate_name}</td>
                  <td>{it.email}</td>
                  <td>{it.phone}</td>
                  <td>{it.status}</td>
                  <td>{it.started_at || '-'}</td>
                  <td>{it.completed_at || '-'}</td>
                  <td>{score}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}


