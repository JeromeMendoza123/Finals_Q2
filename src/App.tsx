import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { TodoProvider } from "./Context/TodoContext";
import Home from "./Pages/Home";
import About from "./Pages/About";

export default function App() {
  return (
    <TodoProvider>
      <BrowserRouter>
        <nav style={{ padding: 12 }}>
          <Link to="/" style={{ marginRight: 12 }}>
            Home
          </Link>
          <Link to="/about">About</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </BrowserRouter>
    </TodoProvider>
  );
}
