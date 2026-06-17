import { Button } from "../components/ui/button.jsx";
import { Input } from "../components/ui/input.jsx";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Search() {
  // Navigate to the form page.
  const navigate = useNavigate();

  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(false);

  // Save the search query to state(memory) using useState.
  const [searchQuery, setSearchQuery] = useState("");
  const handleChange = (e) => {
    setSearchQuery(e.target.value);
  };

  // Save the answer to state(memory) using useState.
  const [answer, setAnswer] = useState("");

  // After the search query is submitted, send the query to the backend as a POST request.
  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("http://localhost:5000/api/search", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query: searchQuery }),
    });

    const result = await res.json();
    console.log(result);
    // answer is a JSON object that contains the response from the backend.
    setAnswer(result.answer);
    setCandidates(result.candidates);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* header */}
        <div>
          <h1 className="text-3xl font-bold text-blue-600">Candidate Search</h1>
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
          <h2 className="font-bold text-gray-700">Matched Candidates</h2>

          {/* show candidates only when they exist */}
          {candidates.length > 0 && (
            <div className="space-y-4">
              {candidates.map((c, i) => (
                <div key={i} className="bg-white rounded-lg shadow p-5">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-gray-800">{c.name}</h3>
                    <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                      {c.score
                        ? `${(c.score * 100).toFixed(0)}% match`
                        : "Matched"}
                    </span>
                  </div>
                  <p className="text-gray.500 text-sm mt-1">{c.email}</p>
                  <p className="text-gray.500 text-sm mt-1">{c.phone}</p>
                </div>
              ))}
            </div>
          )}

          {/* loading state */}
          {loading && <p className="text-center text-gray-500">Searching...</p>}
        </div>
        <div>
          <button 
          className="flex items-center gap-1 text-sm text-blue-500 hover:text-blue-700"         
          onClick={() => navigate("/")}>
            ← Back to Application Form
          </button>
        </div>
      </div>
    </div>
  );
}

export default Search;
