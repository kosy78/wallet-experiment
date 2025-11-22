import React, { useState } from 'react';

interface Network {
  id: string;
  name: string;
  icon: string;
  symbol: string;
  enabled: boolean;
}

const MOCK_NETWORKS: Network[] = [
  { id: 'eth', name: 'Ethereum', symbol: 'Ethereum', icon: 'https://cryptologos.cc/logos/ethereum-eth-logo.png', enabled: true },
  { id: 'btc', name: 'Bitcoin', symbol: 'Bitcoin', icon: 'https://cryptologos.cc/logos/bitcoin-btc-logo.png', enabled: true },
  { id: 'bnb', name: 'BNB', symbol: 'BNB Smart Chain', icon: 'https://cryptologos.cc/logos/bnb-bnb-logo.png', enabled: true },
  { id: 'ada', name: 'Cardano', symbol: 'Cardano', icon: 'https://cryptologos.cc/logos/cardano-ada-logo.png', enabled: true },
  { id: 'usdt', name: 'Tether', symbol: 'Ethereum', icon: 'https://cryptologos.cc/logos/tether-usdt-logo.png', enabled: true },
  { id: 'sol', name: 'Solana', symbol: 'Solana', icon: 'https://cryptologos.cc/logos/solana-sol-logo.png', enabled: false },
  { id: 'dot', name: 'Polkadot', symbol: 'Polkadot', icon: 'https://cryptologos.cc/logos/polkadot-new-dot-logo.png', enabled: false },
];

interface NetworkSelectorProps {
  networks: Network[];
  onToggle: (id: string) => void;
  onClose: () => void;
}

export default function NetworkSelector({ networks, onToggle, onClose }: NetworkSelectorProps) {
  const [searchQuery, setSearchQuery] = useState('');
  // Removed local networks state
  const [viewAll, setViewAll] = useState(true);

  const filteredNetworks = networks.filter(n =>
    n.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    n.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Removed local toggleNetwork

  const toggleViewAll = () => {
    const newState = !viewAll;
    setViewAll(newState);
    // Logic for view all should be handled by parent or we iterate and toggle all
    // For simplicity, let's just toggle all visible ones or handle it in parent
    // But since we need to update parent state, we might need a bulk toggle or just iterate here
    networks.forEach(n => {
      if (n.enabled !== newState) {
        onToggle(n.id);
      }
    });
  };

  return (
    <div className="network-selector-overlay" onClick={onClose}>
      <div className="network-selector-content" onClick={e => e.stopPropagation()}>
        <div className="drag-handle" />

        <div className="search-container">
          <span className="material-icons search-icon">search</span>
          <input
            type="text"
            placeholder="Search Network / Chain"
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="network-list">
          {/* View All Toggle */}
          <div className="network-row">
            <div className="network-left">
              <div className="network-icon-placeholder">
                <span className="material-icons">language</span>
              </div>
              <span className="network-name">View All Networks</span>
            </div>
            <label className="toggle-switch">
              <input type="checkbox" checked={viewAll} onChange={toggleViewAll} />
              <span className="slider round"></span>
            </label>
          </div>

          {/* Network Items */}
          {filteredNetworks.map(network => (
            <div key={network.id} className="network-row">
              <div className="network-left">
                <img src={network.icon} alt={network.name} className="network-icon" />
                <div className="network-info">
                  <span className="network-name">{network.name}</span>
                  <span className="network-symbol">{network.symbol}</span>
                </div>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={network.enabled}
                  onChange={() => onToggle(network.id)}
                />
                <span className="slider round"></span>
              </label>
            </div>
          ))}
        </div>

        <div className="footer-link">
          <span>Don't see your Network? </span>
          <a href="#" className="import-link">Import</a>
        </div>
      </div>

      <style jsx>{`
        .network-selector-overlay {
          position: fixed;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 100%;
          max-width: 480px;
          bottom: 0;
          background: rgba(0, 0, 0, 0.6);
          z-index: 1000;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          animation: fadeIn 0.2s ease-out;
        }

        .network-selector-content {
          background: #1C1C1E;
          border-radius: 24px 24px 0 0;
          padding: 12px 20px 40px;
          max-height: 85vh;
          display: flex;
          flex-direction: column;
          gap: 20px;
          animation: slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .drag-handle {
          width: 40px;
          height: 4px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 2px;
          align-self: center;
          margin-bottom: 8px;
        }

        .search-container {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          display: flex;
          align-items: center;
          padding: 12px 16px;
          gap: 10px;
        }

        .search-icon {
          color: var(--muted);
          font-size: 20px;
        }

        .search-input {
          background: transparent;
          border: none;
          color: white;
          font-size: 16px;
          width: 100%;
          outline: none;
        }

        .network-list {
          display: flex;
          flex-direction: column;
          gap: 24px;
          overflow-y: auto;
          padding-right: 4px;
        }

        .network-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .network-left {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .network-icon {
          width: 32px;
          height: 32px;
          border-radius: 50%;
        }

        .network-icon-placeholder {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .network-info {
          display: flex;
          flex-direction: column;
        }

        .network-name {
          font-size: 16px;
          font-weight: 500;
        }

        .network-symbol {
          font-size: 12px;
          color: var(--muted);
        }

        /* Toggle Switch */
        .toggle-switch {
          position: relative;
          display: inline-block;
          width: 50px;
          height: 28px;
        }

        .toggle-switch input {
          opacity: 0;
          width: 0;
          height: 0;
        }

        .slider {
          position: absolute;
          cursor: pointer;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: #3a3a3c;
          transition: .4s;
        }

        .slider:before {
          position: absolute;
          content: "";
          height: 24px;
          width: 24px;
          left: 2px;
          bottom: 2px;
          background-color: white;
          transition: .4s;
        }

        input:checked + .slider {
          background-color: #34C759; /* Green */
        }

        input:checked + .slider:before {
          transform: translateX(22px);
        }

        .slider.round {
          border-radius: 34px;
        }

        .slider.round:before {
          border-radius: 50%;
        }

        .footer-link {
          text-align: center;
          font-size: 14px;
          color: var(--muted);
          margin-top: 10px;
        }

        .import-link {
          color: #CCFF00; /* Neon Lime */
          text-decoration: none;
          font-weight: 600;
        }

        @keyframes slideUp {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
