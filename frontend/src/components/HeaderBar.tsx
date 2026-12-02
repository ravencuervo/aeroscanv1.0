import React from 'react';
import type { User } from '../types/spectrum';
import './HeaderBar.css';

interface HeaderBarProps {
  user: User | null;
  engineType: string;
  isLive: boolean;
  isCapturing?: boolean;
  activeTab?: string;
  onLogout: () => void;
  onNavigate?: (tab: string) => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  user,
  engineType,
  isLive,
  isCapturing = true,
  activeTab = 'live',
  onLogout,
  onNavigate,
}) => {

  const getBreadcrumbTitle = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <>
            <span>AeroScan</span>
            <span className="bc-sub">/</span>
            <span className="bc-sub">Dashboard de Espectro en Vivo</span>
          </>
        );
      case 'channels':
        return (
          <>
            <span>AeroScan</span>
            <span className="bc-sub">/</span>
            <span className="bc-sub">Análisis de Espectro 2.4 / 5 GHz</span>
          </>
        );
      case 'history':
        return (
          <>
            <span>AeroScan</span>
            <span className="bc-sub">/</span>
            <span className="bc-sub">Historial de Auditorías Reales</span>
          </>
        );
      case 'reports':
        return (
          <>
            <span>AeroScan</span>
            <span className="bc-sub">/</span>
            <span className="bc-sub">Informes Técnicos de Ingeniería RF</span>
          </>
        );
      case 'config':
        return (
          <>
            <span>AeroScan</span>
            <span className="bc-sub">/</span>
            <span className="bc-sub">Configuración del Sistema y Hardware</span>
          </>
        );
      case 'sdr':
        return (
          <>
            <span>AeroScan</span>
            <span className="bc-sub">/</span>
            <span className="bc-sub">Diagnóstico SDR y Transceptores</span>
          </>
        );
      case 'docs':
        return (
          <>
            <span>AeroScan</span>
            <span className="bc-sub">/</span>
            <span className="bc-sub">Documentación y Manual Técnico</span>
          </>
        );
      case 'live':
      default:
        return (
          <>
            <span>AeroScan</span>
            <span className="bc-sub">/</span>
            <span className="bc-sub">Captura en Vivo Multi-Antena</span>
          </>
        );
    }
  };

  return (
    <header className="app-header-bar" style={{ position: 'relative' }}>
      <div className="header-left-breadcrumbs">
        <div className="header-breadcrumb-title">
          {getBreadcrumbTitle()}
        </div>
      </div>

      <div className="header-right-actions">
        <div className="header-status-badge">
          <span
            className="header-status-dot"
            style={{
              backgroundColor: !isLive ? '#ef4444' : isCapturing ? '#10b981' : '#f59e0b',
            }}
          ></span>
          <span>
            MOTOR: {engineType.toUpperCase()}{' '}
            {!isLive ? 'Sincronizando...' : isCapturing ? 'En Captura' : 'Detenido'}
          </span>
        </div>

        <button
          className="header-icon-btn"
          title="Configuración de hardware"
          onClick={() => onNavigate?.('config')}
        >
          <i className="bi bi-gear"></i>
        </button>

        {user && (
          <div className="header-user-profile" title={`Usuario: ${user.full_name || user.username}`}>
            <div className="header-user-avatar">
              <i className="bi bi-person-fill"></i>
            </div>
            <span className="header-user-name">{user.full_name || user.username}</span>
          </div>
        )}

        {/* User Requested: Boton de Cerrar Sesión en el panel */}
        <button
          className="header-logout-btn"
          onClick={onLogout}
          title="Cerrar sesión del sistema"
        >
          <i className="bi bi-box-arrow-right"></i>
          <span>Cerrar Sesión</span>
        </button>
      </div>

    </header>
  );
};
