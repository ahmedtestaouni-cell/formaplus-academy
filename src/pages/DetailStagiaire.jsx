
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';

import { fetchStagiaires } from '../features/stagiaires/stagiaireSlice';

function DetailStagiaire() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const stagiaires = useSelector(
    (state) => state.stagiaires.liste
  );

  useEffect(() => {
    dispatch(fetchStagiaires());
  }, [dispatch]);

  const stagiaire = stagiaires.find(
    (s) => String(s.id) === String(id)
  );

  if (!stagiaire) {
    return (
      <div className="container p-4">
        <h3>Stagiaire introuvable</h3>
      </div>
    );
  }

  return (
    <div className="container p-4">
      <h2>Détails du stagiaire</h2>

      <div className="card p-4">
        <p><strong>ID :</strong> {stagiaire.id}</p>
        <p><strong>Nom :</strong> {stagiaire.nom}</p>
        <p><strong>Prénom :</strong> {stagiaire.prenom}</p>
        <p><strong>Email :</strong> {stagiaire.email}</p>
        <p><strong>Filière :</strong> {stagiaire.filiere}</p>
        <p><strong>ID Groupe :</strong> {stagiaire.groupeId}</p>
      </div>
    </div>
  );
}

export default DetailStagiaire;
