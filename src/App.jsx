import { useState } from 'react'
import "@fontsource/rambla"
import "@fontsource/nunito"
import {Routes, Route} from "react-router-dom"
import HomePage from "./pages/HomePage.jsx"
import NotFound from "./pages/NotFound.jsx"
import Header from "./Components/Header.jsx"
import About from "./pages/About.jsx"
import Login from "./pages/Login.jsx"
import Contact from "./pages/Contact.jsx"
import Register from "./pages/Register.jsx"
import Account from "./pages/Account.jsx"


function App() {

  return (
    <>
    <Header />
      <main className="min-h-[70vh] bg-black">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/register" element={<Register />} />
          <Route path="/account" element={<Account />} />
        </Routes>
      </main>
    </>
  );
}

export default App
