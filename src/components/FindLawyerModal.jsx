import { X, ExternalLink, MapPin, Phone } from 'lucide-react';

export default function FindLawyerModal({ country, onClose }) {
  // Mock data tailored based on country (just visual structure for prototype)
  const mockLawyers = [
    { name: "Eleanor Sterling", firm: "Sterling & Partners", rating: 4.9, distance: "2.4 km", specialties: ["Contract Law", "Corporate", "Civil Litigation"], phone: "+1 (555) 019-8234" },
    { name: "Marcus Vane", firm: "Vane Legal Group", rating: 4.7, distance: "3.1 km", specialties: ["Real Estate", "Employment", "Family Law"], phone: "+1 (555) 831-9922" },
  ];

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(0, 0, 0, 0.7)',
      backdropFilter: 'blur(4px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100
    }}>
      <div className="glass-panel animate-fade-in" style={{
        width: '100%',
        maxWidth: '600px',
        maxHeight: '90vh',
        backgroundColor: 'var(--bg-dark)',
        padding: '0',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
      }}>
        <div style={{ 
          padding: '24px', 
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <h2 style={{ fontSize: '20px', marginBottom: '4px' }}>Find Real Lawyers in {country}</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px', margin: 0 }}>Discover licensed professionals near you via local Bar Associations.</p>
          </div>
          <button 
            onClick={onClose}
            style={{ 
              background: 'transparent', border: 'none', color: 'var(--text-muted)',
              cursor: 'pointer', padding: '4px'
            }}
          >
            <X size={24} />
          </button>
        </div>

        <div className="custom-scrollbar" style={{ padding: '24px', overflowY: 'auto' }}>
          <div style={{
            background: 'var(--bg-panel)',
            padding: '16px',
            borderRadius: '12px',
            border: '1px solid var(--border-subtle)',
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div>
              <h3 style={{ fontSize: '16px', marginBottom: '4px' }}>Official Bar Association ({country})</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>Verify lawyer credentials and access pro-bono aid.</p>
            </div>
            <a href="#" style={{ 
              display: 'flex', alignItems: 'center', gap: '6px', 
              color: 'var(--accent)', textDecoration: 'none', fontSize: '14px', fontWeight: '500'
            }}>
              Official Site <ExternalLink size={14} />
            </a>
          </div>

          <h3 style={{ fontSize: '16px', marginBottom: '16px', color: 'var(--text-main)' }}>Licensed Specialists Near You</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {mockLawyers.map((lawyer, i) => (
              <div key={i} style={{ 
                border: '1px solid var(--border-subtle)', 
                borderRadius: '12px', 
                padding: '16px',
                background: 'var(--bg-panel)',
                transition: 'border-color 0.2s',
                cursor: 'pointer'
              }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border-subtle)'}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <div>
                    <h4 style={{ fontSize: '16px', margin: '0 0 4px 0', color: 'var(--text-main)' }}>{lawyer.name}</h4>
                    <span style={{ color: 'var(--text-muted)', fontSize: '13px' }}>{lawyer.firm}</span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ color: 'var(--warning)', fontWeight: 'bold', fontSize: '14px' }}>★ {lawyer.rating}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)', fontSize: '12px', marginTop: '4px' }}>
                      <MapPin size={12} /> {lawyer.distance}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
                  {lawyer.specialties.map(spec => (
                    <span key={spec} style={{ 
                      background: 'rgba(255,255,255,0.05)', 
                      padding: '4px 10px', 
                      borderRadius: '100px', 
                      fontSize: '12px',
                      color: 'var(--text-main)'
                    }}>
                      {spec}
                    </span>
                  ))}
                </div>

                <button style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  background: 'transparent',
                  border: '1px solid var(--accent)',
                  color: 'var(--accent)',
                  padding: '8px',
                  borderRadius: '8px',
                  fontWeight: '500',
                  fontSize: '14px',
                }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'var(--accent)';
                    e.currentTarget.style.color = '#fff';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.color = 'var(--accent)';
                  }}
                >
                  <Phone size={16} /> Contact Office ({lawyer.phone})
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
