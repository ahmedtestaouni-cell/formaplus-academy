import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';

import {
  fetchNotes,
  ajouterNote,
  modifierNote,
  supprimerNote
} from '../features/notes/noteSlice';

function Notes() {
  const dispatch = useDispatch();

  const { liste: notes, loading, error } = useSelector(
    (state) => state.notes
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

  const [note, setNote] = useState('');
  const [stagiaireId, setStagiaireId] = useState('');
  const [groupeId, setGroupeId] = useState('');
  const [idModifier, setIdModifier] = useState(null);

  useEffect(() => {
    dispatch(fetchNotes());
  }, [dispatch]);

  function viderFormulaire() {
    setNote('');
    setStagiaireId('');
    setGroupeId('');
    setIdModifier(null);
  }

  function gererNote(e) {
    e.preventDefault();

    if (!estAdmin) return;

    const valeurNote = Number(note);

    if (
      note.trim() === '' ||
      valeurNote < 0 ||
      valeurNote > 20
    ) {
      alert('Erreur : la note doit être entre 0 et 20 !');
      return;
    }

    const nouvelleNote = {
      type: 'note',
      note: valeurNote,
      stagiaireId,
      groupeId
    };

    if (idModifier === null) {
      dispatch(ajouterNote(nouvelleNote));
    } else {
      dispatch(modifierNote({
        id: idModifier,
        ...nouvelleNote
      }));
    }

    viderFormulaire();
  }

  function preparerModification(item) {
    if (!estAdmin) return;

    setNote(String(item.note));
    setStagiaireId(item.stagiaireId);
    setGroupeId(item.groupeId);
    setIdModifier(item.id);

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function gererSuppression(id) {
    if (!estAdmin) return;

    const confirmation = window.confirm(
      'Voulez-vous vraiment supprimer cette note ?'
    );

    if (!confirmation) return;

    dispatch(supprimerNote(id));
  }

  const moyenne = notes.length > 0
    ? notes.reduce(
        (total, item) => total + Number(item.note || 0),
        0
      ) / notes.length
    : 0;

  const notesValidees = notes.filter(
    (item) => Number(item.note) >= 10
  ).length;

  const notesNonValidees = notes.length - notesValidees;

  return (
    <div className="container-fluid p-4 bg-light min-vh-100">

      {/* En-tête */}
      <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">

        <div>
          <h2 className="fw-bold text-dark mb-1">
            Gestion des notes
          </h2>

          <p className="text-muted mb-0">
            Gérez et suivez les résultats des stagiaires.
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
              <p className="text-muted mb-1">Nombre de notes</p>
              <h3 className="fw-bold text-primary mb-0">
                {notes.length}
              </h3>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <p className="text-muted mb-1">Moyenne générale</p>
              <h3 className="fw-bold text-success mb-0">
                {moyenne.toFixed(2)} / 20
              </h3>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <p className="text-muted mb-1">Notes validées</p>
              <h3 className="fw-bold text-warning mb-0">
                {notesValidees}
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
                ? 'Ajouter une note'
                : 'Modifier une note'}
            </h5>
          </div>

          <div className="card-body p-4">

            <form onSubmit={gererNote}>

              <div className="row g-3">

                <div className="col-md-4">
                  <label className="form-label fw-semibold">
                    Note / 20
                  </label>

                  <input
                    type="number"
                    min="0"
                    max="20"
                    step="0.01"
                    className="form-control"
                    placeholder="Ex: 15.5"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    required
                  />
                </div>

                <div className="col-md-4">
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

                <div className="col-md-4">
                  <label className="form-label fw-semibold">
                    ID du groupe
                  </label>

                  <input
                    type="text"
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
                  {idModifier === null
                    ? 'Ajouter la note'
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
            Liste des notes
          </h5>
        </div>

        <div className="card-body p-0">

          {loading && (
            <p className="text-center p-4 mb-0">
              Chargement des notes...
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
                    <th>Note</th>
                    <th>ID Stagiaire</th>
                    <th>ID Groupe</th>
                    <th>Résultat</th>
                    {estAdmin && <th>Actions</th>}
                  </tr>
                </thead>

                <tbody>

                  {notes.length === 0 ? (
                    <tr>
                      <td
                        colSpan={estAdmin ? 6 : 5}
                        className="text-center text-muted p-4"
                      >
                        Aucune note trouvée.
                      </td>
                    </tr>
                  ) : (
                    notes.map((item) => (
                      <tr key={item.id}>

                        <td className="p-3 fw-bold">
                          {item.id}
                        </td>

                        <td className="fw-bold">
                          {item.note} / 20
                        </td>

                        <td>{item.stagiaireId}</td>

                        <td>{item.groupeId}</td>

                        <td>
                          {Number(item.note) >= 10 ? (
                            <span className="badge bg-success">
                              Validé
                            </span>
                          ) : (
                            <span className="badge bg-danger">
                              Non validé
                            </span>
                          )}
                        </td>

                        {estAdmin && (
                          <td>
                            <div className="d-flex gap-2">

                              <button
                                className="btn btn-warning btn-sm"
                                onClick={() => preparerModification(item)}
                              >
                                Modifier
                              </button>

                              <button
                                className="btn btn-danger btn-sm"
                                onClick={() => gererSuppression(item.id)}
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

export default Notes;
