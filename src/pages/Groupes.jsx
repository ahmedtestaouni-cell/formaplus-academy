import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';

import {
  fetchGroupes,
  ajouterGroupe,
  modifierGroupe,
  supprimerGroupe
} from '../features/groupes/groupesSlice';

import { fetchStagiaires } from '../features/stagiaires/stagiaireSlice';
import useDebounce from '../hooks/useDebounce';

function Groupes() {
  const dispatch = useDispatch();

  const { liste: groupes, loading, error } = useSelector(
    (state) => state.groupes
  );

  const stagiaires = useSelector(
    (state) => state.stagiaires.liste
  );

  const [utilisateur] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('utilisateur') || 'null');
    } catch {
      return null;
    }
  });

  const estAdmin = utilisateur?.role?.trim().toLowerCase() === 'admin';

  const [nomGroupe, setNomGroupe] = useState('');
  const [filiere, setFiliere] = useState('');
  const [niveau, setNiveau] = useState('');
  const [anneeFormation, setAnneeFormation] = useState('');
  const [idModifier, setIdModifier] = useState(null);

  // Recherche
  const [recherche, setRecherche] = useState('');
  const rechercheDebouncee = useDebounce(recherche, 500);

  useEffect(() => {
    dispatch(fetchGroupes());
    dispatch(fetchStagiaires());
  }, [dispatch]);

  // Filtrer les groupes
  const groupesFiltres = groupes.filter((groupe) =>
    `${groupe.nomGroupe} ${groupe.filiere} ${groupe.niveau}`
      .toLowerCase()
      .includes(rechercheDebouncee.toLowerCase())
  );

  function viderFormulaire() {
    setNomGroupe('');
    setFiliere('');
    setNiveau('');
    setAnneeFormation('');
    setIdModifier(null);
  }

  function gererGroupe(e) {
    e.preventDefault();

    if (!estAdmin) return;

    const groupe = {
      nomGroupe,
      filiere,
      niveau,
      anneeFormation
    };

    if (idModifier === null) {
      dispatch(ajouterGroupe(groupe));
    } else {
      dispatch(modifierGroupe({
        id: idModifier,
        ...groupe
      }));
    }

    viderFormulaire();
  }

  function preparerModification(groupe) {
    if (!estAdmin) return;

    setNomGroupe(groupe.nomGroupe);
    setFiliere(groupe.filiere);
    setNiveau(groupe.niveau);
    setAnneeFormation(groupe.anneeFormation);
    setIdModifier(groupe.id);

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function gererSuppression(id) {
    if (!estAdmin) return;

    const confirmation = window.confirm(
      'Voulez-vous vraiment supprimer ce groupe ?'
    );

    if (!confirmation) return;

    const resultat = await dispatch(fetchStagiaires());

    if (!fetchStagiaires.fulfilled.match(resultat)) {
      alert('Erreur : impossible de vérifier les stagiaires !');
      return;
    }

    const listeStagiaires = resultat.payload;

    const groupeUtilise = listeStagiaires.some(
      (stagiaire) =>
        String(stagiaire.groupeId).trim() === String(id).trim()
    );

    if (groupeUtilise) {
      alert(
        'Erreur : impossible de supprimer ce groupe car il contient des stagiaires !'
      );
      return;
    }

    dispatch(supprimerGroupe(id));
  }

  // Statistiques
  const nombreStagiaires = stagiaires.length;

  const nombreGroupesUtilises = groupes.filter(
    (groupe) =>
      stagiaires.some(
        (stagiaire) =>
          String(stagiaire.groupeId) === String(groupe.id)
      )
  ).length;

  const nombreGroupesVides = groupes.length - nombreGroupesUtilises;

  return (
    <div className="container-fluid p-4 bg-light min-vh-100">

      {/* En-tête */}
      <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">

        <div>
          <h2 className="fw-bold text-dark mb-1">
            Gestion des groupes
          </h2>

          <p className="text-muted mb-0">
            Gérez les groupes et leurs informations de formation.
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
              <p className="text-muted mb-1">Total groupes</p>
              <h3 className="fw-bold text-primary mb-0">
                {groupes.length}
              </h3>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <p className="text-muted mb-1">Groupes utilisés</p>
              <h3 className="fw-bold text-success mb-0">
                {nombreGroupesUtilises}
              </h3>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <p className="text-muted mb-1">Groupes vides</p>
              <h3 className="fw-bold text-warning mb-0">
                {nombreGroupesVides}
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
                ? 'Ajouter un groupe'
                : 'Modifier un groupe'}
            </h5>
          </div>

          <div className="card-body p-4">

            <form onSubmit={gererGroupe}>

              <div className="row g-3">

                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Nom du groupe
                  </label>

                  <input
                    className="form-control"
                    placeholder="Ex: DDWFS 2025"
                    value={nomGroupe}
                    onChange={(e) => setNomGroupe(e.target.value)}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Filière
                  </label>

                  <input
                    className="form-control"
                    placeholder="Ex: Développement Digital"
                    value={filiere}
                    onChange={(e) => setFiliere(e.target.value)}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Niveau
                  </label>

                  <input
                    className="form-control"
                    placeholder="Ex: 2ème année"
                    value={niveau}
                    onChange={(e) => setNiveau(e.target.value)}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Année de formation
                  </label>

                  <input
                    className="form-control"
                    placeholder="Ex: 2025-2026"
                    value={anneeFormation}
                    onChange={(e) => setAnneeFormation(e.target.value)}
                    required
                  />
                </div>

              </div>

              <div className="d-flex gap-2 mt-4">

                <button type="submit" className="btn btn-primary px-4">
                  {idModifier === null ? 'Ajouter le groupe' : 'Enregistrer'}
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

      {/* Recherche */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body p-4">

          <h5 className="fw-bold mb-3">
            Recherche des groupes
          </h5>

          <input
            type="text"
            className="form-control"
            placeholder="Rechercher par nom, filière ou niveau..."
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
          />

          <small className="text-muted">
            {groupesFiltres.length} groupe(s) trouvé(s)
          </small>

        </div>
      </div>

      {/* Tableau */}
      <div className="card border-0 shadow-sm">

        <div className="card-header bg-white py-3">
          <h5 className="fw-bold mb-0">
            Liste des groupes
          </h5>
        </div>

        <div className="card-body p-0">

          {loading && (
            <p className="text-center p-4 mb-0">
              Chargement des groupes...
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
                    <th>Nom du groupe</th>
                    <th>Filière</th>
                    <th>Niveau</th>
                    <th>Année de formation</th>
                    <th>Stagiaires</th>
                    {estAdmin && <th>Actions</th>}
                  </tr>
                </thead>

                <tbody>

                  {groupesFiltres.length === 0 ? (
                    <tr>
                      <td
                        colSpan={estAdmin ? 7 : 6}
                        className="text-center text-muted p-4"
                      >
                        Aucun groupe trouvé.
                      </td>
                    </tr>
                  ) : (
                    groupesFiltres.map((groupe) => {

                      const nombre = stagiaires.filter(
                        (s) => String(s.groupeId) === String(groupe.id)
                      ).length;

                      return (
                        <tr key={groupe.id}>

                          <td className="p-3 fw-bold">
                            {groupe.id}
                          </td>

                          <td className="fw-semibold">
                            {groupe.nomGroupe}
                          </td>

                          <td>
                            <span className="badge bg-info text-dark">
                              {groupe.filiere}
                            </span>
                          </td>

                          <td>{groupe.niveau}</td>

                          <td>{groupe.anneeFormation}</td>

                          <td>
                            <span className="badge bg-success">
                              {nombre}
                            </span>
                          </td>

                          {estAdmin && (
                            <td>
                              <div className="d-flex gap-2">

                                <button
                                  className="btn btn-warning btn-sm"
                                  onClick={() => preparerModification(groupe)}
                                >
                                  Modifier
                                </button>

                                <button
                                  className="btn btn-danger btn-sm"
                                  onClick={() => gererSuppression(groupe.id)}
                                >
                                  Supprimer
                                </button>

                              </div>
                            </td>
                          )}

                        </tr>
                      );
                    })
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

export default Groupes;