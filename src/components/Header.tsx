import React from 'react';

interface HeaderProps {
  accountName: string;
  profileName: string;
  profileColor: string;
  onOpenSwitcher: () => void;
  hasTopBanner?: boolean;
}

export default function Header({ accountName, profileName, profileColor, onOpenSwitcher, hasTopBanner }: HeaderProps) {
  return (
    <header className={`header ${hasTopBanner ? 'has-banner' : ''}`}>
      <div className="account-info" onClick={onOpenSwitcher}>
        <div className="avatar">
          <div className="avatar-color" style={{ background: profileColor }} />
        </div>
        <div className="text-content">
          <span className="account-label">{accountName}</span>
          <div className="profile-row">
            <span className="profile-name">{profileName}</span>
            <span className="chevron">▼</span>
          </div>
        </div>
      </div>

      <div className="actions">
        <button className="icon-btn">
          <span className="material-icons">content_copy</span>
        </button>
        <button className="icon-btn">
          <span className="material-icons">qr_code_scanner</span>
        </button>
        <button className="icon-btn">
          <span className="material-icons">settings</span>
        </button>
      </div>

      <style jsx>{`
        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px;
          padding-top: 20px;
          transition: padding-top 0.3s ease;
        }

        .header.has-banner {
          padding-top: 10px;
        }

        .account-info {
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
        }

        .avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          overflow: hidden;
          background: #333;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .avatar-color {
          width: 100%;
          height: 100%;
        }

        .text-content {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .account-label {
          font-size: 12px;
          color: var(--muted);
        }

        .profile-row {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .profile-name {
          font-size: 16px;
          font-weight: 600;
          color: var(--foreground);
        }

        .chevron {
          font-size: 10px;
          color: var(--muted);
        }

        .actions {
          display: flex;
          gap: 16px;
        }

        .icon-btn {
          background: none;
          border: none;
          color: var(--foreground);
          cursor: pointer;
          padding: 4px;
        }
        
        .material-icons {
          font-size: 20px;
        }
      `}</style>
    </header>
  );
}
