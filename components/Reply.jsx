'use client'
import { useState } from 'react'
import { graduate } from '../data/graduation'

export default function Reply({ guestName = '' }) {
  const [status, setStatus] = useState('')
  async function submit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const message = [data.get('name')?.trim(), data.get('attendance'), data.get('message')?.trim()].filter(Boolean).join(' — ')
    try {
      await navigator.clipboard.writeText(message)
      setStatus('Copied! Paste your message into your chat with Thùy.')
    } catch { setStatus(message) }
  }
  return <section id="reply" className="section reply"><p className="kicker">04 / RSVP</p><h2>Will you <em>be there?</em></h2>
    <form onSubmit={submit} onChange={() => setStatus('')}><fieldset><legend>Can you come to the ceremony?</legend><label><input type="radio" name="attendance" value="I’ll be there!" required/> I’ll be there!</label><label><input type="radio" name="attendance" value="I can’t make it."/> I can’t make it</label></fieldset>
    <label>Your name<input name="name" autoComplete="name" defaultValue={guestName} /></label><label>Message for Thùy<textarea name="message" rows="3"/></label><button className="action">Copy message</button><small>Paste your message into your chat with Thùy to RSVP.</small><output aria-live="polite">{status}</output></form>
    <footer>{graduate.name} <a href="#invitation">Back to the invitation ↑</a></footer></section>
}
