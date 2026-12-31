
import { Outlet, Link } from 'react-router-dom';

function StagiairesLayout() {
  return (
    <div className="container p-4">
      <nav className="nav mb-3">
        <Link className="nav-link" to="/stagiaires">
          Liste des stagiaires
        </Link>

        <Link className="nav-link" to="/stagiaires/1">
          Détails du stagiaire
        </Link>
      </nav>

      <Outlet />
    </div>
  );
}

export default StagiairesLayout;
