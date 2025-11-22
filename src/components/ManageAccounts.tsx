import React, { useState } from 'react';
import { RootAccount, Profile } from '@/lib/mockData';

interface ManageAccountsProps {
  accounts: RootAccount[];
  onUpdateAccounts: (accounts: RootAccount[]) => void;
  onClose: () => void;
}

export default function ManageAccounts({ accounts, onUpdateAccounts, onClose }: ManageAccountsProps) {
  const [selectedAccount, setSelectedAccount] = useState<RootAccount | null>(null);
  const [editName, setEditName] = useState('');

  // Secret Phrase State
  const [showSecretPhraseWarning, setShowSecretPhraseWarning] = useState(false);
  const [secretPhraseRevealed, setSecretPhraseRevealed] = useState(false);

  // Profile Edit State
  const [editingProfile, setEditingProfile] = useState<Profile | null>(null);
  const [profileEditName, setProfileEditName] = useState('');

  const handleAccountClick = (account: RootAccount) => {
    setSelectedAccount(account);
    setEditName(account.name);
    setSecretPhraseRevealed(false); // Reset state
  };

  const handleBack = () => {
    if (editingProfile) {
      setEditingProfile(null);
      setProfileEditName('');
      return;
    }
    if (selectedAccount) {
      setSelectedAccount(null);
      setEditName('');
      setSecretPhraseRevealed(false);
      return;
    }
    onClose();
  };

  const handleSaveName = () => {
    if (!selectedAccount) return;
    const newAccounts = accounts.map(acc =>
      acc.id === selectedAccount.id ? { ...acc, name: editName } : acc
    );
    onUpdateAccounts(newAccounts);
    setSelectedAccount({ ...selectedAccount, name: editName });
  };

  const handleDeleteAccount = () => {
    if (!selectedAccount) return;
    if (confirm('Are you sure you want to delete this wallet? This action cannot be undone.')) {
      const newAccounts = accounts.filter(acc => acc.id !== selectedAccount.id);
      onUpdateAccounts(newAccounts);
      setSelectedAccount(null);
      if (newAccounts.length === 0) {
        onClose();
      }
    }
  };

  // Secret Phrase Logic
  const handleShowSecretPhrase = () => {
    if (secretPhraseRevealed) {
      setSecretPhraseRevealed(false);
    } else {
      setShowSecretPhraseWarning(true);
    }
  };

  const confirmRevealSecretPhrase = () => {
    setShowSecretPhraseWarning(false);
    setSecretPhraseRevealed(true);
  };

  // Profile Edit Logic
  const handleProfileClick = (profile: Profile) => {
    setEditingProfile(profile);
    setProfileEditName(profile.name);
  };

  const handleSaveProfileName = () => {
    if (!selectedAccount || !editingProfile) return;

    const newAccounts = accounts.map(acc => {
      if (acc.id === selectedAccount.id) {
        return {
          ...acc,
          profiles: acc.profiles.map(p => p.id === editingProfile.id ? { ...p, name: profileEditName } : p)
        };
      }
      return acc;
    });

    onUpdateAccounts(newAccounts);

    // Update local state
    const updatedAccount = newAccounts.find(a => a.id === selectedAccount.id);
    if (updatedAccount) {
      setSelectedAccount(updatedAccount);
      const updatedProfile = updatedAccount.profiles.find(p => p.id === editingProfile.id);
      if (updatedProfile) setEditingProfile(updatedProfile);
    }
  };

  const handleDeleteProfile = () => {
    if (!selectedAccount || !editingProfile) return;

    if (selectedAccount.profiles.length <= 1) {
      alert("You cannot delete the last profile. Delete the wallet instead.");
      return;
    }

    if (confirm('Are you sure you want to delete this profile? This action cannot be undone.')) {
      const newAccounts = accounts.map(acc => {
        if (acc.id === selectedAccount.id) {
          return {
            ...acc,
            profiles: acc.profiles.filter(p => p.id !== editingProfile.id)
          };
        }
        return acc;
      });

      onUpdateAccounts(newAccounts);

      // Update local state
      const updatedAccount = newAccounts.find(a => a.id === selectedAccount.id);
      if (updatedAccount) {
        setSelectedAccount(updatedAccount);
      }
      setEditingProfile(null);
    }
  };

  return (
    <div className="manage-overlay">
      <div className="manage-content">
        <div className="manage-header">
          <button className="icon-btn" onClick={handleBack}>
            <span className="material-icons">arrow_back</span>
          </button>
          <h2>
            {editingProfile ? 'Edit Profile' :
              selectedAccount ? 'Wallet Settings' : 'Manage Wallets'}
          </h2>
          <div style={{ width: 40 }} />
        </div>

        {!selectedAccount ? (
          // LIST VIEW
          <div className="accounts-list">
            {accounts.map((account) => (
              <div key={account.id} className="account-item" onClick={() => handleAccountClick(account)}>
                <div className="account-left">
                  <div className="account-icon-placeholder">
                    <span className="material-icons">account_balance_wallet</span>
                  </div>
                  <div className="account-details">
                    <span className="account-name">{account.name}</span>
                    <span className="account-type">
                      {account.profiles.length} Profile{account.profiles.length !== 1 ? 's' : ''}
                    </span>
                  </div>
                </div>
                <span className="material-icons chevron">chevron_right</span>
              </div>
            ))}
          </div>
        ) : editingProfile ? (
          // PROFILE EDIT VIEW
          <div className="account-detail-view">
            <div className="detail-section">
              <label className="section-label">Profile Name</label>
              <div className="input-row">
                <input
                  className="detail-input"
                  value={profileEditName}
                  onChange={(e) => setProfileEditName(e.target.value)}
                  onBlur={handleSaveProfileName}
                />
              </div>
            </div>

            <div className="spacer" />

            <button className="delete-btn" onClick={handleDeleteProfile}>
              Delete Profile
            </button>
          </div>
        ) : (
          // DETAIL VIEW
          <div className="account-detail-view">

            {/* Edit Name Section */}
            <div className="detail-section">
              <label className="section-label">Name</label>
              <div className="input-row">
                <input
                  className="detail-input"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  onBlur={handleSaveName}
                />
              </div>
            </div>

            {/* Secret Phrase Section */}
            <div className="detail-section">
              <label className="section-label">Backup</label>
              <div className="action-row" onClick={handleShowSecretPhrase}>
                <div className="row-left">
                  <span className="material-icons row-icon">security</span>
                  <span>{secretPhraseRevealed ? 'Hide Secret Phrase' : 'Show Secret Phrase'}</span>
                </div>
                <span className="material-icons chevron">
                  {secretPhraseRevealed ? 'visibility_off' : 'chevron_right'}
                </span>
              </div>

              {secretPhraseRevealed && (
                <div className="secret-phrase-box">
                  <p>apple banana cherry date elderberry fig grape honeydew kiwi lemon mango nectarine</p>
                  <div className="copy-hint">
                    <span className="material-icons" style={{ fontSize: 14 }}>content_copy</span>
                    Copy to clipboard
                  </div>
                </div>
              )}
            </div>

            {/* Profiles List Section */}
            <div className="detail-section">
              <label className="section-label">Profiles</label>
              <div className="profiles-container">
                {selectedAccount.profiles.map(profile => (
                  <div key={profile.id} className="profile-row-simple" onClick={() => handleProfileClick(profile)}>
                    <div className="row-left">
                      <div className="profile-dot" style={{ background: profile.color }} />
                      <span className="profile-name-simple">{profile.name}</span>
                    </div>
                    <span className="material-icons chevron">edit</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="spacer" />

            {/* Delete Button */}
            <button className="delete-btn" onClick={handleDeleteAccount}>
              Delete Wallet
            </button>
          </div>
        )}
      </div>

      {/* Secret Phrase Warning Modal */}
      {showSecretPhraseWarning && (
        <div className="modal-overlay" onClick={() => setShowSecretPhraseWarning(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <span className="material-icons modal-icon warning">warning</span>
            <h3 className="modal-title">Show Secret Phrase?</h3>
            <p className="modal-desc">
              Your secret phrase is the master key to your wallet. Never share it with anyone.
            </p>
            <div className="modal-actions">
              <button className="modal-btn secondary" onClick={() => setShowSecretPhraseWarning(false)}>
                Cancel
              </button>
              <button className="modal-btn primary" onClick={confirmRevealSecretPhrase}>
                Reveal
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .manage-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: var(--background);
          z-index: 300;
          display: flex;
          flex-direction: column;
          animation: slideIn 0.2s ease-out;
        }

        .manage-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          padding: 20px;
        }

        .manage-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
          padding-top: 40px;
        }

        .manage-header h2 {
          font-size: 17px;
          font-weight: 600;
        }

        /* List View Styles */
        .accounts-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .account-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: var(--card-bg);
          padding: 16px;
          border-radius: 16px;
          cursor: pointer;
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .account-left {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .account-icon-placeholder {
          width: 40px;
          height: 40px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--foreground);
        }

        .account-details {
          display: flex;
          flex-direction: column;
        }

        .account-name {
          font-size: 16px;
          font-weight: 600;
        }

        .account-type {
          font-size: 12px;
          color: var(--muted);
        }

        .chevron {
          color: var(--muted);
          font-size: 20px;
        }

        /* Detail View Styles */
        .account-detail-view {
          display: flex;
          flex-direction: column;
          gap: 24px;
          flex: 1;
        }

        .detail-section {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .section-label {
          font-size: 12px;
          color: var(--muted);
          text-transform: uppercase;
          font-weight: 600;
          margin-left: 4px;
        }

        .input-row, .action-row, .profiles-container {
          background: var(--card-bg);
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .detail-input {
          width: 100%;
          background: transparent;
          border: none;
          padding: 16px;
          color: white;
          font-size: 16px;
          outline: none;
        }

        .action-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px;
          cursor: pointer;
        }

        .row-left {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 16px;
        }

        .row-icon {
          color: var(--primary);
        }

        .secret-phrase-box {
          background: rgba(255, 255, 255, 0.05);
          padding: 16px;
          border-radius: 12px;
          margin-top: 8px;
          border: 1px dashed rgba(255, 255, 255, 0.1);
        }

        .secret-phrase-box p {
          font-family: monospace;
          font-size: 14px;
          line-height: 1.5;
          color: var(--foreground);
          margin-bottom: 12px;
        }

        .copy-hint {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          color: var(--primary);
          cursor: pointer;
        }

        .profiles-container {
          display: flex;
          flex-direction: column;
        }

        .profile-row-simple {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          cursor: pointer;
        }

        .profile-row-simple:last-child {
          border-bottom: none;
        }

        .profile-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
        }

        .profile-name-simple {
          font-size: 15px;
        }

        .spacer {
          flex: 1;
        }

        .delete-btn {
          background: rgba(255, 59, 48, 0.1);
          color: #FF3B30;
          border: none;
          padding: 16px;
          border-radius: 16px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          margin-bottom: 20px;
        }

        .icon-btn {
          background: none;
          border: none;
          color: var(--foreground);
          cursor: pointer;
          padding: 8px;
          border-radius: 50%;
        }

        /* Modal Styles */
        .modal-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.8);
          z-index: 400;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          animation: fadeIn 0.2s;
        }

        .modal-content {
          background: #1C1C1E;
          border-radius: 24px;
          padding: 24px;
          width: 100%;
          max-width: 320px;
          text-align: center;
          border: 1px solid rgba(255, 255, 255, 0.1);
          animation: scaleIn 0.2s;
        }

        .modal-icon.warning {
          color: #FFD600;
          font-size: 48px;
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

        .modal-actions {
          display: flex;
          gap: 12px;
        }

        .modal-btn {
          flex: 1;
          padding: 12px;
          border-radius: 12px;
          font-weight: 600;
          font-size: 15px;
          cursor: pointer;
          border: none;
        }

        .modal-btn.primary {
          background: var(--primary);
          color: black;
        }

        .modal-btn.secondary {
          background: rgba(255, 255, 255, 0.1);
          color: white;
        }

        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes scaleIn {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
