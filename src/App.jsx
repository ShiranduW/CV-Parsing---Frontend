import { BrowserRouter, Routes, Route } from "react-router-dom";
import Form from "./pages/Form.jsx";
import Search from "./pages/SEarch.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Form />} />
        <Route path="/search" element={<Search />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
