import { useState, useRef, useEffect } from 'react';
import { Scale, Plus } from 'lucide-react';

export default function Sidebar({ activeView, setActiveView, chatSessions = [], currentSessionId, setCurrentSessionId, renameSession, deleteSession, isOpen = true }) {
  const getTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);

    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;
    
    return date.toLocaleDateString();
  };

  const navItems = [
    { id: 'chat', label: 'New Chat', icon: Plus }
  ];

  return (
    <>
      <style>
        {`
          .sidebar-chat-item {
            transition: background-color 0.2s ease;
          }
          .sidebar-chat-item:hover {
            background-color: var(--bg-panel-hover) !important;
          }
          .sidebar-chat-item.active {
            background-color: var(--bg-panel) !important;
          }
          
          @media (max-width: 768px) {
            .sidebar-chat-item {
              padding: 10px 6px !important;
              min-height: 44px !important;
            }
            .sidebar-chat-title {
              font-size: 13px !important;
              -webkit-line-clamp: 1 !important;
            }
            .sidebar-chat-time {
              font-size: 11px !important;
            }
          }
        `}
      </style>

    <aside className={`sidebar-mobile ${isOpen ? 'sidebar-open' : ''}`} style={{
      width: '260px',
      height: '100%',
      backgroundColor: 'var(--bg-dark)',
      borderRight: '1px solid var(--border-subtle)',
      display: 'flex',
      flexDirection: 'column',
      padding: '16px'
    }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ 
          fontSize: '20px', 
          fontWeight: '600',
          color: 'var(--text-main)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '16px'
        }}>
          <Scale size={24} color="var(--accent)" />
          LexAI Pro
        </h1>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeView === item.id && !currentSessionId;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveView(item.id);
                  setCurrentSessionId(null);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 12px',
                  borderRadius: '8px',
                  width: '100%',
                  border: 'none',
                  background: isActive ? 'var(--bg-panel)' : 'transparent',
                  color: isActive ? 'var(--text-main)' : 'var(--text-muted)',
                  fontWeight: '500',
                  fontSize: '14px',
                  textAlign: 'left',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.background = 'var(--bg-panel-hover)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.background = 'transparent';
                  }
                }}
              >
                <Icon size={16} />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div style={{ 
          fontSize: '12px', 
          fontWeight: '500', 
          color: 'var(--text-muted)', 
          textTransform: 'uppercase', 
          letterSpacing: '0.5px',
          marginBottom: '8px',
          padding: '0 4px'
        }}>
          Recent
        </div>
        <div className="custom-scrollbar" style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '2px', 
          overflowY: 'auto', 
          flex: 1, 
          paddingRight: '4px' 
        }}>
          {chatSessions.length === 0 && (
            <div style={{ 
              color: 'var(--text-muted)', 
              fontSize: '14px', 
              padding: '12px 4px',
              fontStyle: 'italic'
            }}>
              No conversations yet
            </div>
          )}
          {chatSessions.map((session) => {
            const isActive = currentSessionId === session.id;
            const timeAgo = getTimeAgo(session.createdAt);
            
            return (
              <div key={session.id} 
                className={`sidebar-chat-item ${isActive ? 'active' : ''}`}
                style={{
                  display: 'flex', 
                  flexDirection: 'column',
                  padding: '12px 8px', 
                  borderRadius: '8px', 
                  cursor: 'pointer',
                  background: 'transparent',
                  position: 'relative',
                  minHeight: '48px'
                }}
                onClick={() => {
                  setCurrentSessionId(session.id);
                  setActiveView('chat');
                }}
              >
                <div className="sidebar-chat-title" style={{
                  color: isActive ? 'var(--text-main)' : 'var(--text-muted)',
                  fontSize: '14px', 
                  lineHeight: '1.4',
                  fontWeight: isActive ? '500' : '400',
                  overflow: 'hidden',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  marginBottom: '4px'
                }}>
                  {session.title}
                </div>
                <div className="sidebar-chat-time" style={{
                  fontSize: '12px',
                  color: 'var(--text-muted)',
                  fontWeight: '400'
                }}>
                  {timeAgo}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ 
        marginTop: '16px', 
        padding: '12px 0', 
        borderTop: '1px solid var(--border-subtle)', 
        color: 'var(--text-muted)', 
        fontSize: '11px',
        textAlign: 'center'
      }}>
        LexAI Pro • Local mode
      </div>
    </aside>
    </>
  );
}
