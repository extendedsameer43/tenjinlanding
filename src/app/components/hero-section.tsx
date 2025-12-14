"use client"

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { DotPattern } from '@/components/dot-pattern'
import { JapanBox } from './japan_box'

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 }
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

export function HeroSection() {
  const flagContainerRef = useRef<HTMLDivElement>(null)
  const [tiltX, setTiltX] = useState(35)
  const [scale, setScale] = useState(0.92)
  const [opacity, setOpacity] = useState(0.85)

  useEffect(() => {
    const handleScroll = () => {
      if (!flagContainerRef.current) return

      const rect = flagContainerRef.current.getBoundingClientRect()
      const windowHeight = window.innerHeight
      
      const sectionTop = rect.top
      const startPoint = windowHeight * 0.8
      const endPoint = windowHeight * 0.2
      
      let scrollProgress = 0
      if (sectionTop < startPoint) {
        scrollProgress = Math.max(
          0,
          Math.min(1, (startPoint - sectionTop) / (startPoint - endPoint))
        )
      }

      const newTiltX = 35 - scrollProgress * 35
      setTiltX(newTiltX)

      const newScale = 0.92 + scrollProgress * 0.08
      setScale(newScale)
      
      const newOpacity = 0.85 + scrollProgress * 0.15
      setOpacity(newOpacity)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background to-background/80 pt-20 sm:pt-32 pb-16">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        {/* Dot pattern overlay using reusable component */}
        <DotPattern className="opacity-100" size="md" fadeStyle="ellipse" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div 
          className="mx-auto max-w-4xl text-center"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          {/* Announcement Badge */}
          <motion.div 
            className="mb-8 flex justify-center"
            variants={fadeInUp}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <Badge variant="outline" className="px-4 py-2 border-foreground">
              <Star className="w-3 h-3 mr-2 fill-current" />
              AI × DX × Global Engineering
              <ArrowRight className="w-3 h-3 ml-2" />
            </Badge>
          </motion.div>

          {/* Main Headline */}
          <motion.h1 
            className="mb-6 text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl"
            variants={fadeInUp}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            日本のDXを、<br />
            <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            本気で前に進める。
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p 
            className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground sm:text-xl"
            variants={fadeInUp}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          >
            深層学習・強化学習などのAI技術に深い知識と実装力を持ち、
            ビジネスドメイン理解とスケーラブルなアーキテクチャ設計を強みに、
            日本企業のデジタル変革を確実に実現します。
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            className="flex flex-col gap-4 sm:flex-row sm:justify-center"
            variants={fadeInUp}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            <Button size="lg" className="text-base cursor-pointer" asChild>
              <Link href="#contact">
                無料相談を予約する
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="text-base cursor-pointer" asChild>
              <a href="#pricing">
                サービスを見る
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </motion.div>
        </motion.div>

        {/* Hero Image/Visual */}
        <motion.div 
          className="mx-auto mt-20 max-w-6xl"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          style={{
            perspective: '800px',
            transformStyle: 'preserve-3d',
          }}
        >
          <div className="relative group" ref={flagContainerRef}>
            {/* Top background glow effect */}
            <motion.div 
              className="absolute top-2 lg:-top-8 left-1/2 transform -translate-x-1/2 w-[90%] mx-auto h-24 lg:h-80 bg-primary/50 rounded-full blur-3xl"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
            ></motion.div>

            <motion.div 
              className="relative rounded-xl border bg-card shadow-xl overflow-hidden" 
              style={{ 
                aspectRatio: '1200/800',
                transform: `rotateX(${tiltX}deg) scale(${scale})`,
                transformStyle: 'preserve-3d',
                opacity: opacity,
                boxShadow: tiltX > 5 ? `0 ${tiltX}px ${tiltX * 2}px rgba(0,0,0,0.3)` : '0 25px 50px -12px rgba(0,0,0,0.25)',
                transition: 'transform 0.15s ease-out, opacity 0.15s ease-out, box-shadow 0.15s ease-out',
              }}
            >
              {/* Japan Box Component */}
              <div className="flex items-center justify-center h-full w-full p-8">
                <JapanBox className="w-full h-full" />
              </div>

              {/* Bottom fade effect */}
              <div className="absolute bottom-0 left-0 w-full h-32 md:h-40 lg:h-48 bg-gradient-to-b from-background/0 via-background/70 to-background rounded-b-xl"></div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
