import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';

import {
  fetchModules,
  ajouterModule,
  modifierModule,
  supprimerModule
} from '../features/modules/moduleSlice';

function Modules() {
  const dispatch = useDispatch();

  const { liste: modules, loading, error } = useSelector(
    (state) => state.modules
  );

  const [utilisateur] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('utilisateur') || 'null');
    } catch {
      return null;
    }
  });

  const estAdmin = utilisateur?.role?.trim().toLowerCase() === 'admin';

  const [nomModule, setNomModule] = useState('');
  const [masseHoraire, setMasseHoraire] = useState('');
  const [coefficient, setCoefficient] = useState('');
  const [groupeId, setGroupeId] = useState('');
  const [idModifier, setIdModifier] = useState(null);

  useEffect(() => {
    dispatch(fetchModules());
  }, [dispatch]);

  function viderFormulaire() {
    setNomModule('');
    setMasseHoraire('');
    setCoefficient('');
    setGroupeId('');
    setIdModifier(null);
  }

  function gererModule(e) {
    e.preventDefault();

    if (!estAdmin) return;

    const module = {
      type: 'module',
      nomModule,
      masseHoraire: Number(masseHoraire),
      coefficient: Number(coefficient),
      groupeId
    };

    if (idModifier === null) {
      dispatch(ajouterModule(module));
    } else {
      dispatch(modifierModule({
        id: idModifier,
        ...module
      }));
    }

    viderFormulaire();
  }

  function preparerModification(module) {
    if (!estAdmin) return;

    setNomModule(module.nomModule);
    setMasseHoraire(module.masseHoraire);
    setCoefficient(module.coefficient);
    setGroupeId(module.groupeId);
    setIdModifier(module.id);

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function gererSuppression(id) {
    if (!estAdmin) return;

    const confirmation = window.confirm(
      'Voulez-vous vraiment supprimer ce module ?'
    );

    if (!confirmation) return;

    dispatch(supprimerModule(id));
  }

  const totalHeures = modules.reduce(
    (total, module) => total + Number(module.masseHoraire || 0),
    0
  );

  const totalCoefficients = modules.reduce(
    (total, module) => total + Number(module.coefficient || 0),
    0
  );

  return (
    <div className="container-fluid p-4 bg-light min-vh-100">

      {/* En-tête */}
      <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">

        <div>
          <h2 className="fw-bold text-dark mb-1">
            Gestion des modules
          </h2>

          <p className="text-muted mb-0">
            Gérez les modules et leurs informations pédagogiques.
          </p>
        </div>

        <span className="badge bg-primary fs-6 p-2">
          {estAdmin ? 'Administrateur' : 'Formateur'}
        </span>

      </div>

      {/* Statistiques */}
      <div className="row g-3 mb-4">

        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <p className="text-muted mb-1">Total modules</p>
              <h3 className="fw-bold text-primary mb-0">
                {modules.length}
              </h3>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <p className="text-muted mb-1">Total masse horaire</p>
              <h3 className="fw-bold text-success mb-0">
                {totalHeures} h
              </h3>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <p className="text-muted mb-1">Total coefficients</p>
              <h3 className="fw-bold text-warning mb-0">
                {totalCoefficients}
              </h3>
            </div>
          </div>
        </div>

      </div>

      {/* Formulaire */}
      {estAdmin && (
        <div className="card border-0 shadow-sm mb-4">

          <div className="card-header bg-white py-3">
            <h5 className="fw-bold mb-0">
              {idModifier === null
                ? 'Ajouter un module'
                : 'Modifier un module'}
            </h5>
          </div>

          <div className="card-body p-4">

            <form onSubmit={gererModule}>

              <div className="row g-3">

                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Nom du module
                  </label>

                  <input
                    className="form-control"
                    placeholder="Ex: Gestion des données"
                    value={nomModule}
                    onChange={(e) => setNomModule(e.target.value)}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Masse horaire
                  </label>

                  <input
                    type="number"
                    min="1"
                    className="form-control"
                    placeholder="Ex: 95"
                    value={masseHoraire}
                    onChange={(e) => setMasseHoraire(e.target.value)}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Coefficient
                  </label>

                  <input
                    type="number"
                    min="1"
                    className="form-control"
                    placeholder="Ex: 3"
                    value={coefficient}
                    onChange={(e) => setCoefficient(e.target.value)}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    ID du groupe
                  </label>

                  <input
                    className="form-control"
                    placeholder="Ex: 5"
                    value={groupeId}
                    onChange={(e) => setGroupeId(e.target.value)}
                    required
                  />
                </div>

              </div>

              <div className="d-flex gap-2 mt-4">

                <button type="submit" className="btn btn-primary px-4">
                  {idModifier === null ? 'Ajouter le module' : 'Enregistrer'}
                </button>

                {idModifier !== null && (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={viderFormulaire}
                  >
                    Annuler
                  </button>
                )}

              </div>

            </form>

          </div>
        </div>
      )}

      {/* Tableau */}
      <div className="card border-0 shadow-sm">

        <div className="card-header bg-white py-3">
          <h5 className="fw-bold mb-0">
            Liste des modules
          </h5>
        </div>

        <div className="card-body p-0">

          {loading && (
            <p className="text-center p-4 mb-0">
              Chargement des modules...
            </p>
          )}

          {error && (
            <p className="alert alert-danger m-3">
              {error}
            </p>
          )}

          {!loading && !error && (
            <div className="table-responsive">

              <table className="table table-hover align-middle mb-0">

                <thead className="table-dark">
                  <tr>
                    <th className="p-3">ID</th>
                    <th>Nom du module</th>
                    <th>Masse horaire</th>
                    <th>Coefficient</th>
                    <th>ID Groupe</th>
                    {estAdmin && <th>Actions</th>}
                  </tr>
                </thead>

                <tbody>

                  {modules.length === 0 ? (
                    <tr>
                      <td
                        colSpan={estAdmin ? 6 : 5}
                        className="text-center text-muted p-4"
                      >
                        Aucun module trouvé.
                      </td>
                    </tr>
                  ) : (
                    modules.map((module) => (
                      <tr key={module.id}>

                        <td className="p-3 fw-bold">
                          {module.id}
                        </td>

                        <td className="fw-semibold">
                          {module.nomModule}
                        </td>

                        <td>
                          <span className="badge bg-info text-dark">
                            {module.masseHoraire} h
                          </span>
                        </td>

                        <td>{module.coefficient}</td>

                        <td>{module.groupeId}</td>

                        {estAdmin && (
                          <td>
                            <div className="d-flex gap-2">

                              <button
                                className="btn btn-warning btn-sm"
                                onClick={() => preparerModification(module)}
                              >
                                Modifier
                              </button>

                              <button
                                className="btn btn-danger btn-sm"
                                onClick={() => gererSuppression(module.id)}
                              >
                                Supprimer
                              </button>

                            </div>
                          </td>
                        )}

                      </tr>
                    ))
                  )}

                </tbody>

              </table>

            </div>
          )}

        </div>
      </div>

    </div>
  );
}

export default Modules;
