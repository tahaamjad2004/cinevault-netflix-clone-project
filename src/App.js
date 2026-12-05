
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import LoginPage from "./components/loginpage";
import ProfilePage from "./components/profilepage";
import HomePage from "./components/homepage";
import SearchPage from "./components/searchpage";
import MoviePage from "./components/moviepage"; 

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/profiles" element={<ProfilePage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/movie/:rank" element={<MoviePage />} />
      </Routes>
    </Router>
  );
}
