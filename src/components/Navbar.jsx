import { Link, useNavigate } from 'react-router-dom';
import useUtilisateur from '../hooks/useUtilisateur';

function Navbar() {
  const navigate = useNavigate();
  const utilisateur = useUtilisateur();

  function deconnexion() {
    localStorage.removeItem('utilisateur');

    window.dispatchEvent(new Event('utilisateurChange'));

    navigate('/login');
  }

  return (
    <nav className="navbar navbar-dark bg-dark w-100 px-3">
      <div className="container-fluid">

        <Link className="navbar-brand fw-bold" to="/">
          FormaPlus Academy
        </Link>

        {utilisateur && (
          <div className="d-flex align-items-center flex-wrap mx-auto gap-2">
            <Link className="nav-link text-white bg-primary rounded px-3" to="/stagiaires">
              Stagiaires
            </Link>

            <Link className="nav-link text-white bg-primary rounded px-3" to="/groupes">
              Groupes
            </Link>

            <Link className="nav-link text-white bg-primary rounded px-3" to="/modules">
              Modules
            </Link>

            <Link className="nav-link text-white bg-primary rounded px-3" to="/absences">
              Absences
            </Link>

            <Link className="nav-link text-white bg-primary rounded px-3" to="/notes">
              Notes
            </Link>
          </div>
        )}

        {utilisateur && (
          <div className="d-flex align-items-center gap-2 flex-wrap">
            <span className="text-white small">
              {utilisateur.email} ({utilisateur.role})
            </span>

            <button
              className="btn btn-danger btn-sm"
              onClick={deconnexion}
            >
              Déconnexion
            </button>
          </div>
        )}

      </div>
    </nav>
  );
}

export default Navbar;
