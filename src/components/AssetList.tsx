import React, { useState, useMemo } from 'react';
import { Asset } from '@/lib/mockData';
import NetworkSelector from './NetworkSelector';

interface AssetListProps {
  assets: Asset[];
  networks: Network[];
  onToggle: (id: string) => void;
}

interface Network {
  id: string;
  name: string;
  icon: string;
  symbol: string;
  enabled: boolean;
}

export default function AssetList({ assets, networks, onToggle }: AssetListProps) {
  const [isNetworkSelectorOpen, setIsNetworkSelectorOpen] = useState(false);

  // Filter assets based on enabled networks
  const filteredAssets = useMemo(() => {
    return assets.filter(asset => {
      if (!asset.network) return true; // Always show assets without a network (or handle differently)
      const network = networks.find(n => n.name === asset.network); // Matching by name as per mock data
      return network ? network.enabled : true;
    });
  }, [assets, networks]);

  const hasActiveFilters = networks.some(n => !n.enabled);

  return (
    <div className="asset-list">
      <div className="tabs-container">
        <div className="tabs">
          <span className="tab active">Coins</span>
          <span className="tab">Watchlist</span>
          <span className="tab">NFTs</span>
        </div>
        <button className="planet-btn" onClick={() => setIsNetworkSelectorOpen(true)}>
          <span className="material-icons">public</span>
          {hasActiveFilters && <div className="filter-indicator" />}
        </button>
      </div>

      <div className="list">
        {filteredAssets.length === 0 ? (
          <div className="empty-state">
            <span className="material-icons empty-icon">filter_list_off</span>
            <h3>No Assets Found</h3>
            <p>Try adjusting your network filters.</p>
          </div>
        ) : (
          filteredAssets.map((asset) => (
            <div key={asset.id} className="asset-item">
              <div className="asset-left">
                <div className="asset-icon">
                  {asset.icon.startsWith('http') || asset.icon.startsWith('/') ? (
                    <img src={asset.icon} alt={asset.symbol} className="asset-icon-img" />
                  ) : (
                    asset.icon
                  )}
                </div>
                <div className="asset-info">
                  <div className="asset-top">
                    <span className="asset-symbol">{asset.symbol}</span>
                    {asset.network && <span className="network-badge">{asset.network}</span>}
                  </div>
                  <div className="asset-price-row">
                    <span className="asset-price">${asset.price.toLocaleString()}</span>
                    <span className={`asset-change ${asset.change24h >= 0 ? 'positive' : 'negative'}`}>
                      {asset.change24h >= 0 ? '▲' : '▼'} {Math.abs(asset.change24h)}%
                    </span>
                  </div>
                </div>
              </div>

              <div className="asset-right">
                <span className="asset-balance">{asset.balance}</span>
                <span className="asset-value">
                  ${(asset.balance * asset.price).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      {isNetworkSelectorOpen && (
        <NetworkSelector
          networks={networks}
          onToggle={onToggle}
          onClose={() => setIsNetworkSelectorOpen(false)}
        />
      )}

      <style jsx>{`
        .asset-list {
          padding: 0 20px;
          margin-top: 24px;
        }

        .tabs-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          padding-bottom: 12px;
        }

        .tabs {
          display: flex;
          gap: 24px;
        }

        .tab {
          font-size: 16px;
          font-weight: 600;
          color: var(--muted);
          cursor: pointer;
          position: relative;
        }

        .tab.active {
          color: var(--foreground);
        }

        .tab.active::after {
          content: '';
          position: absolute;
          bottom: -13px;
          left: 0;
          width: 100%;
          height: 2px;
          background: var(--primary);
        }

        .planet-btn {
          background: none;
          border: none;
          color: var(--muted);
          cursor: pointer;
          padding: 4px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .planet-btn:hover {
          color: var(--foreground);
          background: rgba(255, 255, 255, 0.1);
        }

        .filter-indicator {
            position: absolute;
            top: 4px;
            right: 4px;
            width: 8px;
            height: 8px;
            background: #34C759; /* Green */
            border-radius: 50%;
            border: 1px solid #1C1C1E;
        }

        .list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .asset-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .asset-left {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .asset-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: #2C2C2E;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          overflow: hidden;
        }

        .asset-icon-img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        .asset-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .asset-top {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .asset-symbol {
          font-weight: 600;
          font-size: 16px;
        }

        .network-badge {
          font-size: 10px;
          background: #333;
          padding: 2px 6px;
          border-radius: 4px;
          color: var(--muted);
        }

        .asset-price-row {
          display: flex;
          gap: 6px;
          font-size: 12px;
        }

        .asset-price {
          color: var(--muted);
        }

        .asset-change {
          font-weight: 500;
        }

        .asset-change.positive {
          color: var(--primary);
        }

        .asset-change.negative {
          color: var(--danger);
        }

        .asset-right {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 4px;
        }

        .asset-balance {
          font-weight: 600;
          font-size: 16px;
        }

        .asset-value {
          font-size: 12px;
          color: var(--muted);
        }

        .empty-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 40px 0;
          text-align: center;
          color: var(--muted);
        }

        .empty-icon {
          font-size: 48px;
          margin-bottom: 16px;
          opacity: 0.5;
        }

        .empty-state h3 {
          color: var(--foreground);
          font-size: 18px;
          margin-bottom: 8px;
        }

        .empty-state p {
          font-size: 14px;
        }
      `}</style>
    </div>
  );
}
