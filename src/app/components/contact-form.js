'use client'

import { useState } from 'react'
import { ArrowUpRight, Check, LoaderCircle } from 'lucide-react'
import { createClient } from '../../../lib/supabase/client'
import { sendContactEmail } from '@/lib/actions/contact'

export default function ContactForm({ defaultSubject = '' }) {
  const [state, setState] = useState('idle')
  const [error, setError] = useState('')
  async function submit(event) {
    event.preventDefault()
    if (state === 'sending') return
    const form = event.currentTarget
    const values = Object.fromEntries(new FormData(form))
    const full_name = String(values.full_name || '').trim()
    const email = String(values.email || '').trim()
    const subject = String(values.subject || '').trim()
    const message = String(values.message || '').trim()
    if (full_name.length < 2 || full_name.length > 120) return setError('Please enter a name between 2 and 120 characters.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) return setError('Please enter a valid email address.')
    if (subject.length < 2 || subject.length > 180) return setError('Please enter a subject between 2 and 180 characters.')
    if (message.length < 10 || message.length > 5000) return setError('Your message should be between 10 and 5,000 characters.')
    setError('')
    setState('sending')

    // Save to Supabase
    const { error: dbError } = await createClient().from('contact_messages').insert({ name: full_name, email, subject, message })
    if (dbError) {
      setState('idle')
      setError('Your message could not be saved. Please try again shortly.')
      return
    }

    // Send email via Resend
    const emailResult = await sendContactEmail({ name: full_name, email, subject, message })
    if (!emailResult.success) {
      console.error('Email sending failed:', emailResult.error)
      // Don't fail the form submission if email fails, just log it
    }

    form.reset()
    setState('sent')
  }
  return <form className="contact-form" onSubmit={submit} noValidate>
    <div className="form-row"><label>Full name<input name="full_name" autoComplete="name" required minLength={2} maxLength={120} placeholder="Your name" /></label><label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" /></label></div>
    <label>Subject<input name="subject" defaultValue={defaultSubject} required minLength={2} maxLength={180} placeholder="How can we help?" /></label>
    <label>Message<textarea name="message" required minLength={10} maxLength={5000} rows={6} placeholder="Write your message here…" /></label>
    <div className="form-submit-row"><button className="button button-dark" type="submit" disabled={state === 'sending'}>{state === 'sending' ? <>Sending <LoaderCircle className="spin" size={16} /></> : state === 'sent' ? <>Message sent <Check size={16} /></> : <>Send your message <ArrowUpRight size={16} /></>}</button><span className="form-status" role="status">{state === 'sent' ? 'Thank you. Your note is on its way.' : error}</span></div>
  </form>
}
