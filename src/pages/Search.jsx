import { Button } from '../components/ui/button.jsx'
import { Input } from '../components/ui/input.jsx'
import { useState } from 'react'

function Search() {
  // Save the search query to state(memory) using useState.
  const [searchQuery, setSearchQuery] = useState('')
  const handleChange = (e) => {
    setSearchQuery(e.target.value)
  }

  // Save the answer to state(memory) using useState.
  const [answer, setAnswer] = useState('')

  // After the search query is submitted, send the query to the backend as a POST request.
  const handleSubmit = async (e) => {
    e.preventDefault()
    const res = await fetch('http://localhost:5000/api/search', {
      method: 'POST',
      headers: { 
        "Content-Type": "application/json" 
      },
      body: JSON.stringify({ query: searchQuery })
    })

    const result = await res.json()
    console.log(result)
    setAnswer(result.answer)
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-3xl mx-auto space-y-6">

        {/* header */}
        <div>
          <h1 className="text-3xl font-bold text-blue-600">
            Candidate Search
          </h1>
          <p className="text-gray-500 mt-1">
            Search candidates using plain English
          </p>
        </div>

        {/* search input + button */}
        <div className="flex gap-2">
          <Input
            type="text"
            placeholder="e.g. Find me a React developer with MongoDB experience"
            className="flex-1"
            onChange={handleChange}
            value={searchQuery}
          />
          <Button onClick={handleSubmit}>Search</Button>
        </div>

        {/* Gemini answer box */}
        {answer && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="font-bold text-gray-700 mb-3">AI Answer</h2>
            <p className="text-gray-600 leading-relaxed whitespace-pre-line">
              {answer}
            </p>
          </div>
        )}
        
        {/* candidate cards */}
        <div className="space-y-4">
          <h2 className="font-bold text-gray-700">
            Matched Candidates
          </h2>

          {/* one card — you will map over real data later */}
          <div className="bg-white rounded-lg shadow p-5">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-bold text-lg text-gray-800">
                Candidate Name
              </h3>
              <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                94% match
              </span>
            </div>
            <p className="text-gray-500 text-sm mb-3">
              email@example.com
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                React
              </span>
              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                Node.js
              </span>
            </div>
          </div>

        </div>

      </div>
    </div>
  )
}

export default Search