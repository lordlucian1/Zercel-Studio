'use client'
import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import Link from 'next/link'
import React from 'react'

const Scene = dynamic(() => import('./HeroScene'), { ssr: false })

export default function Hero(){
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8">
      <div>
        <motion.h1 initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{delay:0.1}} className="text-4xl lg:text-6xl font-extrabold leading-tight">
          We design high-impact digital experiences.
        </motion.h1>
        <motion.p initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{delay:0.2}} className="mt-6 max-w-xl text-muted">
          Zercel Studio is a web design agency crafting fast, elegant, scalable websites.
        </motion.p>

        <div className="mt-8 flex gap-4">
          <Link href="#contact" className="bg-accent text-black px-6 py-3 rounded-md">Start a Project</Link>
          <a href="#work" className="border border-gray-800 px-6 py-3 rounded-md">View Work</a>
        </div>
      </div>

      <div className="w-full h-72 lg:h-96 rounded-md overflow-hidden bg-gradient-to-b from-gray-900/40 to-transparent">
        <Scene />
      </div>
    </div>
  )
}
