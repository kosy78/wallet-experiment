import React, { useState } from 'react';
import { RootAccount, Profile } from '@/lib/mockData';

interface AccountSwitcherProps {
  accounts: RootAccount[];
  activeProfileId: string;
  onSelectProfile: (account: RootAccount, profile: Profile) => void;
  onClose: () => void;
  onManage: () => void;
  onAddProfile: (accountId: string) => void;
  onCreateAccount: () => void;
}

export default function AccountSwitcher({ accounts, activeProfileId, onSelectProfile, onClose, onManage, onAddProfile, onCreateAccount }: AccountSwitcherProps) {
  const [searchTerm, setSearchTerm] = useState('');

  // Drag to dismiss logic
  const [dragY, setDragY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startYRef = React.useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    // Only allow dragging from the top area/handle
    const target = e.target as HTMLElement;
    if (target.closest('.accounts-list')) return; // Don't drag if scrolling list

    startYRef.current = e.touches[0].clientY;
    setIsDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || startYRef.current === null) return;
    const currentY = e.touches[0].clientY;
    const deltaY = currentY - startYRef.current;

    if (deltaY > 0) {
      setDragY(deltaY);
    }
  };

  const handleTouchEnd = () => {
    if (dragY > 150) {
      onClose();
    } else {
      setDragY(0);
    }
    setIsDragging(false);
    startYRef.current = null;
  };

  // Filter logic
  const filteredAccounts = accounts.filter(acc =>
    acc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    acc.profiles.some(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
  ).sort((a, b) => {
    const aHasActive = a.profiles.some(p => p.id === activeProfileId);
    const bHasActive = b.profiles.some(p => p.id === activeProfileId);
    if (aHasActive && !bHasActive) return -1;
    if (!aHasActive && bHasActive) return 1;
    return 0;
  });

  return (
    <div className="switcher-overlay" onClick={onClose}>
      <div
        className="switcher-content"
        onClick={(e) => e.stopPropagation()}
        style={{ transform: `translateY(${dragY}px)`, transition: isDragging ? 'none' : 'transform 0.3s ease-out' }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div className="drag-handle" />

        <div className="search-container">
          <div className="search-box">
            <span className="material-icons search-icon">search</span>
            <input
              type="text"
              placeholder="Search accounts..."
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="accounts-list">
          {filteredAccounts.map((account) => (
            <div key={account.id} className="account-section">
              <div className="account-header-wrapper">
                <div className="account-header">
                  <span className="account-name">{account.name}</span>
                  <span className="account-balance">${account.totalBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
                {account.needsBackup && (
                  <div className="backup-prompt">
                    <span>Backup Secret Phrase</span>
                    <span className="material-icons chevron">chevron_right</span>
                  </div>
                )}
              </div>

              <div className="profiles-list">
                {account.profiles.map((profile) => {
                  const isActive = profile.id === activeProfileId;
                  return (
                    <div
                      key={profile.id}
                      className={`profile-item ${isActive ? 'active' : ''}`}
                      onClick={() => onSelectProfile(account, profile)}
                    >
                      <div className="profile-left">
                        <div className="profile-avatar-small">
                          <div className="avatar-color-small" style={{ background: profile.color }} />
                        </div>
                        <div className="profile-details">
                          <span className="profile-name">{profile.name}</span>
                          <span className="profile-balance">${profile.totalBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                        </div>
                      </div>

                      <div className="radio-outer">
                        {isActive && <div className="radio-inner" />}
                      </div>
                    </div>
                  );
                })}
              </div>

              <button className="add-profile-btn" onClick={() => onAddProfile && onAddProfile(account.id)} disabled={account.profiles.length >= 5}>
                <span className="material-icons">{account.profiles.length >= 5 ? 'block' : 'add'}</span>
                {account.profiles.length >= 5 ? 'Max Profiles Reached' : 'Add Profile'}
              </button>
            </div>
          ))}
        </div>

        <div className="footer-actions">
          <button className="create-account-btn" onClick={onCreateAccount}>
            <span className="material-icons">add_circle_outline</span>
            Create New Account
          </button>
          <button className="manage-btn" onClick={onManage}>
            <span className="material-icons">edit_note</span>
            Manage Accounts
          </button>
        </div>
      </div>

      <style jsx>{`
        .switcher-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.8);
          z-index: 200;
          display: flex;
          align-items: flex-end;
        }

        .switcher-content {
          background: #1C1C1E;
          width: 100%;
          height: 85vh;
          border-top-left-radius: 24px;
          border-top-right-radius: 24px;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          padding-bottom: 40px;
        }

        .drag-handle {
          width: 40px;
          height: 4px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 2px;
          margin: 12px auto;
        }

        .search-container {
          padding: 0 20px 16px;
        }

        .search-box {
          display: flex;
          align-items: center;
          background: #2C2C2E;
          border-radius: 12px;
          padding: 0 12px;
        }

        .search-icon {
          color: var(--muted);
          font-size: 20px;
          margin-right: 8px;
        }

        .search-input {
          flex: 1;
          background: transparent;
          border: none;
          padding: 12px 0;
          color: white;
          font-size: 16px;
          outline: none;
        }

        .search-input::placeholder {
          color: var(--muted);
        }

        .accounts-list {
          flex: 1;
          overflow-y: auto;
          padding: 0 20px;
        }

        .account-section {
          margin-bottom: 24px;
        }

        .account-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
          padding: 0 4px;
        }

        .account-name {
          font-size: 14px;
          font-weight: 600;
          color: var(--muted);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .account-balance {
          font-size: 14px;
          color: var(--muted);
        }

        .backup-prompt {
          display: flex;
          align-items: center;
          gap: 4px;
          color: #FFD600; /* Warning Yellow */
          font-size: 12px;
          font-weight: 600;
          margin-bottom: 12px;
          padding: 0 4px;
          cursor: pointer;
        }

        .backup-prompt .chevron {
          font-size: 16px;
        }

        .profiles-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .profile-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px;
          background: #2C2C2E;
          border-radius: 16px;
          cursor: pointer;
          border: 1px solid transparent;
          transition: all 0.2s;
        }

        .profile-item.active {
          background: rgba(255, 255, 255, 0.1);
          border-color: var(--primary);
        }

        .profile-left {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .profile-avatar-small {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          overflow: hidden;
          background: #333;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .avatar-color-small {
            width: 100%;
            height: 100%;
        }

        .profile-details {
          display: flex;
          flex-direction: column;
        }

        .profile-name {
          font-weight: 600;
          font-size: 16px;
          color: var(--foreground);
        }

        .profile-balance {
          font-size: 13px;
          color: var(--muted);
        }

        .radio-outer {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          border: 2px solid var(--muted);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .profile-item.active .radio-outer {
          border-color: var(--primary);
        }

        .radio-inner {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: var(--primary);
        }

        .add-profile-btn {
          width: 100%;
          padding: 12px;
          margin-top: 8px;
          background: transparent;
          border: 1px dashed rgba(255, 255, 255, 0.2);
          border-radius: 12px;
          color: var(--muted);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-size: 14px;
          transition: all 0.2s;
        }

        .add-profile-btn:hover:not(:disabled) {
          border-color: var(--primary);
          color: var(--primary);
          background: rgba(255, 255, 255, 0.05);
        }
        
        .add-profile-btn:disabled {
            opacity: 0.5;
            cursor: not-allowed;
        }

        .footer-actions {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .create-account-btn {
          width: 100%;
          padding: 16px;
          background: var(--primary);
          border: none;
          border-radius: 16px;
          color: black;
          font-weight: 700;
          font-size: 16px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }

        .manage-btn {
          width: 100%;
          padding: 16px;
          background: #2C2C2E;
          border: none;
          border-radius: 16px;
          color: var(--foreground);
          font-weight: 600;
          font-size: 16px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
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
