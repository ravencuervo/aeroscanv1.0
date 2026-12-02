import React from 'react';
import './DaemonNoticeBanner.css';

interface DaemonNoticeBannerProps {
  isLive: boolean;
  engineType: string;
  isCapturing?: boolean;
  onToggleCapture?: () => void;
}

export const DaemonNoticeBanner: React.FC<DaemonNoticeBannerProps> = ({
  isLive,
  engineType,
  isCapturing = true,
  onToggleCapture,
}) => {
  return (
    <div className="daemon-notice-strip">
      <div className="daemon-notice-left">
        <i className={`bi ${isCapturing ? 'bi-broadcast-pin' : 'bi-pause-circle-fill'}`} style={{ color: isCapturing ? '#34d399' : '#fbbf24' }}></i>
        <span>
          {!isLive
            ? 'Inicializando enlace con los adaptadores físicos de radio. Sincronizando con el servicio en puerto 8765...'
            : isCapturing
            ? `Captura de hardware en tiempo real activa (${engineType.toUpperCase()}). Transmitiendo telemetría continua por WebSockets.`
            : `Captura de radiofrecuencia en espera (modo standby). Presiona "INICIAR CAPTURA" para activar el transceptor ${engineType.toUpperCase()}.`}
        </span>
      </div>

      <div className="daemon-notice-right">
        <span
          className="daemon-badge"
          style={{
            borderColor: isCapturing ? '#34d399' : '#fbbf24',
            color: isCapturing ? '#34d399' : '#fbbf24',
          }}
        >
          DAEMON: {isLive ? (isCapturing ? 'ACTIVO' : 'EN ESPERA') : 'OFFLINE'}
        </span>
        {onToggleCapture && (
          <button
            className="daemon-action-btn"
            onClick={onToggleCapture}
            style={{
              backgroundColor: isCapturing ? 'rgba(248, 113, 113, 0.2)' : 'rgba(52, 211, 153, 0.2)',
              borderColor: isCapturing ? '#f87171' : '#34d399',
              color: isCapturing ? '#f87171' : '#34d399',
              cursor: 'pointer',
            }}
          >
            {isCapturing ? 'DETENER CAPTURA' : 'INICIAR CAPTURA'}
          </button>
        )}
      </div>
    </div>
  );
};
