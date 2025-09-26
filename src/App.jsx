// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Auth/Login';
import Index from './components/Index/Index';
import Logout from './components/Auth/Logout';
import Formulario from './components/Formulario/Formulario';
import Pacientes from './components/Pacientes/Pacientes';
import ExpedientePaciente from './components/Expedientes/Expedientes';
import Profile from './components/Profile/Profile';
import './assets/static/styles.css'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Index />} />
        <Route path="/pacientes" element={<Pacientes />} />
        <Route path="/formulario" element={<Formulario />} />
        <Route path="/formulario/:id" element={<Formulario />} />
        <Route path="/expedientes" element={<ExpedientePaciente />} />
        <Route path="/expedientes/:id" element={<ExpedientePaciente />} />
        <Route path="/perfil" element={<Profile />} />
        <Route path="/logout" element={<Logout />} />
      </Routes>
    </Router>
  );
}

export default App;