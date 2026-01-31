'use client'
import { motion } from 'framer-motion'
import React from 'react'

export default function ServiceCard({ title }: { title: string }){
  return (
    <motion.div whileHover={{ y: -6, scale: 1.02 }} className="p-6 bg-gradient-to-br from-transparent to-gray-900/20 border border-gray-800 rounded-lg">
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <p className="text-sm text-muted">Focused, research-driven work that balances aesthetics with performance.</p>
    </motion.div>
  )
}
