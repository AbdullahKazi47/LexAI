import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import AIContextChat from './views/AIContextChat';
import DocumentReview from './views/DocumentReview';
import CaseLawSearch from './views/CaseLawSearch';
import DocGenerator from './views/DocGenerator';
import FindLawyerModal from './components/FindLawyerModal';

const COUNTRIES = [
  "United States", "United Kingdom", "Canada", "Australia", 
  "India", "Germany", "France", "Japan", 
  "Brazil", "South Africa", "Nigeria", "Singapore"
];

function App() {
  const [activeView, setActiveView] = useState('chat');
  const [country, setCountry] = useState(COUNTRIES[0]);
  const [showLawyerModal, setShowLawyerModal] = useState(false);
  const [historySidebarOpen, setHistorySidebarOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('lexai_gemini_key') || '');

  const [chatSessions, setChatSessions] = useState(() => {
    const saved = localStorage.getItem('lexai_sessions');
    return saved ? JSON.parse(saved) : [];
  });
  const [currentSessionId, setCurrentSessionId] = useState(null);

  useEffect(() => {
    localStorage.setItem('lexai_sessions', JSON.stringify(chatSessions));
  }, [chatSessions]);

  const createNewChat = (initialMessage, messagesArray) => {
    const snippet = initialMessage.substring(0, 25) + (initialMessage.length > 25 ? '...' : '');
    const newSession = {
      id: Date.now().toString(),
      title: snippet,
      messages: messagesArray,
      country,
      createdAt: new Date().toISOString()
    };
    setChatSessions(prev => [newSession, ...prev]);
    setCurrentSessionId(newSession.id);
  };

  const updateSessionMessages = (id, newMessages) => {
    setChatSessions(prev => prev.map(s => 
      s.id === id ? { ...s, messages: newMessages } : s
    ));
  };

  const renameSession = (id, newTitle) => {
    setChatSessions(prev => prev.map(s => 
      s.id === id ? { ...s, title: newTitle } : s
    ));
  };

  const deleteSession = (id) => {
    setChatSessions(prev => prev.filter(s => s.id !== id));
    if (currentSessionId === id) {
      setCurrentSessionId(null);
      if (activeView !== 'chat') setActiveView('chat');
    }
  };

  const renderView = () => {
    switch (activeView) {
      case 'chat':
        return <AIContextChat 
                country={country} apiKey={apiKey} setActiveView={setActiveView} 
                chatSessions={chatSessions} currentSessionId={currentSessionId}
                createNewChat={createNewChat} updateSessionMessages={updateSessionMessages}
               />;
      case 'review':
        return <DocumentReview country={country} />;
      case 'cases':
        return <CaseLawSearch country={country} />;
      case 'generator':
        return <DocGenerator country={country} />;
      default:
        return <AIContextChat 
                country={country} apiKey={apiKey} setActiveView={setActiveView} 
                chatSessions={chatSessions} currentSessionId={currentSessionId}
                createNewChat={createNewChat} updateSessionMessages={updateSessionMessages}
               />;
    }
  };

  return (
    <>
      <style>
        {`
          @media (max-width: 768px) {
            .sidebar-mobile {
              display: none !important;
            }
            .sidebar-mobile.sidebar-open {
              display: flex !important;
              position: fixed !important;
              left: 0 !important;
              top: 0 !important;
              z-index: 20 !important;
            }
            .main-mobile {
              padding: 0 !important;
            }
            .topbar-select-mobile {
              width: 160px !important;
            }
            .topbar-button-mobile {
              padding: 8px 12px !important;
              font-size: 13px !important;
            }
            .topbar-icon-mobile {
              width: 36px !important;
              height: 36px !important;
            }
          }
          @media (min-width: 769px) {
            .sidebar-mobile {
              display: flex !important;
            }
          }
        `}
      </style>

      <Sidebar 
        activeView={activeView} setActiveView={setActiveView} 
        chatSessions={chatSessions} currentSessionId={currentSessionId} setCurrentSessionId={setCurrentSessionId}
        renameSession={renameSession} deleteSession={deleteSession}
        isOpen={sidebarOpen}
      />

      {sidebarOpen && (
        <div 
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            zIndex: 15,
            display: window.innerWidth <= 768 ? 'block' : 'none'
          }}
        />
      )}
      
      <main className="main-mobile" style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%', width: '100%', minWidth: 0, overflow: 'hidden', position: 'relative' }}>
        <TopBar 
          country={country} 
          setCountry={setCountry} 
          countries={COUNTRIES}
          onOpenLawyer={() => setShowLawyerModal(true)}
          onToggleHistory={() => setHistorySidebarOpen(!historySidebarOpen)}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        />

        {renderView()}

        {/* History Sidebar overlay or panel could go here */}
        {historySidebarOpen && (
          <div className="glass-panel animate-fade-in" style={{
            position: 'absolute', right: 0, top: 0, bottom: 0, width: '320px', zIndex: 10,
            borderLeft: '1px solid var(--border-subtle)', borderTop: 'none', borderBottom: 'none', borderRadius: 0,
            padding: '20px', display: 'flex', flexDirection: 'column'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '18px' }}>History ({country})</h3>
              <button 
                onClick={() => setHistorySidebarOpen(false)}
                style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)' }}
              >
                Close
              </button>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
              Your chats and contract reviews are auto-saved locally. No items yet.
            </p>
          </div>
        )}
      </main>

      {showLawyerModal && (
        <FindLawyerModal country={country} onClose={() => setShowLawyerModal(false)} />
      )}
    </>
  );
}

export default App;
