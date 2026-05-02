import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";

function App() {
  const students = [
    { id: 1, name: "Amal Perera", age: 21, course: "Information Technology", isActive: true },
    { id: 2, name: "Nimesha Silva", age: 22, course: "Business Management", isActive: false },
    { id: 3, name: "Kasun Fernando", age: 20, course: "Engineering", isActive: true },
    { id: 4, name: "Dilani Ranasinghe", age: 23, course: "Information Technology", isActive: true },
    { id: 5, name: "Tharindu Wijesinghe", age: 21, course: "Business Management", isActive: false },
    { id: 6, name: "Sanduni Jayawardena", age: 22, course: "Engineering", isActive: true }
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