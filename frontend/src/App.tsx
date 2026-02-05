import { useState } from 'react'
import InteractionForm from './components/InteractionForm'
import InteractionList from './components/InteractionList'
import './App.css'
import InteractionPage from './components/InteractionPage'

function App() {

  return (
    <>
      <div>
        <header>
          <h1 className="text-4xl font-bold text-red-500">
            Interaction Tracker
          </h1>
          <p>
            Keeping your connections alive with a clean, easy-to-use interaction tracker!
          </p>
        </header>
        <div>
          <InteractionPage />
        </div>
      </div>
    </>
  )
}

export default App
