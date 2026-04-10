import { useState } from 'react';
import { Globe, Briefcase, Clock, ChevronDown, Settings, X, Check, Key, Menu } from 'lucide-react';

export default function TopBar({ country, setCountry, countries, onOpenLawyer, onToggleHistory, apiKey, setApiKey, onToggleSidebar }) {
  const [showSettings, setShowSettings] = useState(false);
  const [tempKey, setTempKey] = useState(apiKey || '');
  const [saveStatus, setSaveStatus] = useState('');

  const handleSaveKey = () => {
    setApiKey(tempKey);
    localStorage.setItem('lexai_gemini_key', tempKey);
    setSaveStatus('Saved!');
    setTimeout(() => {
      setSaveStatus('');
      setShowSettings(false);
    }, 1500);
  };

  return (
    <>
      <style>
        {`
          @media (max-width: 768px) {
            .mobile-hamburger {
              display: flex !important;
              align-items: center;
              justify-content: center;
            }
            .topbar-mobile {
              height: 80px !important;
              padding: 12px 16px !important;
            }
            .topbar-mobile > div {
              min-width: 0;
            }
            .topbar-mobile select {
              width: 140px !important;
              padding: 12px 36px 12px 36px !important;
            }
            .topbar-button-mobile {
              padding: 12px 16px !important;
              font-size: 14px !important;
            }
            .topbar-icon-mobile {
              width: 44px !important;
              height: 44px !important;
            }
          }
        `}
      </style>
      <header className="topbar-mobile" style={{
        height: '72px',
        borderBottom: '1px solid var(--border-subtle)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px',
        padding: '0 16px',
        background: 'var(--bg-dark)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button 
            onClick={onToggleSidebar}
            className="mobile-hamburger"
            style={{
              display: 'none', // Hidden by default, shown on mobile via CSS
              background: 'var(--bg-panel)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-main)',
              height: '40px',
              width: '40px',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
            title="Menu"
          >
            <Menu size={18} />
          </button>

          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <Globe size={18} style={{ position: 'absolute', left: '12px', color: 'var(--text-muted)' }} />
            <select 
              value={country} 
              onChange={(e) => setCountry(e.target.value)}
              className="topbar-select-mobile"
              style={{
                appearance: 'none',
                background: 'var(--bg-panel)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-main)',
                padding: '10px 40px 10px 40px',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer',
                width: '220px'
              }}
            >
              {countries.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <ChevronDown size={16} style={{ position: 'absolute', right: '12px', color: 'var(--text-muted)', pointerEvents: 'none' }} />
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button 
            onClick={onOpenLawyer}
            className="topbar-button-mobile"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: 'var(--accent)',
              color: 'white',
              border: 'none',
              padding: '10px 16px',
              borderRadius: '8px',
              fontWeight: '600',
              fontSize: '14px',
              boxShadow: '0 2px 10px var(--accent-glow)',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'var(--accent-hover)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'var(--accent)'}
          >
            <Briefcase size={18} />
            Find a Lawyer
          </button>

          <button 
            onClick={onToggleHistory}
            className="topbar-icon-mobile"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'var(--bg-panel)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-main)',
              height: '40px',
              width: '40px',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-panel-hover)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'var(--bg-panel)'}
            title="History"
          >
            <Clock size={18} />
          </button>

          <button 
            onClick={() => setShowSettings(true)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'var(--bg-panel)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-main)',
              height: '40px',
              width: '40px',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-panel-hover)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'var(--bg-panel)'}
            title="Settings"
          >
            <Settings size={18} />
          </button>
        </div>
      </header>

      {/* Settings Modal */}
      {showSettings && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000
        }}>
          <div className="glass-panel animate-fade-in" style={{
            width: '480px', padding: '32px', position: 'relative', border: '1px solid var(--border-subtle)'
          }}>
            <button 
              onClick={() => setShowSettings(false)}
              style={{ position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
            >
              <X size={20} />
            </button>
            
            <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Settings size={20} className="text-accent" />
              Application Settings
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '24px' }}>
              Configure LexAI backend connectivity and model preferences.
            </p>

            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '8px', color: 'var(--text-muted)' }}>
                Google Gemini API Key
              </label>
              <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-dark)', border: '1px solid var(--border-subtle)', borderRadius: '8px', padding: '0 12px' }}>
                <Key size={16} style={{ color: 'var(--text-muted)' }} />
                <input 
                  type="password"
                  value={tempKey}
                  onChange={(e) => setTempKey(e.target.value)}
                  placeholder="AIzaSyB..."
                  style={{ flex: 1, background: 'transparent', border: 'none', padding: '12px', color: 'var(--text-main)', outline: 'none', fontFamily: 'monospace' }}
                />
              </div>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '8px' }}>
                Your key is stored securely in your browser's local memory and is only used to connect directly to Google's API.
              </p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              <button 
                onClick={() => setShowSettings(false)}
                style={{ padding: '10px 16px', borderRadius: '8px', border: '1px solid var(--border-subtle)', background: 'transparent', color: 'var(--text-main)', cursor: 'pointer' }}
              >
                Cancel
              </button>
              <button 
                onClick={handleSaveKey}
                style={{ padding: '10px 16px', borderRadius: '8px', border: 'none', background: 'var(--accent)', color: 'white', fontWeight: '500', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                {saveStatus ? <><Check size={16} /> {saveStatus}</> : 'Save Configuration'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
