import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, Eye, EyeOff, AlertCircle } from 'lucide-react';
import './LoginPage.css';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login({ email, password });
      // Redirect based on role
      if (user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError('Email o contraseña incorrectos. ¿Aún no tienes cuenta?');
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="login-page">
      <div className="login-visual desktop-only">
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1 }}>
          <img src="/images/login_curly.jpg" alt="Curly Hair" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        </div>
        <div className="visual-content" style={{ zIndex: 3 }}>
          <h1 style={{color: '#ffffff', textShadow: '0 2px 20px rgba(0,0,0,0.4)'}}>Únete al <br/>Movimiento</h1>
          <p className="mt-md" style={{fontSize: '20px', color: '#ffffff', maxWidth: '400px', fontWeight: '500', textShadow: '0 1px 10px rgba(0,0,0,0.4)'}}>Miles de rizos han encontrado su rutina perfecta.</p>
        </div>
      </div>

      <div className="login-form-container">
        <div className="login-card">
          <Link to="/" className="back-link flex-center" style={{ justifyContent: 'flex-start', gap: '8px' }}>
            <ArrowLeft size={16}/> Volver
          </Link>

          <div className="mt-lg">
            <h2>¡Hola de nuevo!</h2>
            <p className="subtitle">Entra en tu cuenta para seguir cuidando tus rizos.</p>
          </div>

          {error && (
            <div className="login-error">
              <AlertCircle size={15} /> {error}
            </div>
          )}

          <form className="login-form mt-lg" onSubmit={handleLogin}>
            <div className="input-group">
              <label>Email</label>
              <input
                type="email"
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <label>Contraseña</label>
              <div className="password-wrapper">
                <input
                  type={showPass ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button type="button" className="eye-btn" onClick={() => setShowPass(!showPass)}>
                  {showPass ? <EyeOff size={16}/> : <Eye size={16}/>}
                </button>
              </div>
            </div>

            <div className="flex-between mt-sm">
              <label className="checkbox-label flex-center" style={{justifyContent: 'flex-start'}}>
                <input type="checkbox" /> Recordarme
              </label>
              <a href="#" className="forgot-password">¿Olvidaste tu contraseña?</a>
            </div>

            <button type="submit" className="login-submit-btn mt-lg" disabled={loading}>
              {loading ? 'Entrando…' : 'Entrar'}
            </button>
          </form>

          <p className="signup-prompt text-center mt-xl">
            ¿Aún no eres rebelde? <Link to="/register">Crea tu cuenta</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
