import { useState } from 'react';
import { Search, BookOpen, AlertCircle } from 'lucide-react';

export default function CaseLawSearch({ country }) {
  const [query, setQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [results, setResults] = useState([]);

  const handleSearch = () => {
    if (!query.trim()) return;
    setSearching(true);

    // Mock search results
    setTimeout(() => {
      setResults([
        {
          title: "State Defamation Scope",
          year: 2021,
          court: "Supreme Court",
          summary: "Landmark ruling defining what constitutes defamation on social media platforms.",
          applicability: `Under current ${country} law, this case strictly limits liability for internet service providers.`
        },
        {
          title: "Tenant Protection Act Interpretation",
          year: 2019,
          court: "Appellate Court",
          summary: "Clarified 30-day notice minimum requirement for early lease termination by landlord.",
          applicability: `Direct precedence in ${country}. You can cite this if evicted without 30 days notice.`
        }
      ]);
      setSearching(false);
    }, 1200);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ marginBottom: '32px' }}>
        <h2 style={{ fontSize: '24px', marginBottom: '8px' }}>Case Law & Precedent Search</h2>
        <p style={{ color: 'var(--text-muted)' }}>Search for historic rulings and see how they apply under <strong>{country}</strong> jurisdiction.</p>
      </div>

      <div style={{ display: 'flex', gap: '12px', marginBottom: '32px' }}>
        <div style={{ 
          flex: 1, display: 'flex', alignItems: 'center', background: 'var(--bg-panel)', 
          border: '1px solid var(--border-subtle)', borderRadius: '12px', padding: '0 16px' 
        }}>
          <Search size={20} color="var(--text-muted)" />
          <input 
            type="text" 
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyPress={e => e.key === 'Enter' && handleSearch()}
            placeholder="e.g. wrongful termination, rent control..."
            style={{ 
              flex: 1, background: 'transparent', border: 'none', color: 'var(--text-main)', 
              padding: '16px', outline: 'none', fontSize: '15px'
            }}
          />
        </div>
        <button 
          onClick={handleSearch}
          disabled={searching}
          style={{ 
            background: 'var(--accent)', color: 'white', border: 'none', padding: '0 24px', 
            borderRadius: '12px', fontWeight: '600', fontSize: '15px',
            opacity: searching ? 0.7 : 1
          }}
        >
          {searching ? 'Searching...' : 'Search'}
        </button>
      </div>

      <div className="custom-scrollbar" style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px', paddingRight: '8px' }}>
        {results.length === 0 && !searching && (
          <div style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '48px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <BookOpen size={48} opacity={0.2} />
            <p>Enter a legal topic to find relevant case law in {country}.</p>
          </div>
        )}

        {results.map((result, i) => (
          <div key={i} className="animate-fade-in" style={{ 
            background: 'var(--bg-panel)', border: '1px solid var(--border-subtle)', 
            borderRadius: '12px', padding: '24px' 
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
              <h3 style={{ fontSize: '18px', color: 'var(--text-main)', margin: 0 }}>{result.title}</h3>
              <span style={{ background: 'rgba(255,255,255,0.05)', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', color: 'var(--text-muted)' }}>
                {result.court} • {result.year}
              </span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: 1.6, marginBottom: '16px' }}>
              {result.summary}
            </p>
            <div style={{ 
              background: 'rgba(99, 102, 241, 0.1)', borderLeft: '3px solid var(--accent)', 
              padding: '12px 16px', borderRadius: '0 8px 8px 0', display: 'flex', gap: '12px', alignItems: 'flex-start'
            }}>
              <AlertCircle size={18} color="var(--accent)" style={{ flexShrink: 0, marginTop: '2px' }} />
              <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-main)', lineHeight: 1.5 }}>
                <strong style={{ display: 'block', color: 'var(--accent)', marginBottom: '4px', fontSize: '12px', textTransform: 'uppercase' }}>How it applies to you</strong>
                {result.applicability}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
