import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../services/api'

export default function Interview() {
  const { jobId } = useParams()
  const [step, setStep] = useState('verify') // verify | media | chat | done
  const [form, setForm] = useState({ name: '', email: '', phone: '' })
  const [verificationCode, setVerificationCode] = useState('')
  const [isVerified, setIsVerified] = useState(false)
  const [sessionId, setSessionId] = useState(null)
  const [messages, setMessages] = useState([])
  const [isRecording, setIsRecording] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [timeLeft, setTimeLeft] = useState(15 * 60)
  const wsRef = useRef(null)
  const videoRef = useRef(null)
  const streamRef = useRef(null)
  const mediaRecorderRef = useRef(null)
  const recognitionRef = useRef(null)
  const backendBase = 'http://localhost:8000'

  const playAudio = (relativeUrl) => {
    if (!relativeUrl) return
    const url = relativeUrl.startsWith('http') ? relativeUrl : `${backendBase}${relativeUrl}`
    const audio = new Audio(url)
    audio.play().catch(() => {/* ignore autoplay block */})
  }

  useEffect(() => {
    let timer
    if (step === 'chat') {
      timer = setInterval(() => setTimeLeft(t => Math.max(0, t - 1)), 1000)
    }
    return () => timer && clearInterval(timer)
  }, [step])

  useEffect(() => {
    if (timeLeft === 0 && step === 'chat') {
      handleEnd()
    }
  }, [timeLeft, step])

  const startMedia = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true })
    streamRef.current = stream
    if (videoRef.current) {
      videoRef.current.srcObject = stream
      videoRef.current.muted = true
      try { await videoRef.current.play() } catch (_) {}
    }
    setStep('chat')
    // Initialize speech recognition
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = false
      recognitionRef.current.interimResults = false
      recognitionRef.current.lang = 'en-US'
    }
  }

  const handleVerification = async (e) => {
    e.preventDefault()
    // Verify via backend (ties to resume/JD if available)
    try {
      const ver = await api.interviewVerify({ job_id: jobId, code: verificationCode })
      setIsVerified(true)
      setForm({ name: ver.candidate_name || form.name, email: ver.email || form.email, phone: ver.phone || form.phone })
      setSessionId(ver.session_id)
      setStep('media')
    } catch (_) {
      alert('Invalid verification code. Use 1234 for demo.')
    }
  }

  const connectWS = () => {
    const url = `ws://localhost:8000/interviews/ws/${sessionId}`
    const ws = new WebSocket(url)
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data)
      if (data.type === 'assistant_message') {
        setMessages(m => [...m, { role: 'assistant', content: data.text }])
        if (data.audio_url) playAudio(data.audio_url)
      } else if (data.type === 'info') {
        setMessages(m => [...m, { role: 'system', content: data.message }])
      }
    }
    ws.onclose = () => {
      // no-op
    }
    wsRef.current = ws
  }

  const handleStart = async () => {
    if (!sessionId) return
    const res = await api.interviewStart(sessionId)
    setMessages([{ role: 'assistant', content: res.first_question }])
    if (res.audio_url) playAudio(res.audio_url)
    connectWS()
  }

  const startRecording = () => {
    if (!recognitionRef.current) return
    
    setIsRecording(true)
    recognitionRef.current.start()
    
    recognitionRef.current.onresult = (event) => {
      const transcript = event.results[0][0].transcript
      if (transcript.trim()) {
        sendTranscribedMessage(transcript)
      }
      setIsRecording(false)
    }
    
    recognitionRef.current.onerror = () => {
      setIsRecording(false)
      alert('Speech recognition error. Please try again.')
    }
  }

  const stopRecording = () => {
    if (recognitionRef.current && isRecording) {
      recognitionRef.current.stop()
      setIsRecording(false)
    }
  }

  const sendTranscribedMessage = (transcript) => {
    if (!wsRef.current) return
    setIsProcessing(true)
    wsRef.current.send(JSON.stringify({ type: 'user_message', text: transcript }))
    setMessages(m => [...m, { role: 'user', content: transcript }])
    setIsProcessing(false)
  }

  const handleEnd = async () => {
    try {
      if (wsRef.current) wsRef.current.close()
      const res = await api.interviewComplete(sessionId)
      setMessages(m => [...m, { role: 'system', content: 'Interview completed.' }])
      setStep('done')
      // Optionally show scores here
    } catch (e) {
      console.error(e)
    }
  }

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(t => t.stop())
      }
      if (wsRef.current) wsRef.current.close()
    }
  }, [])

  if (step === 'verify') {
    return (
      <div className="max-w-md mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">Verify Your Identity</h1>
        <form onSubmit={handleVerification} className="space-y-3">
          <input className="input input-bordered w-full" placeholder="Full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
          <input className="input input-bordered w-full" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
          <input className="input input-bordered w-full" placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} required />
          <input className="input input-bordered w-full" placeholder="Verification Code" value={verificationCode} onChange={e => setVerificationCode(e.target.value)} required />
          <div className="text-xs text-gray-500">Use code: 1234 for demo</div>
          <button className="btn btn-primary w-full" type="submit">Continue</button>
        </form>
      </div>
    )
  }

  if (step === 'media') {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">Camera & Mic Check</h1>
        <video ref={videoRef} autoPlay muted playsInline className="w-full rounded mb-4 border" />
        <div className="flex gap-2">
          <button className="btn" onClick={startMedia}>Allow Camera & Mic</button>
          <button className="btn btn-primary" onClick={handleStart} disabled={!sessionId}>Start Interview</button>
        </div>
      </div>
    )
  }

  if (step === 'chat') {
    return (
      <div className="max-w-3xl mx-auto p-6">
        <div className="flex items-center justify-between mb-3">
          <div className="text-sm">Time left: {Math.floor(timeLeft/60)}:{String(timeLeft%60).padStart(2,'0')}</div>
          <button className="btn btn-sm" onClick={handleEnd}>End</button>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div className="col-span-2 border rounded p-3 h-[480px] overflow-auto bg-white">
            {messages.map((m, i) => (
              <div key={i} className={`mb-2 ${m.role==='user'?'text-right':''}`}>
                <div className={`inline-block px-3 py-2 rounded ${m.role==='user'?'bg-blue-600 text-white':'bg-gray-100'}`}>{m.content}</div>
              </div>
            ))}
          </div>
          <div className="col-span-1">
            <video ref={videoRef} autoPlay muted playsInline className="w-full rounded border" />
          </div>
        </div>
        <div className="mt-3 flex gap-2 justify-center">
          {!isRecording ? (
            <button className="btn btn-primary" onClick={startRecording} disabled={isProcessing || !recognitionRef.current}>
              {isProcessing ? 'Processing...' : 'Start Speaking'}
            </button>
          ) : (
            <button className="btn btn-error" onClick={stopRecording}>
              Stop Recording
            </button>
          )}
          <div className="text-sm text-gray-500 self-center ml-2">
            {recognitionRef.current ? (isRecording ? 'Listening...' : 'Click to answer') : 'Speech recognition not supported in this browser'}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-md mx-auto p-6 text-center">
      <h1 className="text-2xl font-bold mb-2">Thank you for attending</h1>
      <p className="text-gray-600">Your interview has been recorded. You may close this window.</p>
    </div>
  )
}


