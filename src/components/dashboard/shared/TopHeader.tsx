import type { ActiveTab, ClassContext } from '@/lib/types';

interface TopHeaderProps {
  classContext: ClassContext;
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  showDateRange: boolean;
}

export function TopHeader({ classContext, activeTab, onTabChange, showDateRange }: TopHeaderProps) {
  return (
    <header className="top-header">
      <div className="breadcrumb-row">
        <span className="breadcrumb-arrow" aria-hidden>
          &lt;
        </span>
        <span className="breadcrumb-link">
          My classes
        </span>
        <span className="breadcrumb-sep">/</span>
        <span className="breadcrumb-current">{classContext.name}</span>
      </div>
      <div className="header-controls">
        <div className="header-view-toggle" role="tablist" aria-label="Dashboard section">
          <button
            className={`header-view-button ${activeTab === 'overview' ? 'is-active' : ''}`}
            type="button"
            role="tab"
            aria-selected={activeTab === 'overview'}
            onClick={() => onTabChange('overview')}
          >
            Overview
          </button>
          <button
            className={`header-view-button ${activeTab === 'tools' ? 'is-active' : ''}`}
            type="button"
            role="tab"
            aria-selected={activeTab === 'tools'}
            onClick={() => onTabChange('tools')}
          >
            Tools
          </button>
        </div>
        {showDateRange ? (
          <button className="header-select" type="button">
            Entire date range
          </button>
        ) : null}
        <button className="header-primary" type="button">
          Show invite code
        </button>
        <div className="avatar" aria-hidden>
          AH
        </div>
      </div>
    </header>
  );
}
