import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('admin');

  const navigate = useNavigate();

  function seConnecter(e) {
    e.preventDefault();

    const utilisateur = {
      email,
      role
    };

    localStorage.setItem(
      'utilisateur',
      JSON.stringify(utilisateur)
    );

    window.dispatchEvent(new Event('utilisateurChange'));

    navigate('/');
  }

  return (
    <div className="container p-4">
      <div className="card p-4 mx-auto" style={{ maxWidth: '450px' }}>
        <h2 className="mb-4">Connexion</h2>

        <form onSubmit={seConnecter}>
          <input
            type="email"
            className="form-control mb-3"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <select
            className="form-select mb-3"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="admin">Admin</option>
            <option value="formateur">Formateur</option>
          </select>

          <button className="btn btn-primary w-100">
            Se connecter
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
