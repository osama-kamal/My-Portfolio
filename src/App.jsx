import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MainLayouts from "./Layouts/MainLayouts";
import Home from "./Pages/Home";
import AboutMe from "./Components/AboutMe/AboutMe";
import ProjectDetails from "./Pages/ProjectDetails";
import ProjectScreens from "./Pages/ProjectScreens";
import ContactMe from "./Components/ContactMe/ContactMe";
import Projects from "./Components/Projects/Projects";
import ScrollManager from "./Utils/ScrollManager";


export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        {/* Main Layout with Header */}
        <Route path="/" element={<MainLayouts />}>
          <Route index element={<Home />} />
          <Route path="/about" element={<AboutMe />} />
          <Route path="/projects" element={<Projects group="all" />} />
          <Route path="/contact" element={<ContactMe />} />
          <Route path="/project/:id" element={<ProjectDetails />} />
          <Route path="/projects/:id/screens" element={<ProjectScreens />} />
          <Route path="/projects/:id" element={<ProjectDetails />} />
          {/* Any other path (e.g. a mistyped or cached link) lands on the home page
              instead of rendering an empty layout. */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}