
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

import Dashboard from './pages/Dashboard';
import Stagiaires from './pages/Stagiaires';
import Groupes from './pages/Groupes';
import Modules from './pages/Modules';
import Absences from './pages/Absences';
import Notes from './pages/Notes';
import DetailStagiaire from './pages/DetailStagiaire';
import StagiairesLayout from './pages/StagiairesLayout';
import Login from './pages/Login';
import Unauthorized from './pages/Unauthorized';

import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

function NotFound() {
  return (
    <div className="container text-center p-5">
      <h1 className="display-1">404</h1>
      <h3>Page introuvable</h3>
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <div key={location.pathname} className="page-animation">
      <Routes location={location}>
        <Route path="/login" element={<Login />} />
        <Route path="/unauthorized" element={<Unauthorized />} />

        <Route element={<ProtectedRoute roles={['admin', 'formateur']} />}>
          <Route path="/" element={<Dashboard />} />

          <Route path="/stagiaires" element={<StagiairesLayout />}>
            <Route index element={<Stagiaires />} />
            <Route path=":id" element={<DetailStagiaire />} />
          </Route>

          <Route path="/groupes" element={<Groupes />} />
          <Route path="/modules" element={<Modules />} />
          <Route path="/absences" element={<Absences />} />
          <Route path="/notes" element={<Notes />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <AnimatedRoutes />
    </BrowserRouter>
  );
}

export default App;
