import React, { useState, useRef, useEffect } from 'react';
import { RootAccount, Profile } from '@/lib/mockData';

interface LayoutProps {
  children: React.ReactNode;
  onOpenSwitcher?: () => void;
  profileColor?: string;
  activeTab?: string;
  onTabChange?: (tab: string) => void;
  accounts?: RootAccount[];
  activeProfileId?: string;
  onSwitchProfile?: (account: RootAccount, profile: Profile) => void;
}

export default function Layout({
  children,
  onOpenSwitcher,
  profileColor,
  activeTab = 'wallet',
  onTabChange,
  accounts = [],
  activeProfileId,
  onSwitchProfile
}: LayoutProps) {

  // --- Slide-to-Switch Logic ---
  const [isDragging, setIsDragging] = useState(false);
  const [dragDy, setDragDy] = useState(0);
  const [previewProfile, setPreviewProfile] = useState<{ account: RootAccount, profile: Profile } | null>(null);
  const startYRef = useRef<number | null>(null);
  const profileBtnRef = useRef<HTMLButtonElement>(null);

  // Flatten profiles for easy navigation
  const allProfiles = React.useMemo(() => {
    const flat: { account: RootAccount, profile: Profile }[] = [];
    accounts.forEach(acc => {
      acc.profiles.forEach(prof => {
        flat.push({ account: acc, profile: prof });
      });
    });
    return flat;
  }, [accounts]);

  const currentIndex = allProfiles.findIndex(p => p.profile.id === activeProfileId);

  const handleStart = (clientY: number) => {
    startYRef.current = clientY;
    setIsDragging(true);
  };

  const handleMove = (clientY: number) => {
    if (startYRef.current === null) return;
    const dy = clientY - startYRef.current;
    setDragDy(dy);

    // Calculate target index based on drag distance (e.g., 50px per item)
    const step = 50;
    const stepsMoved = Math.round(-dy / step); // negative dy is up
    let targetIndex = currentIndex + stepsMoved;

    // Clamp index
    targetIndex = Math.max(0, Math.min(targetIndex, allProfiles.length - 1));

    if (allProfiles[targetIndex]) {
      setPreviewProfile(allProfiles[targetIndex]);
    }
  };

  const handleEnd = () => {
    if (Math.abs(dragDy) > 20 && previewProfile && onSwitchProfile) {
      onSwitchProfile(previewProfile.account, previewProfile.profile);
    } else if (Math.abs(dragDy) < 5 && onOpenSwitcher) {
      // Treat as a click if drag was minimal
      onOpenSwitcher();
    }

    setIsDragging(false);
    setDragDy(0);
    setPreviewProfile(null);
    startYRef.current = null;
  };

  // Touch Events
  const onTouchStart = (e: React.TouchEvent) => handleStart(e.touches[0].clientY);
  const onTouchMove = (e: React.TouchEvent) => handleMove(e.touches[0].clientY);
  const onTouchEnd = () => handleEnd();

  // Mouse Events
  const onMouseDown = (e: React.MouseEvent) => handleStart(e.clientY);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (isDragging) handleMove(e.clientY);
    };
    const onMouseUp = () => {
      if (isDragging) handleEnd();
    };

    if (isDragging) {
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [isDragging, dragDy, previewProfile]);


  return (
    <div className="layout">
      <main className="main-content">
        {children}
      </main>

      <div className="bottom-nav-container">
        {/* Preview Bubble */}
        {isDragging && previewProfile && (
          <div className="preview-bubble" style={{ transform: `translateY(${dragDy * 0.1}px)` }}>
            <div className="preview-content">
              <div className="preview-avatar" style={{ background: previewProfile.profile.color }} />
              <div className="preview-info">
                <span className="preview-name">{previewProfile.profile.name}</span>
                <span className="preview-account">{previewProfile.account.name}</span>
              </div>
            </div>
            <div className="preview-arrow" />
          </div>
        )}

        <nav className="nav-pill">
          <NavItem
            icon="account_balance_wallet"
            label="Wallet"
            active={activeTab === 'wallet'}
            onClick={() => onTabChange && onTabChange('wallet')}
          />
          <NavItem
            icon="sync_alt"
            label="Swap"
            active={activeTab === 'swap'}
            onClick={() => onTabChange && onTabChange('swap')}
          />
          <NavItem
            icon="explore"
            label="Explore"
            active={activeTab === 'explore'}
            onClick={() => onTabChange && onTabChange('explore')}
          />
        </nav>

        <button
          ref={profileBtnRef}
          className={`profile-nav-btn ${isDragging ? 'dragging' : ''}`}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          onMouseDown={onMouseDown}
        >
          {profileColor ? (
            <div className="nav-avatar-color" style={{ background: profileColor }} />
          ) : (
            <span className="material-icons star-icon">auto_awesome</span>
          )}
        </button>
      </div>

      <style jsx>{`
        .layout {
          display: flex;
          flex-direction: column;
          height: 100vh;
          max-width: 480px;
          margin: 0 auto;
          background: var(--background);
          position: relative;
          overflow: hidden;
        }

        .main-content {
          flex: 1;
          overflow-y: auto;
          padding-bottom: 100px; /* More space for floating nav */
        }

        .bottom-nav-container {
          position: absolute;
          bottom: 30px;
          left: 20px;
          right: 20px;
          display: flex;
          gap: 12px;
          z-index: 100;
          align-items: flex-end; /* Align bottom to keep button stable */
        }

        .nav-pill {
          flex: 1;
          height: 72px;
          background: rgba(28, 28, 30, 0.95);
          backdrop-filter: blur(20px);
          border-radius: 36px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 16px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        }

        .profile-nav-btn {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          background: rgba(28, 28, 30, 0.95);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          padding: 0;
          overflow: hidden;
          transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
          touch-action: none; /* Prevent scrolling while dragging */
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        }

        .profile-nav-btn:active {
          transform: scale(0.9);
        }

        .profile-nav-btn.dragging {
          transform: scale(1.1);
          border-color: var(--primary);
          box-shadow: 0 0 20px rgba(204, 255, 0, 0.3);
        }

        .nav-avatar-color {
          width: 100%;
          height: 100%;
        }

        .star-icon {
          font-size: 32px;
          background: linear-gradient(135deg, #00C6FB 0%, #005BEA 100%); /* Fallback */
          background: linear-gradient(135deg, #FF0080 0%, #7928CA 50%, #FFD600 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        /* Preview Bubble Styles */
        .preview-bubble {
          position: absolute;
          bottom: 90px;
          right: 0;
          width: 200px;
          background: rgba(28, 28, 30, 0.9);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 16px;
          padding: 12px;
          animation: popIn 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          box-shadow: 0 10px 30px rgba(0,0,0,0.5);
          pointer-events: none;
        }

        .preview-content {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .preview-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        .preview-info {
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .preview-name {
          font-weight: 600;
          font-size: 14px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .preview-account {
          font-size: 11px;
          color: var(--muted);
          text-transform: uppercase;
        }

        .preview-arrow {
          position: absolute;
          bottom: -6px;
          right: 30px;
          width: 12px;
          height: 12px;
          background: rgba(28, 28, 30, 0.9);
          transform: rotate(45deg);
          border-right: 1px solid rgba(255, 255, 255, 0.1);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        @keyframes popIn {
          from { opacity: 0; transform: scale(0.8) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </div>
  );
}

function NavItem({ icon, label, active, onClick }: { icon: string; label: string; active?: boolean; onClick?: () => void }) {
  return (
    <div className={`nav-item ${active ? 'active' : ''}`} onClick={onClick}>
      <span className="material-icons icon">{icon}</span>
      <span className="label">{label}</span>

      <style jsx>{`
        .nav-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 4px;
          color: var(--muted);
          cursor: pointer;
          width: 84px;
          height: 56px;
          border-radius: 999px;
          transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
          position: relative;
        }
        
        .nav-item:active {
          transform: scale(0.92);
        }
        
        .nav-item.active {
          color: #CCFF00;
          background: rgba(255, 255, 255, 0.1);
        }
        
        .icon {
          font-size: 24px;
          transition: transform 0.3s ease;
        }

        .nav-item.active .icon {
           transform: translateY(-2px);
        }

        .label {
            font-size: 10px;
            font-weight: 600;
            opacity: 0.8;
            transition: opacity 0.3s ease;
        }

        .nav-item.active .label {
            opacity: 1;
        }
      `}</style>
    </div>
  );
}
