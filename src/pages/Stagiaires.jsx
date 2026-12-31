import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useSearchParams } from 'react-router-dom';

import {
  fetchStagiaires,
  ajouterStagiaire,
  modifierStagiaire,
  supprimerStagiaire
} from '../features/stagiaires/stagiaireSlice';

import { fetchGroupes } from '../features/groupes/groupesSlice';
import useUtilisateur from '../hooks/useUtilisateur';
import useDebounce from '../hooks/useDebounce';

function Stagiaires() {
  const dispatch = useDispatch();

  const { liste: stagiaires, loading, error } = useSelector(
    (state) => state.stagiaires
  );

  const groupes = useSelector(
    (state) => state.groupes.liste
  );

  const utilisateur = useUtilisateur();

  const estAdmin = utilisateur?.role?.trim().toLowerCase() === 'admin';

  const [searchParams, setSearchParams] = useSearchParams();

  const recherche = searchParams.get('search') || '';
  const filiereFiltre = searchParams.get('filiere') || '';
  const groupeFiltre = searchParams.get('groupeId') || '';

  // Custom Hook : recherche avec délai
  const rechercheDebouncee = useDebounce(recherche, 500);

  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [email, setEmail] = useState('');
  const [filiere, setFiliere] = useState('');
  const [groupeId, setGroupeId] = useState('');
  const [idModifier, setIdModifier] = useState(null);

  // Chargement des données
  useEffect(() => {
    dispatch(fetchStagiaires());
    dispatch(fetchGroupes());
  }, [dispatch]);

  // Modifier les filtres dans l'URL
  function changerFiltre(cle, valeur) {
    const nouveauxParams = new URLSearchParams(searchParams);

    if (valeur) {
      nouveauxParams.set(cle, valeur);
    } else {
      nouveauxParams.delete(cle);
    }

    setSearchParams(nouveauxParams);
  }

  // Recherche et filtrage
  const stagiairesFiltres = stagiaires.filter((s) => {
    const correspondRecherche =
      `${s.nom} ${s.prenom}`
        .toLowerCase()
        .includes(rechercheDebouncee.toLowerCase());

    const correspondFiliere =
      !filiereFiltre || s.filiere === filiereFiltre;

    const correspondGroupe =
      !groupeFiltre || String(s.groupeId) === groupeFiltre;

    return correspondRecherche && correspondFiliere && correspondGroupe;
  });

  const filieres = [
    ...new Set(stagiaires.map((s) => s.filiere).filter(Boolean))
  ];

  // Vider le formulaire
  function viderFormulaire() {
    setNom('');
    setPrenom('');
    setEmail('');
    setFiliere('');
    setGroupeId('');
    setIdModifier(null);
  }

  // Ajouter ou modifier un stagiaire
  function gererStagiaire(e) {
    e.preventDefault();

    if (!estAdmin) return;

    const emailExiste = stagiaires.some(
      (s) =>
        s.email?.trim().toLowerCase() === email.trim().toLowerCase() &&
        String(s.id) !== String(idModifier)
    );

    if (emailExiste) {
      alert('Erreur : cet email existe déjà !');
      return;
    }

    const groupeExiste = groupes.some(
      (g) => String(g.id) === String(groupeId)
    );

    if (!groupeExiste) {
      alert('Erreur : veuillez sélectionner un groupe valide !');
      return;
    }

    const stagiaire = {
      nom,
      prenom,
      email: email.trim(),
      filiere,
      groupeId: String(groupeId)
    };

    if (idModifier === null) {
      dispatch(ajouterStagiaire(stagiaire));
    } else {
      dispatch(modifierStagiaire({
        id: idModifier,
        ...stagiaire
      }));
    }

    viderFormulaire();
  }

  // Préparer la modification
  function preparerModification(stagiaire) {
    if (!estAdmin) return;

    setNom(stagiaire.nom);
    setPrenom(stagiaire.prenom);
    setEmail(stagiaire.email);
    setFiliere(stagiaire.filiere || '');
    setGroupeId(String(stagiaire.groupeId || ''));
    setIdModifier(stagiaire.id);

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Supprimer un stagiaire
  function supprimer(id) {
    if (!estAdmin) return;

    if (window.confirm('Voulez-vous vraiment supprimer ce stagiaire ?')) {
      dispatch(supprimerStagiaire(id));
    }
  }

  return (
    <div className="container-fluid p-4 bg-light min-vh-100">

      {/* En-tête */}
      <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">
        <div>
          <h2 className="fw-bold text-dark mb-1">
            Gestion des stagiaires
          </h2>

          <p className="text-muted mb-0">
            Gérez les informations des stagiaires du centre.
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
              <p className="text-muted mb-1">Total stagiaires</p>
              <h3 className="fw-bold text-primary mb-0">
                {stagiaires.length}
              </h3>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <p className="text-muted mb-1">Total groupes</p>
              <h3 className="fw-bold text-success mb-0">
                {groupes.length}
              </h3>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <p className="text-muted mb-1">Résultats affichés</p>
              <h3 className="fw-bold text-warning mb-0">
                {stagiairesFiltres.length}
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
                ? 'Ajouter un stagiaire'
                : 'Modifier un stagiaire'}
            </h5>
          </div>

          <div className="card-body p-4">
            <form onSubmit={gererStagiaire}>

              <div className="row g-3">

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Nom</label>
                  <input
                    className="form-control"
                    placeholder="Nom du stagiaire"
                    value={nom}
                    onChange={(e) => setNom(e.target.value)}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Prénom</label>
                  <input
                    className="form-control"
                    placeholder="Prénom du stagiaire"
                    value={prenom}
                    onChange={(e) => setPrenom(e.target.value)}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="exemple@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Filière</label>
                  <input
                    className="form-control"
                    placeholder="Ex: Développement Digital"
                    value={filiere}
                    onChange={(e) => setFiliere(e.target.value)}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Groupe</label>
                  <select
                    className="form-select"
                    value={groupeId}
                    onChange={(e) => setGroupeId(e.target.value)}
                    required
                  >
                    <option value="">Choisir un groupe</option>

                    {groupes.map((groupe) => (
                      <option key={groupe.id} value={groupe.id}>
                        {groupe.nomGroupe} - ID {groupe.id}
                      </option>
                    ))}
                  </select>
                </div>

              </div>

              <div className="d-flex gap-2 mt-4">

                <button type="submit" className="btn btn-primary px-4">
                  {idModifier === null
                    ? 'Ajouter le stagiaire'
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

      {/* Recherche et filtres */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body p-4">

          <h5 className="fw-bold mb-3">
            Recherche et filtres
          </h5>

          <div className="row g-3">

            <div className="col-md-4">
              <input
                className="form-control"
                placeholder="Rechercher par nom ou prénom..."
                value={recherche}
                onChange={(e) => changerFiltre('search', e.target.value)}
              />
            </div>

            <div className="col-md-4">
              <select
                className="form-select"
                value={filiereFiltre}
                onChange={(e) => changerFiltre('filiere', e.target.value)}
              >
                <option value="">Toutes les filières</option>

                {filieres.map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>

            <div className="col-md-4">
              <select
                className="form-select"
                value={groupeFiltre}
                onChange={(e) => changerFiltre('groupeId', e.target.value)}
              >
                <option value="">Tous les groupes</option>

                {groupes.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.nomGroupe} - ID {g.id}
                  </option>
                ))}
              </select>
            </div>

          </div>
        </div>
      </div>

      {/* Tableau */}
      <div className="card border-0 shadow-sm">

        <div className="card-header bg-white py-3">
          <h5 className="fw-bold mb-0">
            Liste des stagiaires
          </h5>
        </div>

        <div className="card-body p-0">

          {loading && (
            <p className="text-center p-4 mb-0">
              Chargement des stagiaires...
            </p>
          )}

          {error && (
            <p className="alert alert-danger m-3">
              {error}
            </p>
          )}

          {!loading && (
            <div className="table-responsive">

              <table className="table table-hover align-middle mb-0">

                <thead className="table-dark">
                  <tr>
                    <th className="p-3">ID</th>
                    <th>Nom</th>
                    <th>Prénom</th>
                    <th>Email</th>
                    <th>Filière</th>
                    <th>Groupe</th>
                    {estAdmin && <th>Actions</th>}
                  </tr>
                </thead>

                <tbody>

                  {stagiairesFiltres.length === 0 ? (
                    <tr>
                      <td
                        colSpan={estAdmin ? 7 : 6}
                        className="text-center text-muted p-4"
                      >
                        Aucun stagiaire trouvé.
                      </td>
                    </tr>
                  ) : (
                    stagiairesFiltres.map((s) => (
                      <tr key={s.id}>

                        <td className="p-3 fw-bold">{s.id}</td>
                        <td>{s.nom}</td>
                        <td>{s.prenom}</td>
                        <td>{s.email}</td>

                        <td>
                          <span className="badge bg-info text-dark">
                            {s.filiere}
                          </span>
                        </td>

                        <td>
                          {groupes.find(
                            (g) => String(g.id) === String(s.groupeId)
                          )?.nomGroupe || s.groupeId}
                        </td>

                        {estAdmin && (
                          <td>
                            <div className="d-flex gap-2">

                              <button
                                className="btn btn-warning btn-sm"
                                onClick={() => preparerModification(s)}
                              >
                                Modifier
                              </button>

                              <button
                                className="btn btn-danger btn-sm"
                                onClick={() => supprimer(s.id)}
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

export default Stagiaires;