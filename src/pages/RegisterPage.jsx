import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import './RegisterPage.css';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', lastName: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password.length < 8) { setError('La contraseña debe tener al menos 8 caracteres.'); return; }
    setLoading(true);
    try {
      await register({ email: form.email, password: form.password, name: `${form.name} ${form.lastName}`.trim() });
      navigate('/dashboard');
    } catch (err) {
      if (err.code === 'auth/email-already-in-use') {
        setError('Este email ya está registrado. ¿Quieres iniciar sesión?');
      } else if (err.code === 'auth/weak-password') {
        setError('La contraseña es demasiado débil. Usa al menos 6 caracteres.');
      } else {
        setError('Error al crear la cuenta. Inténtalo de nuevo.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-form-container">
        <div className="register-card">
          <Link to="/" className="back-link flex-center" style={{ justifyContent: 'flex-start', gap: '8px' }}>
            <ArrowLeft size={16}/> Volver al Inicio
          </Link>

          <div className="mt-lg">
            <h2>Sé Rebelde.</h2>
            <p className="subtitle">Únete a la comunidad y transforma tu rutina.</p>
          </div>

          {error && (
            <div className="register-error">
              <AlertCircle size={15} /> {error}
            </div>
          )}

          <form className="register-form mt-lg" onSubmit={handleRegister}>
            <div className="register-name-row">
              <div className="input-group">
                <label>Nombre</label>
                <input name="name" type="text" placeholder="Tu nombre" value={form.name} onChange={handleChange} required />
              </div>
              <div className="input-group">
                <label>Apellidos</label>
                <input name="lastName" type="text" placeholder="Tus apellidos" value={form.lastName} onChange={handleChange} required />
              </div>
            </div>

            <div className="input-group">
              <label>Email</label>
              <input name="email" type="email" placeholder="tu@email.com" value={form.email} onChange={handleChange} required />
            </div>

            <div className="input-group">
              <label>Contraseña (mín. 8 caracteres)</label>
              <input name="password" type="password" placeholder="••••••••" value={form.password} onChange={handleChange} required />
            </div>

            <div className="mt-sm">
              <label className="checkbox-label flex-center" style={{justifyContent: 'flex-start', gap: '8px'}}>
                <input type="checkbox" required /> Acepto la política de privacidad y términos.
              </label>
            </div>

            <button type="submit" className="register-submit-btn mt-lg" disabled={loading}>
              {loading ? 'Creando cuenta…' : 'Crear Cuenta'}
            </button>
          </form>

          <p className="login-prompt text-center mt-xl">
            ¿Ya tienes cuenta? <Link to="/login">Inicia Sesión</Link>
          </p>
        </div>
      </div>

      <div className="register-visual desktop-only">
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1 }}>
          <img src="/images/register_curly.jpg" alt="Curly Hair" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        </div>
        <div className="visual-content" style={{ zIndex: 3 }}>
          <h1 style={{color: '#ffffff', textShadow: '0 2px 20px rgba(0,0,0,0.4)'}}>Libera tu<br/>Melena</h1>
        </div>
      </div>
    </div>
  );
}
