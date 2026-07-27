import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Qualifications from "./pages/Qualifications";
import Services from "./pages/Services";
import Contact from "./pages/Contact";

import SignUp from "./Forms/SignUp";
import SignIn from "./Forms/SignIn";
import ProjectForm from "./Forms/ProjectForm";
import QualificationForm from "./Forms/QualificationForm";
import ContactForm from "./Forms/ContactForm";


function App() {

  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/projects" element={<Projects />} />

        <Route path="/qualifications" element={<Qualifications />} />

        <Route path="/services" element={<Services />} />

        <Route path="/contact" element={<Contact />} />


        <Route path="/signup" element={<SignUp />} />

      <Route path="/signin" element={<SignIn />} />

      <Route path="/project-form" element={<ProjectForm />} />

      <Route path="/qualification-form" element={<QualificationForm />} />

      <Route path="/contact-form" element={<ContactForm />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;