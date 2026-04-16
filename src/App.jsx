import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-blue-500 mb-4">
          Tailwind CSS v4 is Working! 🎉
        </h1>
        <p className="text-xl">You can now use any Tailwind classes.</p>
        <button className="mt-6 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium">
          Test Button
        </button>
      </div>
    </div>
  )
}

export default App
