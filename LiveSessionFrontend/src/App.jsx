import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import TeacherPage from './pages/AdminPage';
import StudentPage from './pages/StudentPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<TeacherPage />} />
        <Route path="/session/:uniqueId" element={<StudentPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
