import React from 'react';

interface BackupToastProps {
  onClick?: () => void;
}

export default function BackupToast({ onClick }: BackupToastProps) {
  return (
    <div className="backup-toast" onClick={onClick}>
      <div className="content">
        <span className="material-icons icon">error</span>
        <span className="text">Backup your Secret Phrase now</span>
      </div>
      <span className="material-icons chevron">chevron_right</span>

      <style jsx>{`
        .backup-toast {
          background: #3A3218; /* Dark brownish/olive from screenshot */
          border-radius: 12px;
          padding: 12px 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin: 16px 16px 0 16px;
          cursor: pointer;
        }

        .content {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .icon {
          color: #FFD600; /* Yellow warning color */
          font-size: 20px;
        }

        .text {
          color: #FFFFFF;
          font-size: 14px;
          font-weight: 600;
        }

        .chevron {
          color: #FFD600;
          font-size: 20px;
        }
      `}</style>
    </div>
  );
}
