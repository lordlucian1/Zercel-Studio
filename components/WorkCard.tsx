'use client'
import { motion } from 'framer-motion'
import React from 'react'

export default function WorkCard({ title, description }: { title: string, description?: string }){
  return (
    <motion.a whileHover={{ scale:1.02 }} className="block p-6 border border-gray-800 rounded-md">
      <h4 className="font-semibold">{title}</h4>
      <p className="text-sm text-muted mt-2">{description}</p>
    </motion.a>
  )
}
