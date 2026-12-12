import React, { useEffect, useState } from 'react';
import {
  CloudRain,
  Activity,
  RefreshCw,
  Radio,
} from 'lucide-react';

export default function Navbar() {
  const [clock, setClock] = useState(new Date());

  // Update only the clock. This does not reload the page or refetch data.
  useEffect(() => {
    const timer = setInterval(() => {
      setClock(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formattedTime = clock.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  const formattedDate = clock.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  // Refresh is deliberately manual: it runs only when the user clicks.
  const manualRefresh = () => {
    window.location.reload();
  };

  return (
    <header className="top-navbar">
      <div className="top-brand">
        <div className="top-logo">
          <CloudRain size={27} strokeWidth={1.7} />
        </div>

        <div className="top-brand-text">
          <strong>DRIS</strong>
          <span>Drought Risk Intelligence System</span>
        </div>
      </div>

      <div className="top-system">
        <div className="system-status">
          <span className="system-dot" />
          <div>
            <strong>Backend API</strong>
            <small>Connection checked when data loads</small>
          </div>
        </div>

        <div className="system-divider" />

        <div className="dris-feed-status">
          <Radio size={15} />
          <div>
            <strong>Climate Feed</strong>
            <small>Historical climate + NOAA ONI</small>
          </div>
        </div>

        <div className="system-divider" />

        <div className="dris-refresh-panel">
          <div className="dris-refresh-meta">
            <small>Auto refresh</small>
            <strong>Disabled</strong>
          </div>

          <button
            type="button"
            className="dris-refresh-button"
            onClick={manualRefresh}
            title="Reload the website manually"
            aria-label="Reload the website manually"
          >
            <RefreshCw size={14} />
          </button>
        </div>

        <div className="system-divider" />

        <div className="system-name">
          <Activity size={15} />
          <div>
            <span>Climate Risk & Forecasting</span>
            <small>{formattedDate} • {formattedTime}</small>
          </div>
        </div>
      </div>
    </header>
  );
}
