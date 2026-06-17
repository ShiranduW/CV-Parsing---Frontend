import { Button } from "../components/ui/button.jsx";
import { Label } from "../components/ui/label.jsx";
import { Input } from "../components/ui/input.jsx";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Form() {
  // Navigate to the search page.
  const navigate = useNavigate();

  // Save the form data to state(memory) using useState.
  const [formData, setFromData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  // Save the CV file to state(memory) using useState.
  const [cvFile, setCvFile] = useState("");

  // Handle the form submission event.
  const handleChange = (e) => {
    setFromData({
      // keep all existing values.
      ...formData,
      // set the value of the changed field.
      [e.target.name]: e.target.value,
    });
  };

  // Handle the CV file change event.
  const handleFileChange = (e) => {
    setCvFile(e.target.files[0]);
  };

  // Handle the form submission event.
  // const handleSubmit = (e) => {
  //   e.preventDefault()
  //   console.log(formData.name)
  //   console.log(formData.email)
  //   console.log(cvFile)
  // }

  // After the form is submitted,
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Create a new FormData object to send the form data to the backend.
    const data = new FormData();
    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("phone", formData.phone);
    data.append("cv", cvFile);

    // After the form is submitted, send the data to the backend as a POST request.
    // Use the fetch API to send the request to the backend.
    const res = await fetch("http://localhost:5000/api/submit", {
      method: "POST",
      // Send the form data as the request body.
      body: data,
    });

    // result is a JSON object that contains the response from the backend.
    const result = await res.json();
    console.log(result); // should show first 300 chars of your CV
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        className="bg-white p-6 rounded-lg shadow-lg w-96 space-y-4"
        onSubmit={handleSubmit}
      >
        {/* navigation row */}
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-blue-600">Job Application</h2>

          {/* Search Candidates Button */}
          <button
            type="button"
            onClick={() => navigate("/search")}
            className="flex items-center gap-1 text-sm text-blue-500 hover:text-blue-700"
          >
            Search Candidates
            <span>→</span>
          </button>
        </div>

        {/* Name Field */}
        <div>
          <Label>Name</Label>
          <Input
            type="text"
            name="name"
            placeholder="Enter your name"
            className="mt-2"
            value={formData.name}
            onChange={handleChange}
          />
        </div>

        {/* Email Field */}
        <div>
          <Label>Email</Label>
          <Input
            type="email"
            name="email"
            placeholder="Enter your email"
            className="mt-2"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        {/* Phone Field */}
        <div>
          <Label>Phone Number</Label>
          <Input
            type="tel"
            name="phone"
            placeholder="Enter your phone number"
            className="mt-2"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>

        {/* CV Upload Field */}
        <div>
          <Label>Upload CV (PDF or DOCX)</Label>
          <Input
            type="file"
            name="cv"
            className="mt-2"
            onChange={handleFileChange}
          />
        </div>

        <div className="flex justify-center">
          <Button>Submit</Button>
        </div>
      </form>
    </div>
  );
}

export default Form;
