import { useState, useRef } from 'react';
import { UploadCloud, CheckCircle, AlertTriangle, XCircle, FileText } from 'lucide-react';

export default function DocumentReview({ country }) {
  const [content, setContent] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const fileInputRef = useRef(null);

  const handleAnalyze = () => {
    if (!content.trim()) return;
    setAnalyzing(true);
    
    // Mock review after 2 seconds
    setTimeout(() => {
      setResult({
        riskLevel: 'High',
        summary: `Under ${country} law, this contract heavily favors the issuing party. There are significant missing protections regarding liability limitability.`,
        clauses: [
          { type: 'danger', text: 'Unfair indemnification clause found on line 42.' },
          { type: 'warning', text: 'Severability clause is vaguely worded, potentially voiding the contract if contested.' },
          { type: 'success', text: 'Governing Law clause correctly references appropriate regional jurisdictions.' }
        ],
        advice: 'Negotiate' // Sign, Negotiate, Walk Away
      });
      setAnalyzing(false);
    }, 2000);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setContent(`[PDF Uploaded: ${file.name}]\nExtracting raw text...\n\n(Mock text extraction from PDF logic goes here for ${country} contracts.)`);
    }
  };

  return (
    <div style={{ display: 'flex', gap: '24px', height: '100%' }}>
      {/* Input Section */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <h2 style={{ fontSize: '20px' }}>Contract Review</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px', margin: 0 }}>
          Paste your contract or upload a PDF. We will analyze it for risks under <strong>{country}</strong> law.
        </p>

        <div style={{ 
          display: 'flex', alignItems: 'center', gap: '16px', padding: '16px', 
          border: '1px dashed var(--border-subtle)', borderRadius: '12px', background: 'var(--bg-panel)' 
        }}>
          <button 
            onClick={() => fileInputRef.current?.click()}
            style={{ 
              display: 'flex', alignItems: 'center', gap: '8px', 
              background: 'var(--bg-dark)', color: 'var(--text-main)', border: '1px solid var(--border-subtle)',
              padding: '10px 16px', borderRadius: '8px', fontWeight: '500'
            }}
          >
            <UploadCloud size={18} /> Upload PDF
          </button>
          <span style={{ color: 'var(--text-muted)', fontSize: '14px' }}>or paste text below</span>
          <input 
            type="file" 
            accept=".pdf" 
            ref={fileInputRef} 
            onChange={handleFileUpload} 
            style={{ display: 'none' }} 
          />
        </div>

        <textarea
          className="custom-scrollbar"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Paste contract text here..."
          style={{
            flex: 1, resize: 'none', background: 'var(--bg-panel)', border: '1px solid var(--border-subtle)',
            borderRadius: '12px', padding: '16px', color: 'var(--text-main)', fontSize: '14px', lineHeight: 1.6
          }}
        />

        <button 
          onClick={handleAnalyze}
          disabled={analyzing || !content.trim()}
          style={{
            background: 'var(--accent)', color: 'white', border: 'none', padding: '16px', borderRadius: '12px',
            fontWeight: '600', fontSize: '16px', display: 'flex', justifyContent: 'center', alignItems: 'center',
            opacity: (!content.trim() || analyzing) ? 0.5 : 1, cursor: (!content.trim() || analyzing) ? 'not-allowed' : 'pointer'
          }}
        >
          {analyzing ? 'Analyzing Document...' : 'Review Document'}
        </button>
      </div>

      {/* Results Section */}
      <div style={{ 
        width: '400px', background: 'var(--bg-panel)', border: '1px solid var(--border-subtle)', borderRadius: '16px',
        padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', overflowY: 'auto'
      }} className="custom-scrollbar">
        {!result && !analyzing && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-muted)', textAlign: 'center', gap: '12px' }}>
            <FileText size={48} opacity={0.2} />
            <p>Analysis will appear here.</p>
          </div>
        )}

        {analyzing && (
          <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--accent)' }}>
            <div style={{ width: '40px', height: '40px', border: '3px solid var(--accent-glow)', borderTopColor: 'var(--accent)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
            <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
          </div>
        )}

        {result && (
          <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div>
              <h3 style={{ fontSize: '16px', color: 'var(--text-muted)', marginBottom: '8px' }}>Risk Assessment</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ 
                  background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', padding: '6px 12px', borderRadius: '8px',
                  fontWeight: 'bold', fontSize: '18px', border: '1px solid rgba(239, 68, 68, 0.2)'
                }}>
                  {result.riskLevel} Risk
                </span>
              </div>
            </div>

            <div style={{ background: 'var(--bg-dark)', padding: '16px', borderRadius: '8px', fontSize: '14px', lineHeight: 1.5, borderLeft: '3px solid var(--accent)' }}>
              {result.summary}
            </div>

            <div>
              <h3 style={{ fontSize: '16px', marginBottom: '12px' }}>Key Clauses Found</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {result.clauses.map((clause, i) => (
                  <div key={i} style={{ 
                    display: 'flex', gap: '12px', alignItems: 'flex-start', background: 'var(--bg-dark)', 
                    padding: '12px', borderRadius: '8px', border: '1px solid var(--border-subtle)' 
                  }}>
                    {clause.type === 'danger' && <XCircle size={18} color="var(--danger)" style={{ flexShrink: 0, marginTop: '2px' }} />}
                    {clause.type === 'warning' && <AlertTriangle size={18} color="var(--warning)" style={{ flexShrink: 0, marginTop: '2px' }} />}
                    {clause.type === 'success' && <CheckCircle size={18} color="var(--success)" style={{ flexShrink: 0, marginTop: '2px' }} />}
                    <span style={{ fontSize: '13px', lineHeight: 1.4 }}>{clause.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginTop: 'auto', padding: '16px', background: 'var(--bg-dark)', borderRadius: '12px', textAlign: 'center', border: '1px solid var(--border-subtle)' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: '13px', display: 'block', marginBottom: '8px' }}>Recommendation</span>
              <strong style={{ fontSize: '20px', color: 'var(--warning)' }}>{result.advice}</strong>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
