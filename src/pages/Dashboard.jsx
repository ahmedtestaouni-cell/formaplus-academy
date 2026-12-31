import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { fetchStagiaires } from '../features/stagiaires/stagiaireSlice';
import { fetchGroupes } from '../features/groupes/groupesSlice';
import { fetchModules } from '../features/modules/moduleSlice';
import { fetchAbsences } from '../features/absences/absenceSlice';

import { selectNombreStagiaires } from '../features/stagiaires/stagiaireSelectors';

import useUtilisateur from '../hooks/useUtilisateur';

function Dashboard() {
  const dispatch = useDispatch();

  const utilisateur = useUtilisateur();

  const nombreStagiaires = useSelector(selectNombreStagiaires);
  const groupes = useSelector((state) => state.groupes.liste);
  const modules = useSelector((state) => state.modules.liste);
  const absences = useSelector((state) => state.absences.liste);

  useEffect(() => {
    dispatch(fetchStagiaires());
    dispatch(fetchGroupes());
    dispatch(fetchModules());
    dispatch(fetchAbsences());
  }, [dispatch]);

  const statistiques = [
    {
      titre: 'Stagiaires',
      nombre: nombreStagiaires,
      couleur: 'primary',
      description: 'Nombre total des stagiaires'
    },
    {
      titre: 'Groupes',
      nombre: groupes.length,
      couleur: 'success',
      description: 'Groupes de formation'
    },
    {
      titre: 'Modules',
      nombre: modules.length,
      couleur: 'warning',
      description: 'Modules disponibles'
    },
    {
      titre: 'Absences',
      nombre: absences.length,
      couleur: 'danger',
      description: 'Absences enregistrées'
    }
  ];

  return (
    <div className="container-fluid p-4">

      <div className="mb-4">
        <h2 className="fw-bold">
          Bienvenue {utilisateur?.email} à FormaPlus Academy
        </h2>

        <p className="text-muted">
          Tableau de bord de gestion du centre de formation
        </p>

        {utilisateur && (
          <span className="badge bg-primary">
            {utilisateur.role}
          </span>
        )}
      </div>

      <div className="row g-4">

        {statistiques.map((stat) => (
          <div className="col-sm-6 col-xl-3" key={stat.titre}>
            <div className={`card border-0 shadow-sm border-start border-4 border-${stat.couleur}`}>
              <div className="card-body">

                <h6 className="text-muted">
                  {stat.titre}
                </h6>

                <h2 className={`fw-bold text-${stat.couleur}`}>
                  {stat.nombre}
                </h2>

                <p className="text-muted small mb-0">
                  {stat.description}
                </p>

              </div>
            </div>
          </div>
        ))}

      </div>

      <div className="card border-0 shadow-sm mt-5">
        <div className="card-body p-4">

          <h5 className="fw-bold mb-2">
            FormaPlus Academy
          </h5>

          <p className="text-muted mb-0">
            Gérez facilement les stagiaires, les groupes,
            les modules, les absences et les notes.
          </p>

        </div>
      </div>

    </div>
  );
}

export default Dashboard;
