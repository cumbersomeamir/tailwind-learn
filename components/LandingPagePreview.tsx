'use client'

import { useState } from 'react'

export default function LandingPagePreview() {
  const [inputValue, setInputValue] = useState('')

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 py-6 px-8 shadow-xl">
        <h1 className="text-3xl font-bold">🎨 Tailwind CSS Live Preview</h1>
        <p className="text-indigo-200 mt-1">Type classes below and watch them apply instantly!</p>
      </div>

      <div className="p-8 max-w-6xl mx-auto">
        {/* Input Section - FIRST */}
        <div className="bg-slate-800 rounded-2xl p-6 shadow-2xl mb-8 border border-slate-700">
          <label className="block text-lg font-bold mb-4 text-white flex items-center gap-2">
            <span className="text-2xl">✍️</span> Enter Tailwind Classes:
          </label>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type Tailwind classes here... e.g. bg-blue-500 p-8 text-white"
            className="w-full px-6 py-5 text-xl font-mono bg-slate-900 border-2 border-slate-600 rounded-xl focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/30 text-white placeholder-slate-500"
          />
          
          {/* Quick Examples */}
          <div className="mt-6">
            <p className="text-slate-400 text-sm mb-3 font-semibold">💡 Quick Examples (click to try):</p>
            <div className="flex flex-wrap gap-3">
              <button 
                onClick={() => setInputValue('bg-blue-500 p-8 text-white rounded-xl')}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Blue Box
              </button>
              <button 
                onClick={() => setInputValue('bg-gradient-to-r from-purple-500 to-pink-500 p-8 text-white rounded-2xl shadow-2xl')}
                className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-colors font-medium"
              >
                Gradient
              </button>
              <button 
                onClick={() => setInputValue('bg-emerald-500 p-12 text-white text-center rounded-3xl')}
                className="px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors font-medium"
              >
                Emerald Card
              </button>
              <button 
                onClick={() => setInputValue('bg-amber-400 p-8 text-black border-4 border-amber-600 rounded-lg font-bold')}
                className="px-4 py-2 bg-amber-400 text-black rounded-lg hover:bg-amber-500 transition-colors font-medium"
              >
                Warning Style
              </button>
              <button 
                onClick={() => setInputValue('')}
                className="px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-500 transition-colors font-medium"
              >
                Clear
              </button>
            </div>
          </div>
        </div>

        {/* Preview Section - Shows result */}
        <div className="bg-slate-800 rounded-2xl overflow-hidden shadow-2xl border border-slate-700">
          <div className="bg-slate-700 px-4 py-3 flex items-center gap-3">
            <div className="flex gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500"></span>
              <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
              <span className="w-3 h-3 rounded-full bg-green-500"></span>
            </div>
            <span className="text-slate-300 font-mono text-sm">Preview</span>
          </div>
          
          <div className="p-6 bg-white min-h-[350px]">
            {/* This is the preview area - classes from input are applied here */}
            <div 
              key={inputValue} 
              className={inputValue || 'p-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 text-center min-h-[300px] flex items-center justify-center'}
            >
              {inputValue ? (
                <>
                  <h2 className="text-4xl font-bold mb-4">Hello World</h2>
                  <p className="text-lg mb-6">Your Tailwind styles are now applied!</p>
                  <button className="px-6 py-3 bg-slate-800 text-white rounded-lg font-semibold hover:bg-slate-700 transition-colors">
                    Sample Button
                  </button>
                </>
              ) : (
                <div>
                  <p className="text-xl mb-2">👆 Type Tailwind classes above</p>
                  <p className="text-sm text-gray-400">Your styles will be applied to this preview area</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Current Classes Display */}
        {inputValue && (
          <div className="mt-6 bg-slate-800 p-4 rounded-xl font-mono text-sm border border-slate-700">
            <span className="text-slate-400">className=</span>
            <span className="text-emerald-400">"{inputValue}"</span>
          </div>
        )}
      </div>
    </div>
  )
}
