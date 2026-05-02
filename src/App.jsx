import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";

function App() {
  const students = [
    { id: 1, name: "Vathumy", age: 19, course: "Information Technology", isActive: true },
    { id: 2, name: "Agastigan", age: 22, course: "Business Management", isActive: false },
    { id: 3, name: "Kiruthika", age: 26, course: "Engineering", isActive: true },
    { id: 4, name: "Pooja", age: 23, course: "Information Technology", isActive: true },
    { id: 5, name: "Abisha", age: 22, course: "Business Management", isActive: false },
    { id: 6, name: "Jey", age: 29, course: "Engineering", isActive: true }
  ];

  useEffect(() => {
    console.log("Student Directory Loaded");
    document.title = `${students.length} Students | Directory`;
  }, []);

  return (
    <BrowserRouter>
      <Header />
<div className="main-content">
      <Routes>
        <Route path="/" element={<Home students={students} />} />
        <Route path="/about" element={<About />} />
      </Routes>
</div>
      <Footer />
    </BrowserRouter>
  );
}

export default App;