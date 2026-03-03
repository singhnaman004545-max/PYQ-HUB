/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import HomePage from './components/HomePage';
import PYQSelection from './pages/PYQSelection';
import StreamSelection from './pages/StreamSelection';
import SubjectSelection from './pages/SubjectSelection';
import YearSelection from './pages/YearSelection';
import PaperView from './pages/PaperView';
import Login from './pages/Login';
import './index.css';

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <Router>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/pyq-selection" element={<PYQSelection />} />
            <Route path="/class/12" element={<StreamSelection />} />
            <Route path="/class/:classId/stream/:streamId" element={<SubjectSelection />} />
            <Route path="/class/:classId" element={<SubjectSelection />} />
            <Route path="/class/:classId/subject/:subject" element={<YearSelection />} />
            <Route path="/paper/:paperId" element={<PaperView />} />
          </Routes>
        </Router>
      </ThemeProvider>
    </AuthProvider>
  );
}
