import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';

import {
  fetchAbsences,
  ajouterAbsence,
  modifierAbsence,
  supprimerAbsence
} from '../features/absences/absenceSlice';

function Absences() {
  const dispatch = useDispatch();

  const { liste: absences, loading, error } = useSelector(
    (state) => state.absences
  );

  const [utilisateur] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('utilisateur') || 'null');
    } catch {
      return null;
    }
  });

  const estAdmin =
    utilisateur?.role?.trim().toLowerCase() === 'admin';

  const [dateAbsence, setDateAbsence] = useState('');
  const [motif, setMotif] = useState('');
  const [stagiaireId, setStagiaireId] = useState('');
  const [idModifier, setIdModifier] = useState(null);

  useEffect(() => {
    dispatch(fetchAbsences());
  }, [dispatch]);

  function viderFormulaire() {
    setDateAbsence('');
    setMotif('');
    setStagiaireId('');
    setIdModifier(null);
  }

  function gererAbsence(e) {
    e.preventDefault();

    if (!estAdmin) return;

    const absence = {
      type: 'absence',
      dateAbsence,
      motif,
      stagiaireId
    };

    if (idModifier === null) {
      dispatch(ajouterAbsence(absence));
    } else {
      dispatch(modifierAbsence({
        id: idModifier,
        ...absence
      }));
    }

    viderFormulaire();
  }

  function preparerModification(absence) {
    if (!estAdmin) return;

    setDateAbsence(absence.dateAbsence);
    setMotif(absence.motif);
    setStagiaireId(absence.stagiaireId);
    setIdModifier(absence.id);

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function gererSuppression(id) {
    if (!estAdmin) return;

    const confirmation = window.confirm(
      'Voulez-vous vraiment supprimer cette absence ?'
    );

    if (!confirmation) return;

    dispatch(supprimerAbsence(id));
  }

  const nombreMotifs = new Set(
    absences.map((absence) => absence.motif?.trim().toLowerCase())
      .filter(Boolean)
  ).size;

  const nombreStagiaires = new Set(
    absences.map((absence) => absence.stagiaireId)
      .filter(Boolean)
  ).size;

  return (
    <div className="container-fluid p-4 bg-light min-vh-100">

      {/* En-tête */}
      <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">

        <div>
          <h2 className="fw-bold text-dark mb-1">
            Gestion des absences
          </h2>

          <p className="text-muted mb-0">
            Gérez et suivez les absences des stagiaires.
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
              <p className="text-muted mb-1">Total absences</p>
              <h3 className="fw-bold text-primary mb-0">
                {absences.length}
              </h3>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <p className="text-muted mb-1">Motifs différents</p>
              <h3 className="fw-bold text-success mb-0">
                {nombreMotifs}
              </h3>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <p className="text-muted mb-1">Stagiaires concernés</p>
              <h3 className="fw-bold text-warning mb-0">
                {nombreStagiaires}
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
                ? 'Ajouter une absence'
                : 'Modifier une absence'}
            </h5>
          </div>

          <div className="card-body p-4">

            <form onSubmit={gererAbsence}>

              <div className="row g-3">

                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Date d'absence
                  </label>

                  <input
                    type="date"
                    className="form-control"
                    value={dateAbsence}
                    onChange={(e) => setDateAbsence(e.target.value)}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Motif
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="Ex: Maladie"
                    value={motif}
                    onChange={(e) => setMotif(e.target.value)}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    ID du stagiaire
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="Ex: 1"
                    value={stagiaireId}
                    onChange={(e) => setStagiaireId(e.target.value)}
                    required
                  />
                </div>

              </div>

              <div className="d-flex gap-2 mt-4">

                <button type="submit" className="btn btn-primary px-4">
                  {idModifier === null
                    ? 'Ajouter l’absence'
                    : 'Enregistrer'}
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
            Liste des absences
          </h5>
        </div>

        <div className="card-body p-0">

          {loading && (
            <p className="text-center p-4 mb-0">
              Chargement des absences...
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
                    <th>Date</th>
                    <th>Motif</th>
                    <th>ID Stagiaire</th>
                    {estAdmin && <th>Actions</th>}
                  </tr>
                </thead>

                <tbody>

                  {absences.length === 0 ? (
                    <tr>
                      <td
                        colSpan={estAdmin ? 5 : 4}
                        className="text-center text-muted p-4"
                      >
                        Aucune absence trouvée.
                      </td>
                    </tr>
                  ) : (
                    absences.map((absence) => (
                      <tr key={absence.id}>

                        <td className="p-3 fw-bold">
                          {absence.id}
                        </td>

                        <td>{absence.dateAbsence}</td>

                        <td>
                          <span className="badge bg-warning text-dark">
                            {absence.motif}
                          </span>
                        </td>

                        <td>{absence.stagiaireId}</td>

                        {estAdmin && (
                          <td>
                            <div className="d-flex gap-2">

                              <button
                                className="btn btn-warning btn-sm"
                                onClick={() => preparerModification(absence)}
                              >
                                Modifier
                              </button>

                              <button
                                className="btn btn-danger btn-sm"
                                onClick={() => gererSuppression(absence.id)}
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

export default Absences;
