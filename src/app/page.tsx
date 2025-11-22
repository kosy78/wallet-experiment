'use client';

import React, { useState, useMemo } from 'react';
import Layout from '@/components/Layout';
import Header from '@/components/Header';
import AssetList from '@/components/AssetList';
import AccountSwitcher from '@/components/AccountSwitcher';
import ManageAccounts from '@/components/ManageAccounts';
import Congratulations from '@/components/Congratulations';
import BackupToast from '@/components/BackupToast';
import { MOCK_ACCOUNTS, RootAccount, getRandomColor } from '@/lib/mockData';

interface Network {
  id: string;
  name: string;
  icon: string;
  symbol: string;
  enabled: boolean;
}

const INITIAL_NETWORKS: Network[] = [
  { id: 'eth', name: 'Ethereum', symbol: 'Ethereum', icon: 'https://cryptologos.cc/logos/ethereum-eth-logo.png', enabled: true },
  { id: 'btc', name: 'Bitcoin', symbol: 'Bitcoin', icon: 'https://cryptologos.cc/logos/bitcoin-btc-logo.png', enabled: true },
  { id: 'bnb', name: 'BNB', symbol: 'BNB Smart Chain', icon: 'https://cryptologos.cc/logos/bnb-bnb-logo.png', enabled: true },
  { id: 'ada', name: 'Cardano', symbol: 'Cardano', icon: 'https://cryptologos.cc/logos/cardano-ada-logo.png', enabled: true },
  { id: 'usdt', name: 'Tether', symbol: 'Ethereum', icon: 'https://cryptologos.cc/logos/tether-usdt-logo.png', enabled: true },
  { id: 'sol', name: 'Solana', symbol: 'Solana', icon: 'https://cryptologos.cc/logos/solana-sol-logo.png', enabled: false },
  { id: 'dot', name: 'Polkadot', symbol: 'Polkadot', icon: 'https://cryptologos.cc/logos/polkadot-new-dot-logo.png', enabled: false },
];

export default function Home() {
  // State for the currently selected account/profile
  // Defaulting to the first account and first profile for now
  const [accounts, setAccounts] = useState(MOCK_ACCOUNTS);
  const [activeAccount, setActiveAccount] = useState(accounts[0]);
  const [activeProfile, setActiveProfile] = useState(accounts[0].profiles[0]);
  const [isSwitcherOpen, setIsSwitcherOpen] = useState(false);
  const [isManageOpen, setIsManageOpen] = useState(false);

  // Network Filtering State
  const [networks, setNetworks] = useState(INITIAL_NETWORKS);

  const handleToggleNetwork = (id: string) => {
    setNetworks(prev => prev.map(n => n.id === id ? { ...n, enabled: !n.enabled } : n));
  };

  // Filter assets based on enabled networks
  const filteredAssets = useMemo(() => {
    return activeProfile.assets.filter(asset => {
      if (!asset.network) return true;
      const network = networks.find(n => n.name === asset.network);
      return network ? network.enabled : true;
    });
  }, [activeProfile.assets, networks]);

  // Calculate displayed balance based on filtered assets
  const displayedBalance = useMemo(() => {
    return filteredAssets.reduce((sum, asset) => sum + (asset.balance * asset.price), 0);
  }, [filteredAssets]);

  const handleAddProfile = (accountId: string) => {
    setAccounts(prevAccounts => prevAccounts.map(acc => {
      if (acc.id === accountId) {
        if (acc.profiles.length >= 5) return acc;
        const newProfile = {
          id: `profile-${Date.now()}`,
          name: `Profile ${acc.profiles.length + 1}`,
          totalBalance: 0,
          color: getRandomColor(),
          assets: []
        };
        return {
          ...acc,
          profiles: [...acc.profiles, newProfile]
        };
      }
      return acc;
    }));
  };

  const [newAccountToActivate, setNewAccountToActivate] = useState<RootAccount | null>(null);

  const handleCreateAccount = () => {
    const newAccount = {
      id: `wallet-${Date.now()}`,
      name: `Wallet ${accounts.length + 1}`,
      type: 'Main' as const,
      totalBalance: 0,
      needsBackup: true,
      profiles: [
        {
          id: `profile-${Date.now()}`,
          name: 'Main Wallet',
          totalBalance: 0,
          color: getRandomColor(),
          assets: []
        }
      ]
    };
    setAccounts([...accounts, newAccount]);
    setNewAccountToActivate(newAccount as any); // Type assertion to avoid strict check issues for now
    setIsSwitcherOpen(false);
  };

  const handleSkipCongratulations = () => {
    if (newAccountToActivate) {
      setActiveAccount(newAccountToActivate);
      setActiveProfile(newAccountToActivate.profiles[0]);
      setNewAccountToActivate(null);
    }
  };

  const [activeTab, setActiveTab] = useState('wallet');

  const [isBackupModalOpen, setIsBackupModalOpen] = useState(false);
  const [isReceiveModalOpen, setIsReceiveModalOpen] = useState(false);

  return (
    <Layout
      onOpenSwitcher={() => setIsSwitcherOpen(true)}
      profileColor={activeProfile.color}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      accounts={accounts}
      activeProfileId={activeProfile.id}
      onSwitchProfile={(account, profile) => {
        setActiveAccount(account);
        setActiveProfile(profile);
      }}
    >
      {activeAccount.needsBackup && (
        <BackupToast onClick={() => setIsBackupModalOpen(true)} />
      )}

      <Header
        accountName={activeAccount.name}
        profileName={activeProfile.name}
        profileColor={activeProfile.color}
        onOpenSwitcher={() => setIsSwitcherOpen(true)}
        hasTopBanner={!!activeAccount.needsBackup}
      />

      {activeTab === 'swap' ? (
        <div className="placeholder-view">
          <span className="material-icons placeholder-icon">sync_alt</span>
          <h2>Swap</h2>
          <p>Swap tokens instantly with low fees.</p>
        </div>
      ) : activeTab === 'explore' ? (
        <div className="placeholder-view">
          <span className="material-icons placeholder-icon">explore</span>
          <h2>Explore</h2>
          <p>Discover new tokens and trending assets.</p>
        </div>
      ) : (
        <>
          <div className="balance-section">
            <h1 className="total-balance">
              ${displayedBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </h1>
            <div className="balance-change">
              <span className="change-icon">▲</span>
              <span className="change-percent">3.9%</span>
              <span className="change-value">+$126.76</span>
            </div>
          </div>

          <div className="actions-grid">
            <ActionButton icon="account_balance" label="Buy/Sell" />
            <ActionButton icon="arrow_upward" label="Send" />
            <ActionButton icon="arrow_downward" label="Receive" onClick={() => setIsReceiveModalOpen(true)} />
            <ActionButton icon="savings" label="Earn" onClick={() => setIsReceiveModalOpen(true)} />
          </div>

          <div className="promo-banner">
            <div className="promo-content">
              <h2>Explore collections</h2>
              <p>Discover, collect and sell more than 65,000 NFTs!</p>
            </div>
            <div className="promo-image">
              <div className="card-stack">
                <div className="card-1" />
                <div className="card-2" />
                <div className="card-3" />
              </div>
            </div>
          </div>

          <AssetList
            assets={filteredAssets}
            networks={networks}
            onToggle={handleToggleNetwork}
          />
        </>
      )}

      <style jsx>{`
        .placeholder-view {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 60vh;
          text-align: center;
          padding: 20px;
          color: var(--muted);
        }

        .placeholder-icon {
          font-size: 64px;
          margin-bottom: 16px;
          opacity: 0.5;
        }

        .placeholder-view h2 {
          color: var(--foreground);
          margin-bottom: 8px;
        }

        .balance-section {
          text-align: center;
          margin-top: 12px;
          margin-bottom: 24px;
        }

        .total-balance {
          font-size: 40px;
          font-weight: 800;
          margin-bottom: 8px;
          letter-spacing: -1px;
        }

        .balance-change {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          color: var(--primary);
          font-weight: 600;
          font-size: 14px;
        }

        .actions-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
          padding: 0 20px;
          margin-bottom: 24px;
        }

        .promo-banner {
          margin: 0 20px;
          background: linear-gradient(135deg, #2C2C2E 0%, #1C1C1E 100%);
          border-radius: 24px;
          padding: 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          overflow: hidden;
          position: relative;
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .promo-content {
          flex: 1;
          z-index: 1;
        }

        .promo-content h2 {
          font-size: 20px;
          margin-bottom: 8px;
        }

        .promo-content p {
          font-size: 13px;
          color: var(--muted);
          line-height: 1.4;
        }

        .promo-image {
          width: 100px;
          height: 80px;
          position: relative;
        }

        .card-stack div {
          position: absolute;
          width: 60px;
          height: 80px;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .card-1 { background: #5E5CE6; transform: rotate(-10deg) translateX(-20px); z-index: 1; }
        .card-2 { background: #FF0080; transform: rotate(0deg); z-index: 2; }
        .card-3 { background: #CCFF00; transform: rotate(10deg) translateX(20px); z-index: 3; }

        .switcher-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.8);
          z-index: 200;
          display: flex;
          align-items: flex-end;
        }

        .switcher-placeholder {
          background: var(--card-bg);
          width: 100%;
          padding: 40px;
          border-top-left-radius: 24px;
          border-top-right-radius: 24px;
          text-align: center;
        }

        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.8);
          z-index: 300;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .modal-content {
          background: #1C1C1E;
          border-radius: 24px;
          padding: 32px;
          width: 100%;
          max-width: 340px;
          text-align: center;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .modal-icon {
          font-size: 48px;
          color: var(--primary);
          margin-bottom: 16px;
        }

        .modal-title {
          font-size: 20px;
          font-weight: 700;
          margin-bottom: 8px;
        }

        .modal-desc {
          color: var(--muted);
          font-size: 14px;
          margin-bottom: 24px;
          line-height: 1.5;
        }

        .modal-btn {
          width: 100%;
          padding: 16px;
          background: var(--primary);
          border: none;
          border-radius: 16px;
          color: black;
          font-weight: 700;
          font-size: 16px;
          cursor: pointer;
        }
      `}</style>

      {/* Account Switcher */}
      {isSwitcherOpen && (
        <AccountSwitcher
          accounts={accounts}
          activeProfileId={activeProfile.id}
          onSelectProfile={(account, profile) => {
            setActiveAccount(account);
            setActiveProfile(profile);
            setIsSwitcherOpen(false);
          }}
          onClose={() => setIsSwitcherOpen(false)}
          onManage={() => {
            setIsSwitcherOpen(false);
            setIsManageOpen(true);
          }}
          onAddProfile={handleAddProfile}
          onCreateAccount={handleCreateAccount}
        />
      )}

      {/* Manage Accounts */}
      {isManageOpen && (
        <ManageAccounts
          accounts={accounts}
          onUpdateAccounts={setAccounts}
          onClose={() => setIsManageOpen(false)}
        />
      )}

      {/* Congratulations Screen */}
      {newAccountToActivate && (
        <Congratulations
          onSkip={handleSkipCongratulations}
          onFund={() => {
            handleSkipCongratulations();
            setIsReceiveModalOpen(true);
          }}
        />
      )}

      {/* Backup Modal */}
      {isBackupModalOpen && (
        <div className="modal-overlay" onClick={() => setIsBackupModalOpen(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <span className="material-icons modal-icon">security</span>
            <h3 className="modal-title">Backup Secret Phrase</h3>
            <p className="modal-desc">
              Your secret phrase is the master key to your wallet. Write it down and keep it safe.
            </p>
            <button className="modal-btn" onClick={() => setIsBackupModalOpen(false)}>
              Reveal Phrase
            </button>
          </div>
        </div>
      )}

      {/* Receive Modal */}
      {isReceiveModalOpen && (
        <div className="modal-overlay" onClick={() => setIsReceiveModalOpen(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <span className="material-icons modal-icon">qr_code_2</span>
            <h3 className="modal-title">Receive Crypto</h3>
            <p className="modal-desc">
              Scan this QR code or copy the address to receive funds.
            </p>
            <div style={{ background: 'white', padding: 16, borderRadius: 12, marginBottom: 24 }}>
              <div style={{ width: 150, height: 150, background: '#000', margin: '0 auto', opacity: 0.1 }} />
            </div>
            <button className="modal-btn" onClick={() => setIsReceiveModalOpen(false)}>
              Copy Address
            </button>
          </div>
        </div>
      )}
    </Layout>
  );
}

function ActionButton({ icon, label, onClick }: { icon: string; label: string; onClick?: () => void }) {
  return (
    <button className="action-btn" onClick={onClick}>
      <div className="icon-circle">
        <span className="material-icons">{icon}</span>
      </div>
      <span className="label">{label}</span>

      <style jsx>{`
        .action-btn {
          background: none;
          border: none;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          cursor: pointer;
        }

        .icon-circle {
          width: 56px;
          height: 56px;
          background: var(--secondary);
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--primary);
          transition: transform 0.2s;
        }

        .action-btn:active .icon-circle {
          transform: scale(0.95);
          background: var(--card-border);
        }

        .material-icons {
          font-size: 24px;
        }

        .label {
          color: var(--foreground);
          font-size: 12px;
          font-weight: 500;
        }
      `}</style>
    </button>
  );
}
