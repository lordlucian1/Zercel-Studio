'use client'
import React, { useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function ContactForm(){
  const [name,setName] = useState('')
  const [email,setEmail] = useState('')
  const [projectType,setProjectType] = useState('General')
  const [message,setMessage] = useState('')
  const [loading,setLoading] = useState(false)
  const [success,setSuccess] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent){
    e.preventDefault()
    setLoading(true)
    const { error } = await supabase.from('contacts').insert([{ name, email, project_type: projectType, message }])
    setLoading(false)
    if(error){
      setSuccess('Unable to submit. Please try again later.')
    } else {
      setSuccess('Thanks — we received your message.')
      setName(''); setEmail(''); setMessage('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl grid gap-4">
      <label className="flex flex-col">
        <span className="text-sm mb-1">Name</span>
        <input value={name} onChange={e=>setName(e.target.value)} required className="p-3 rounded bg-surface border border-gray-800" />
      </label>

      <label className="flex flex-col">
        <span className="text-sm mb-1">Email</span>
        <input value={email} onChange={e=>setEmail(e.target.value)} type="email" required className="p-3 rounded bg-surface border border-gray-800" />
      </label>

      <label className="flex flex-col">
        <span className="text-sm mb-1">Project Type</span>
        <select value={projectType} onChange={e=>setProjectType(e.target.value)} className="p-3 rounded bg-surface border border-gray-800">
          <option>General</option>
          <option>Website</option>
          <option>Branding</option>
          <option>Optimization</option>
        </select>
      </label>

      <label className="flex flex-col">
        <span className="text-sm mb-1">Message</span>
        <textarea value={message} onChange={e=>setMessage(e.target.value)} rows={6} className="p-3 rounded bg-surface border border-gray-800" />
      </label>

      <div className="flex items-center gap-4">
        <button type="submit" disabled={loading} className="bg-accent text-black px-6 py-3 rounded-md">{loading? 'Sending...' : 'Send'}</button>
        {success && <span className="text-sm text-muted">{success}</span>}
      </div>
    </form>
  )
}
