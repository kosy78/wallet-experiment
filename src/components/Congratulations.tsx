import React from 'react';

interface CongratulationsProps {
    onSkip: () => void;
    onFund: () => void;
}

export default function Congratulations({ onSkip, onFund }: CongratulationsProps) {
    return (
        <div className="congrats-overlay">
            <div className="header">
                <button className="skip-btn" onClick={onSkip}>Skip</button>
            </div>

            <div className="content">
                <div className="image-container">
                    {/* Using the generated image */}
                    <img src="/wallet_success_illustration.png" alt="Success" className="illustration" />
                </div>

                <h1 className="title">Wonderful, your new account is ready!</h1>
                <p className="subtitle">Add funds to get started</p>
            </div>

            <div className="footer">
                <button className="fund-btn" onClick={onFund}>
                    Fund your Account
                </button>

                <div className="kraken-note">
                    <span className="kraken-icon">🐙</span>
                    <span>Deposits from Kraken available</span>
                </div>
            </div>

            <style jsx>{`
        .congrats-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: #000000;
          z-index: 400;
          display: flex;
          flex-direction: column;
          padding: 20px;
          animation: fadeIn 0.3s ease-out;
        }

        .header {
          display: flex;
          justify-content: flex-end;
          padding-top: 40px;
        }

        .skip-btn {
          background: rgba(255, 255, 255, 0.1);
          border: none;
          border-radius: 20px;
          padding: 8px 24px;
          color: var(--foreground);
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
        }

        .content {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          margin-bottom: 40px;
        }

        .image-container {
          width: 280px;
          height: 280px;
          margin-bottom: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .illustration {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .title {
          font-size: 32px;
          font-weight: 800;
          line-height: 1.2;
          margin-bottom: 12px;
          max-width: 300px;
        }

        .subtitle {
          color: var(--muted);
          font-size: 16px;
        }

        .footer {
          display: flex;
          flex-direction: column;
          gap: 24px;
          padding-bottom: 40px;
        }

        .fund-btn {
          background: var(--primary);
          color: var(--primary-foreground);
          border: none;
          border-radius: 16px;
          padding: 18px;
          font-size: 16px;
          font-weight: 700;
          cursor: pointer;
          width: 100%;
        }

        .kraken-note {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          color: var(--muted);
          font-size: 12px;
        }

        .kraken-icon {
          font-size: 16px;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
        </div>
    );
}
