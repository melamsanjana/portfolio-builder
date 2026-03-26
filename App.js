import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Form from "./pages/Form";
import Portfolio from "./pages/Portfolio";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/form" element={<Form />} />
        <Route path="/portfolio/:id" element={<Portfolio />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;