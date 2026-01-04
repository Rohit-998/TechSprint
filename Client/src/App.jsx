import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import CreatePost from "./pages/Createpost"
import { GridBackground } from "./components/GridBackGround";

const App = () => {
  return (
    <BrowserRouter>
      {/* Background */}
    <GridBackground/>

      {/* Foreground */}
      <div className="relative z-10">
        <Navbar /> {/* ✅ Navbar added here */}
        <div className="pt-20"> {/* Push content below navbar */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/create" element={<CreatePost />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;
