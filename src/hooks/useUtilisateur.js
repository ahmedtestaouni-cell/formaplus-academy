import { useState, useEffect } from 'react';

function useUtilisateur() {
  const [utilisateur, setUtilisateur] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('utilisateur') || 'null');
    } catch {
      return null;
    }
  });

  useEffect(() => {
    function actualiser() {
      try {
        setUtilisateur(
          JSON.parse(localStorage.getItem('utilisateur') || 'null')
        );
      } catch {
        setUtilisateur(null);
      }
    }

    window.addEventListener('utilisateurChange', actualiser);

    return () => {
      window.removeEventListener('utilisateurChange', actualiser);
    };
  }, []);

  return utilisateur;
}

export default useUtilisateur;
