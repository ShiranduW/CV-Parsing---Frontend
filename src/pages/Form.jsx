import { Button } from '../components/ui/button.jsx'
import { Label } from '../components/ui/label.jsx'
import { Input } from '../components/ui/input.jsx'

function Form() {

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form 
        className="bg-white p-6 rounded-lg shadow-lg w-96 space-y-4"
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
          />
        </div>

        {/* CV Upload Field */}
        <div>
          <Label>Upload CV (PDF or DOCX)</Label>
          <Input
           type="file"
            name="cv"
            className="mt-2"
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