'use client'

import { useState, useEffect, useRef } from 'react'
import LandingPagePreview from './LandingPagePreview'

interface Lesson {
  id: string
  title: string
  description: string
  targetClasses: string
  hint: string
}

const lessons: Lesson[] = [
  {
    id: 'hero',
    title: 'Hero Section',
    description: 'Create a centered hero section with gradient background',
    targetClasses: 'flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 text-white',
    hint: 'flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 text-white'
  },
  {
    id: 'card',
    title: 'Card Component',
    description: 'Build a modern card with shadow and rounded corners',
    targetClasses: 'bg-white rounded-lg shadow-xl p-8 max-w-md mx-auto',
    hint: 'bg-white rounded-lg shadow-xl p-8 max-w-md mx-auto'
  },
  {
    id: 'button',
    title: 'Button Styles',
    description: 'Create a primary button with hover effects',
    targetClasses: 'bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200',
    hint: 'bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200'
  },
  {
    id: 'grid',
    title: 'Grid Layout',
    description: 'Create a responsive grid with 3 columns',
    targetClasses: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6',
    hint: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
  },
  {
    id: 'landing',
    title: 'Full Landing Page',
    description: 'Build a complete landing page with multiple sections',
    targetClasses: '',
    hint: 'Complete landing page - follow the prompts for each section'
  }
]

export default function TailwindLearner() {
  const [currentLesson, setCurrentLesson] = useState(lessons[4]) // Start with landing page
  const [inputValue, setInputValue] = useState('')
  const [isCorrect, setIsCorrect] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const [showHint, setShowHint] = useState(true)

  useEffect(() => {
    if (currentLesson.id === 'landing') {
      // For landing page, we'll use a different approach
      setIsCorrect(true)
      return
    }
    
    const normalizedInput = inputValue.trim().toLowerCase().replace(/\s+/g, ' ')
    const normalizedTarget = currentLesson.targetClasses.trim().toLowerCase().replace(/\s+/g, ' ')
    
    if (normalizedInput === normalizedTarget) {
      setIsCorrect(true)
    } else {
      setIsCorrect(false)
    }
  }, [inputValue, currentLesson])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value)
    setShowHint(false)
  }

  const handleNextLesson = () => {
    const currentIndex = lessons.findIndex(l => l.id === currentLesson.id)
    if (currentIndex < lessons.length - 1) {
      setCurrentLesson(lessons[currentIndex + 1])
      setInputValue('')
      setIsCorrect(false)
      setShowHint(true)
    }
  }

  const handlePrevLesson = () => {
    const currentIndex = lessons.findIndex(l => l.id === currentLesson.id)
    if (currentIndex > 0) {
      setCurrentLesson(lessons[currentIndex - 1])
      setInputValue('')
      setIsCorrect(false)
      setShowHint(true)
    }
  }

  const applyClasses = (classes: string) => {
    setInputValue(classes)
    setShowHint(false)
  }

  if (currentLesson.id === 'landing') {
    return <LandingPagePreview />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md border-b border-slate-200/60 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-5">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Tailwind CSS Interactive Learning
          </h1>
          <p className="text-slate-600 text-sm mt-1.5">Type the Tailwind classes and see the result instantly</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Lesson Info */}
        <div className="mb-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-semibold mb-3">
                  Current Lesson
                </div>
                <h2 className="text-3xl font-bold mb-2 text-slate-900">{currentLesson.title}</h2>
                <p className="text-slate-600 text-lg">{currentLesson.description}</p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handlePrevLesson}
                  disabled={lessons.findIndex(l => l.id === currentLesson.id) === 0}
                  className="px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:scale-105 active:scale-95"
                >
                  ← Previous
                </button>
                <button
                  onClick={handleNextLesson}
                  disabled={lessons.findIndex(l => l.id === currentLesson.id) === lessons.length - 1}
                  className="px-5 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg shadow-indigo-500/50"
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                <label className="text-base font-bold text-slate-900">
                  Type Tailwind Classes:
                </label>
              </div>
              <div className="relative">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={handleInputChange}
                  placeholder="Start typing Tailwind classes..."
                  className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 text-base font-mono transition-all"
                />
                {showHint && currentLesson.hint && (
                  <div className="absolute inset-0 px-5 py-4 pointer-events-none flex items-center">
                    <span className="text-slate-400 font-mono text-base">
                      {currentLesson.hint}
                    </span>
                  </div>
                )}
              </div>
              {isCorrect && (
                <div className="mt-5 p-4 bg-gradient-to-r from-emerald-50 to-green-50 border-2 border-emerald-200 rounded-xl animate-pulse">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center">
                      <span className="text-white text-sm font-bold">✓</span>
                    </div>
                    <p className="text-emerald-700 font-bold">Correct! Great job!</p>
                  </div>
                </div>
              )}
              <button
                onClick={() => applyClasses(currentLesson.targetClasses)}
                className="mt-5 w-full px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl transition-all duration-200 hover:scale-105 active:scale-95"
              >
                Show Answer
              </button>
            </div>

            {/* Preview */}
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                <h3 className="text-base font-bold text-slate-900">Live Preview</h3>
              </div>
              <div className="bg-slate-50 rounded-xl p-8 min-h-[300px] flex items-center justify-center border-2 border-dashed border-slate-200">
                <div className={inputValue || 'text-slate-400'}>
                  {inputValue ? (
                    <div className="text-center">
                      <p className="text-2xl font-bold mb-2 text-slate-900">Your Component</p>
                      <p className="text-slate-600">This is how your classes look!</p>
                    </div>
                  ) : (
                    <p className="text-slate-400">Start typing to see the preview...</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Target Preview */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                <h3 className="text-base font-bold text-slate-900">Target Result</h3>
              </div>
              <div className="bg-slate-50 rounded-xl p-8 min-h-[300px] flex items-center justify-center border-2 border-dashed border-slate-200">
                <div className={currentLesson.targetClasses}>
                  <div className="text-center">
                    <p className="text-2xl font-bold mb-2">Target Component</p>
                    <p className="text-gray-600">This is what you're aiming for!</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

