import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toPng } from 'html-to-image'
import { certificateService } from '../../services/certificateService'
import { useAuth } from '../../context/AuthContext'
import api from '../../lib/axios'
import Button from '../../components/ui/Button'
import { IconArrowLeft, IconArrowRight } from '../../components/ui/icons'

// ── helpers ───────────────────────────────────────────────────────────────────

function fmtDate(d) {
  return new Date(d).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'long', year: 'numeric',
  })
}

// ── Certificate visual ────────────────────────────────────────────────────────

const CertificateCardWithRef = ({ cert, certRef }) => (
  <div
    ref={certRef}
    className="relative bg-white rounded-2xl shadow-dropdown overflow-hidden mx-4"
    style={{ minHeight: '520px' }}
  >
    <div className="absolute top-0 right-0 w-20 h-20 bg-brand rounded-bl-[2rem]" />
    <div className="absolute bottom-0 left-0 w-14 h-24 bg-honey rounded-tr-[2rem]" />
    <div className="relative z-10 flex flex-col items-center px-8 py-10 text-center">
      <div className="w-14 h-14 rounded-2xl bg-brand/10 flex items-center justify-center mb-4">
        <svg className="w-8 h-8 text-brand" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="2" y="4" width="28" height="18" rx="3"/>
          <path d="M10 22v4M22 22v4M8 26h16" strokeLinecap="round"/>
          <rect x="6" y="8" width="20" height="10" rx="1.5" fill="currentColor" fillOpacity="0.08"/>
          <path d="M16 10v6M13 13h6" strokeLinecap="round"/>
        </svg>
      </div>
      <p className="text-silver text-[10px] uppercase tracking-[0.2em] mb-2">Certificate of Completion</p>
      <p className="text-silver text-sm mb-1">This Certifies that</p>
      <h2 className="text-navy text-2xl font-bold mb-3">{cert.student_name}</h2>
      <p className="text-silver text-xs leading-relaxed mb-4 max-w-[220px]">
        Has Successfully Completed the Hexaware Training Program. Entitled.
      </p>
      <p className="text-brand font-semibold text-base mb-1">{cert.course_title}</p>
      <p className="text-silver text-xs mb-1">Issued on {fmtDate(cert.issued_on)}</p>
      <p className="text-silver text-xs font-mono tracking-widest mb-6">ID: {cert.certificate_id}</p>
      <div className="w-full h-px bg-border mb-6"/>
      <div className="w-full flex justify-between items-start px-4">
        <div className="flex flex-col items-center gap-1">
          <p className="font-serif italic text-navy text-sm">Calvin E. McGinnis</p>
          <div className="w-24 h-px bg-navy/30"/>
          <p className="text-silver text-[10px]">Calvin E. McGinnis</p>
          <p className="text-silver text-[10px]">Issued on {fmtDate(cert.issued_on)}</p>
        </div>
        <div className="flex flex-col items-center gap-1">
          <p className="font-serif italic text-navy text-sm">Virginia M. Patterson</p>
          <div className="w-28 h-px bg-navy/30"/>
          <p className="text-silver text-[10px]">Virginia M. Patterson</p>
          <p className="text-silver text-[10px]">Issued on {fmtDate(cert.issued_on)}</p>
        </div>
      </div>
    </div>
  </div>
)

// ── main component ────────────────────────────────────────────────────────────

export default function Certificate() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const certRef = useRef(null)

  const [cert, setCert]           = useState(null)
  const [loading, setLoading]     = useState(true)
  const [error, setError]         = useState('')
  const [downloading, setDown]    = useState(false)
  const [emailSending, setEmailSending] = useState(false)
  const [emailSent, setEmailSent] = useState(false)
  const [toast, setToast]         = useState('')

  useEffect(() => {
    certificateService.getCertificate(id)
      .then(setCert)
      .catch((err) => setError(err.response?.data?.detail || 'Could not load certificate.'))
      .finally(() => setLoading(false))
  }, [id])

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(''), 3000)
  }

  const handleDownload = async () => {
    if (!certRef.current) return
    setDown(true)
    try {
      const dataUrl = await toPng(certRef.current, { quality: 1, pixelRatio: 2 })
      const a = document.createElement('a')
      a.download = 'Hexaware-Lumino-Certificate.png'
      a.href = dataUrl
      a.click()
    } catch { /* silently fail */ }
    finally { setDown(false) }
  }

  const handleLinkedIn = () => {
    if (!cert) return
    const certUrl = encodeURIComponent(
      `https://lumino.hexaware.com/certificate/${cert.certificate_id}`
    )
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${certUrl}`,
      '_blank', 'noopener,noreferrer'
    )
  }

  const handleSendEmail = async () => {
    if (!cert || emailSent) return
    setEmailSending(true)
    try {
      await api.post('/certificate/send-email', { course_id: Number(id) })
      setEmailSent(true)
      showToast('Certificate sent to your email! 📧')
    } catch {
      showToast('Failed to send email. Try again.')
    } finally {
      setEmailSending(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <span className="size-8 rounded-full border-4 border-brand border-t-transparent animate-spin" />
      </div>
    )
  }

  return (
    <div className="max-w-[430px] mx-auto pt-6 pb-28 flex flex-col gap-5">

      {/* Toast */}
      {toast && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl bg-navy text-white text-sm font-medium shadow-dropdown whitespace-nowrap">
          {toast}
        </div>
      )}

      {/* Header */}
      <div className="flex items-center gap-3 px-4">
        <button
          onClick={() => navigate(-1)}
          className="w-9 h-9 rounded-full hover:bg-surface flex items-center justify-center text-navy transition-colors"
        >
          <IconArrowLeft />
        </button>
        <h1 className="text-base font-bold text-navy flex-1 line-clamp-1 pr-9">
          {cert?.course_title ?? 'Certificate'}
        </h1>
      </div>

      {/* Decorative search bar */}
      <div className="mx-4">
        <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl border border-border bg-white text-silver text-sm">
          <svg className="w-4 h-4 shrink-0" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="9" cy="9" r="6"/><path d="M15 15l3 3" strokeLinecap="round"/>
          </svg>
          <span className="flex-1 text-silver text-xs">{cert?.course_title}</span>
          <div className="w-7 h-7 rounded-lg bg-brand flex items-center justify-center">
            <svg className="w-4 h-4 text-white" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="9" r="6"/><path d="M15 15l3 3" strokeLinecap="round"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="mx-4 px-4 py-3 rounded-xl bg-danger/8 border border-danger/20 text-danger text-sm text-center">
          {error}
        </div>
      )}

      {/* Certificate card */}
      {cert && <CertificateCardWithRef cert={cert} certRef={certRef} />}

      {/* Actions */}
      {cert && (
        <div className="flex flex-col gap-3 px-4 mt-2">
          <Button
            variant="primary"
            fullWidth
            size="lg"
            loading={downloading}
            onClick={handleDownload}
            className="rounded-xl"
            rightIcon={<IconArrowRight />}
          >
            Download Certificate
          </Button>

          <Button
            variant="outline"
            fullWidth
            size="lg"
            onClick={handleLinkedIn}
            className="rounded-xl"
            leftIcon={
              <svg className="w-4 h-4 fill-[#0A66C2]" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            }
          >
            Share on LinkedIn
          </Button>

          <Button
            variant="outline"
            fullWidth
            size="lg"
            loading={emailSending}
            onClick={handleSendEmail}
            disabled={emailSent}
            className="rounded-xl"
            leftIcon={
              <svg className="w-4 h-4 text-brand" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
                <rect x="2" y="5" width="16" height="12" rx="2"/>
                <path d="M2 7l8 5 8-5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            }
          >
            {emailSent ? 'Email Sent ✓' : 'Send to Email'}
          </Button>
        </div>
      )}
    </div>
  )
}
