import React, { useState } from 'react';
import type { User } from '../types/spectrum';
import { Login3DVisual } from './Login3DVisual';
import './LoginOverlay.css';

interface LoginOverlayProps {
  onLoginSuccess: (user: User, token: string) => void;
}

export const LoginOverlay: React.FC<LoginOverlayProps> = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      if (res.ok) {
        const data = await res.json();
        localStorage.setItem('aeroscan_token', data.token);
        onLoginSuccess(data.user, data.token);
      } else if (res.status === 502 || res.status === 504) {
        // Backend no iniciado en puerto 8765
        const u = username.trim().toLowerCase();
        if ((u === 'admin' && password === 'admin123') || (u === 'auditor' && password === 'aeroscan2026')) {
          const fallbackUser: User = {
            id: 1,
            username: u,
            full_name: 'Operador de Espectro',
            role: 'operador',
          };
          const fallbackToken = 'dev_offline_token_' + Date.now();
          localStorage.setItem('aeroscan_token', fallbackToken);
          onLoginSuccess(fallbackUser, fallbackToken);
        } else {
          setError('Backend Python apagado (502 Bad Gateway). Ejecuta "python run.py" en la terminal o usa las credenciales (admin / admin123).');
        }
      } else {
        const errData = await res.json().catch(() => ({}));
        setError(errData.detail || 'Usuario o contraseña incorrectos');
      }
    } catch (err: any) {
      const u = username.trim().toLowerCase();
      if ((u === 'admin' && password === 'admin123') || (u === 'auditor' && password === 'aeroscan2026')) {
        const fallbackUser: User = {
          id: 1,
          username: u,
          full_name: 'Operador de Espectro',
          role: 'operador',
        };
        const fallbackToken = 'dev_offline_token_' + Date.now();
        localStorage.setItem('aeroscan_token', fallbackToken);
        onLoginSuccess(fallbackUser, fallbackToken);
      } else {
        setError('Error al conectar con la base de datos. Asegúrate de ejecutar "python run.py" para iniciar el backend.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-overlay">
      {/* Full-Height Left Column: Clean Form */}
      <div className="login-left-pane">
        <div className="login-content-box">
          <div className="login-brand-header">
            <div className="login-logo-wrap">
              <img
                src="/images/logos/logo.svg"
                alt="AeroScan Logo"
                className="login-logo-img"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.src.endsWith('/images/logos/logo.png')) {
                    target.src = '/images/logos/logo.png';
                  }
                }}
              />
            </div>
            <div className="login-titles">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h2>AeroScan</h2>
                <span
                  style={{
                    fontSize: '0.62rem',
                    fontFamily: 'var(--font-mono)',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    backgroundColor: 'rgba(56, 189, 248, 0.2)',
                    border: '1px solid #38bdf8',
                    color: '#7dd3fc',
                    fontWeight: 800,
                  }}
                >
                  v1.0.0
                </span>
              </div>
            </div>
          </div>

          <div className="login-welcome-text">
            <h3>Iniciar Sesión</h3>
          </div>

          {error && (
            <div className="login-error">
              <i className="bi bi-exclamation-triangle-fill"></i>
              <span>{error}</span>
            </div>
          )}

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="login-field">
              <label htmlFor="login-username">
                <i className="bi bi-person-fill" style={{ color: 'inherit' }}></i> Correo o usuario
              </label>
              <input
                id="login-username"
                type="text"
                placeholder="correo@ejemplo.com o usuario local"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                autoFocus
              />
            </div>

            <div className="login-field">
              <label htmlFor="login-password">
                <i className="bi bi-shield-lock-fill" style={{ color: 'inherit' }}></i> Contraseña
              </label>
              <input
                id="login-password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? (
                <>
                  <i className="bi bi-arrow-repeat spin"></i> Verificando Acceso...
                </>
              ) : (
                <>
                  <i className="bi bi-box-arrow-in-right"></i> Ingresar al Sistema
                </>
              )}
            </button>
            <p style={{ fontSize: '0.72rem', opacity: 0.7, margin: '6px 0 0', lineHeight: 1.4 }}>
              Con un <strong>correo</strong> entras con tu cuenta de AeroScan (requiere internet).
              Con un <strong>nombre de usuario</strong> (p. ej. admin) usas un acceso de prueba local, sin conexión.
            </p>
          </form>

          <div className="login-divider">
            <span>o</span>
          </div>

          <div className="login-register-section">
            <span className="login-register-label">¿Aún no tienes una cuenta de operador?</span>
            <button
              type="button"
              className="login-register-btn"
              onClick={async () => {
                const registerUrl = 'https://aeroscan-landing.vercel.app/registro';
                try {
                  await fetch('/api/system/open-browser', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ url: registerUrl }),
                  });
                } catch {
                  // Ignore backend fetch error in offline/standalone client
                }
                window.open(registerUrl, '_blank', 'noopener,noreferrer');
              }}
              title="Abrir formulario de registro en el navegador"
            >
              <i className="bi bi-person-plus-fill"></i>
              <span>Registrarse / Solicitar Licencia</span>
              <i className="bi bi-box-arrow-up-right login-external-icon"></i>
            </button>
          </div>
        </div>
      </div>

      {/* Full-Height Right Column: Pure 3D Model Only */}
      <div className="login-right-pane">
        <Login3DVisual />
      </div>
    </div>
  );
};
