import { Button } from '../components/ui/button.jsx'
import { Label } from '../components/ui/label.jsx'
import { Input } from '../components/ui/input.jsx'
import { useState } from 'react'

function Form() {
  // Save the form data to state(memory) using useState.
  const [formData, setFromData] = useState({
    name: '',
    email: '',
    phone: '',
  })

  // Save the CV file to state(memory) using useState.
  const [cvFile, setCvFile] = useState('')

  // Handle the form submission event.
  const handleChange = (e) => {
    setFromData({
      // keep all existing values.
      ...formData,
      // set the value of the changed field.
      [e.target.name]: e.target.value
    })
  }

  // Handle the CV file change event.
  const handleFileChange = (e) => {
    setCvFile(e.target.files[0])
  }

  // Handle the form submission event.
  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(formData.name)  
    console.log(formData.email)  
    console.log(cvFile) 
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form 
        className="bg-white p-6 rounded-lg shadow-lg w-96 space-y-4"
        onSubmit={handleSubmit}
      >
        <h2 className="text-2xl font-bold text-center text-blue-600">Job Application</h2>

        {/* Name Field */}
        <div>
          <Label>Name</Label>
          <Input
            type="text"
            name="name"
            placeholder="Enter your name"
            className="mt-2"
            value = {formData.name}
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
            value = {formData.email}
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
            value = {formData.phone}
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
          <Button>
          Submit
        </Button>
        </div>
        
      </form>
    </div>
  );
}

export default Form;