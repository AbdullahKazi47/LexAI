import { useState, useRef, useEffect } from 'react';
import { MessageSquare, Scale, MoreHorizontal, Edit2, Trash2, Share } from 'lucide-react';

export default function Sidebar({ activeView, setActiveView, chatSessions = [], currentSessionId, setCurrentSessionId, renameSession, deleteSession }) {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleShare = (session) => {
    const text = session.messages.map(m => `${m.role === 'user' ? 'User' : 'LexAI'}:\n${m.content}`).join('\n\n---\n\n');
    navigator.clipboard.writeText(text);
    alert('Chat transcript copied to clipboard!');
    setActiveDropdown(null);
  };
  const navItems = [
    { id: 'chat', label: 'New Legal Chat', icon: MessageSquare }
  ];

  return (
    <aside style={{
      width: '260px',
      height: '100%',
      backgroundColor: 'var(--bg-dark)',
      borderRight: '1px solid var(--border-subtle)',
      display: 'flex',
      flexDirection: 'column',
      padding: '24px 16px'
    }}>
      <div style={{ marginBottom: '40px', padding: '0 12px' }}>
        <h1 style={{ 
          fontSize: '24px', 
          fontWeight: '700', 
          background: 'linear-gradient(135deg, #e2e8f0 0%, #94a3b8 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <Scale size={28} color="var(--accent)" />
          LexAI <span style={{ color: 'var(--accent)', WebkitTextFillColor: 'var(--accent)', fontWeight: '900', fontSize: '20px', marginLeft: '-4px' }}>Pro</span>
        </h1>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveView(item.id);
                if (item.id === 'chat') setCurrentSessionId(null);
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                borderRadius: '12px',
                width: '100%',
                border: 'none',
                background: isActive && !currentSessionId ? 'var(--bg-panel)' : 'transparent',
                color: isActive && !currentSessionId ? 'var(--text-main)' : 'var(--text-muted)',
                fontWeight: isActive && !currentSessionId ? '600' : '400',
                boxShadow: isActive && !currentSessionId ? '0 4px 12px rgba(0,0,0,0.1)' : 'none',
                textAlign: 'left'
              }}
              onMouseEnter={(e) => {
                if (!(isActive && !currentSessionId)) {
                  e.currentTarget.style.background = 'var(--bg-panel-hover)';
                  e.currentTarget.style.color = 'var(--text-main)';
                }
              }}
              onMouseLeave={(e) => {
                if (!(isActive && !currentSessionId)) {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = 'var(--text-muted)';
                }
              }}
            >
              <Icon size={20} color={isActive && !currentSessionId ? 'var(--accent)' : 'currentColor'} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div style={{ marginTop: '32px', flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <h3 style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px', padding: '0 12px' }}>
          Recent Chats
        </h3>
        <div className="custom-scrollbar" style={{ display: 'flex', flexDirection: 'column', gap: '2px', overflowY: 'auto', flex: 1, paddingRight: '4px' }} ref={dropdownRef}>
          {chatSessions.length === 0 && (
            <div style={{ color: 'var(--text-muted)', fontSize: '13px', padding: '0 12px' }}>No history yet.</div>
          )}
          {chatSessions.map((session) => (
            <div key={session.id} 
              onMouseEnter={(e) => { 
                e.currentTarget.querySelector('.session-options-btn').style.opacity = '1';
                if(currentSessionId !== session.id) e.currentTarget.style.background = 'var(--bg-panel-hover)'; 
              }}
              onMouseLeave={(e) => { 
                e.currentTarget.querySelector('.session-options-btn').style.opacity = activeDropdown === session.id ? '1' : '0';
                if(currentSessionId !== session.id) e.currentTarget.style.background = 'transparent'; 
              }}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '8px 12px', borderRadius: '6px', cursor: 'pointer',
                background: currentSessionId === session.id ? 'var(--bg-panel)' : 'transparent',
                transition: 'background 0.2s', position: 'relative'
              }}
              onClick={() => {
                setCurrentSessionId(session.id);
                setActiveView('chat');
              }}
            >
              {editingId === session.id ? (
                <input 
                  autoFocus
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  onBlur={() => {
                    renameSession(session.id, editTitle || session.title);
                    setEditingId(null);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      renameSession(session.id, editTitle || session.title);
                      setEditingId(null);
                    }
                  }}
                  style={{ flex: 1, background: 'var(--bg-dark)', color: '#fff', border: '1px solid var(--accent)', borderRadius: '4px', padding: '2px 6px', fontSize: '13px', outline: 'none' }}
                />
              ) : (
                <span style={{
                  color: currentSessionId === session.id ? 'var(--text-main)' : 'var(--text-muted)',
                  fontSize: '13px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', flex: 1, lineHeight: '1.4'
                }}>
                  {session.title}
                </span>
              )}

              <button 
                className="session-options-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveDropdown(activeDropdown === session.id ? null : session.id);
                }}
                style={{
                  background: 'transparent', border: 'none', color: 'var(--text-muted)', 
                  opacity: activeDropdown === session.id ? '1' : '0', transition: 'opacity 0.2s', cursor: 'pointer', display: 'flex'
                }}
              >
                <MoreHorizontal size={16} />
              </button>

              {activeDropdown === session.id && (
                <div style={{
                  position: 'absolute', right: '8px', top: '28px', background: 'var(--bg-dark)',
                  border: '1px solid var(--border-subtle)', borderRadius: '8px', padding: '4px',
                  display: 'flex', flexDirection: 'column', zIndex: 50, boxShadow: '0 4px 12px rgba(0,0,0,0.3)', width: '120px'
                }}>
                  <button onClick={(e) => { e.stopPropagation(); setEditTitle(session.title); setEditingId(session.id); setActiveDropdown(null); }} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'transparent', border: 'none', color: 'var(--text-main)', padding: '6px 8px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', textAlign: 'left' }} onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-panel-hover)'} onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                    <Edit2 size={12} /> Rename
                  </button>
                  <button onClick={(e) => { e.stopPropagation(); handleShare(session); }} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'transparent', border: 'none', color: 'var(--text-main)', padding: '6px 8px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', textAlign: 'left' }} onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-panel-hover)'} onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                    <Share size={12} /> Share
                  </button>
                  <button onClick={(e) => { e.stopPropagation(); deleteSession(session.id); setActiveDropdown(null); }} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'transparent', border: 'none', color: 'var(--danger)', padding: '6px 8px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', textAlign: 'left' }} onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-panel-hover)'} onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                    <Trash2 size={12} /> Delete
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: '16px', padding: '12px 16px', borderTop: '1px solid var(--border-subtle)', color: 'var(--text-muted)', fontSize: '12px' }}>
        &copy; 2026 LexAI Pro<br/>
        Browser-only local mode
      </div>
    </aside>
  );
}
