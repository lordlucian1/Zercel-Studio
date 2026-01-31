import React from 'react'
import dynamic from 'next/dynamic'
import Hero from '../components/Hero'
import ServiceCard from '../components/ServiceCard'
import ContactForm from '../components/ContactForm'
import WorkCard from '../components/WorkCard'

export default function Home() {
  return (
    <>
      <section id="home" className="min-h-screen flex items-center" aria-label="Hero">
        <div className="container">
          <Hero />
        </div>
      </section>

      <section id="services" className="py-20" aria-labelledby="services-heading">
        <div className="container">
          <h2 id="services-heading" className="text-3xl font-semibold mb-6">Services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <ServiceCard title="Web Design & UI/UX" />
            <ServiceCard title="Web Development" />
            <ServiceCard title="Branding & Visual Identity" />
            <ServiceCard title="Ongoing Optimization" />
          </div>
        </div>
      </section>

      <section id="process" className="py-20 bg-surface" aria-labelledby="process-heading">
        <div className="container">
          <h2 id="process-heading" className="text-3xl font-semibold mb-6">Process</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 bg-transparent border border-gray-800 rounded-md">Discovery</div>
            <div className="p-6 bg-transparent border border-gray-800 rounded-md">Design</div>
            <div className="p-6 bg-transparent border border-gray-800 rounded-md">Development</div>
            <div className="p-6 bg-transparent border border-gray-800 rounded-md">Launch</div>
          </div>
        </div>
      </section>

      <section id="work" className="py-20" aria-labelledby="work-heading">
        <div className="container">
          <h2 id="work-heading" className="text-3xl font-semibold mb-6">Work</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <WorkCard title="Concept — Aurora" description="Immersive product landing for a wearable." />
            <WorkCard title="Concept — Meridian" description="Performance focused SaaS redesign." />
          </div>
        </div>
      </section>

      <section id="about" className="py-20 bg-surface" aria-labelledby="about-heading">
        <div className="container">
          <h2 id="about-heading" className="text-3xl font-semibold mb-6">About</h2>
          <p className="max-w-2xl text-muted">Zercel Studio is a web design agency crafting fast, elegant, scalable websites. Founded by Eric V. Kromah.</p>
        </div>
      </section>

      <section id="contact" className="py-20" aria-labelledby="contact-heading">
        <div className="container">
          <h2 id="contact-heading" className="text-3xl font-semibold mb-6">Start a Project</h2>
          <ContactForm />
        </div>
      </section>
    </>
  )
}