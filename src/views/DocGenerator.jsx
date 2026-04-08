import { useState } from 'react';
import { FileSignature, Download, Settings, Users } from 'lucide-react';

export default function DocGenerator({ country }) {
  const [docType, setDocType] = useState('NDA');
  const [formData, setFormData] = useState({ partyA: '', partyB: '', date: '' });
  const [generatedDoc, setGeneratedDoc] = useState('');
  const [generating, setGenerating] = useState(false);

  const handleGenerate = () => {
    setGenerating(true);
    
    // Mock Generation
    setTimeout(() => {
      const template = `LEGAL DOCUMENT: ${docType}\nJURISDICTION: ${country}\nDATE: ${formData.date || '[DATE]'}\n\nThis agreement is made between ${formData.partyA || '[PARTY A]'} and ${formData.partyB || '[PARTY B]'}.\n\nWHEREAS the parties intend to enter into this agreement under the specific statutes of ${country} law...\n\n1. OBLIGATIONS\nThe parties shall ensure strict confidentiality as mandated by the Commercial Privacy Act of ${country}.\n\n(This is a generated prototype document tailored to the jurisdiction selected.)\n\nSignatures:\n\n__________________________\n${formData.partyA || 'Party A'}\n\n__________________________\n${formData.partyB || 'Party B'}`;
      setGeneratedDoc(template);
      setGenerating(false);
    }, 1500);
  };

  return (
    <div style={{ display: 'flex', gap: '24px', height: '100%' }}>
      {/* Configuration Panel */}
      <div style={{ width: '380px', display: 'flex', flexDirection: 'column', gap: '24px' }} className="custom-scrollbar">
        <div>
          <h2 style={{ fontSize: '20px', marginBottom: '8px' }}>Document Generator</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Create custom, legally compliant templates based on <strong>{country}</strong> rules.</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', background: 'var(--bg-panel)', padding: '24px', borderRadius: '16px', border: '1px solid var(--border-subtle)' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', color: 'var(--text-muted)', fontWeight: '500' }}>Document Type</label>
            <select 
              value={docType} 
              onChange={e => setDocType(e.target.value)}
              style={{ width: '100%', padding: '12px', borderRadius: '8px', background: 'var(--bg-dark)', border: '1px solid var(--border-subtle)', color: 'var(--text-main)' }}
            >
              <option value="NDA">Non-Disclosure Agreement (NDA)</option>
              <option value="Rental Agreement">Rental Agreement</option>
              <option value="Demand Letter">Demand Letter</option>
              <option value="Sale Deed">Sale Deed</option>
            </select>
          </div>

          <div style={{ height: '1px', background: 'var(--border-subtle)', margin: '8px 0' }} />

          <div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontSize: '13px', color: 'var(--text-muted)', fontWeight: '500' }}>
              <Users size={14} /> Party A (Disclosing/Landlord/Sender)
            </label>
            <input 
              type="text" 
              value={formData.partyA}
              onChange={e => setFormData({...formData, partyA: e.target.value})}
              placeholder="e.g. Acme Corp"
              style={{ width: '100%', padding: '12px', borderRadius: '8px', background: 'var(--bg-dark)', border: '1px solid var(--border-subtle)', color: 'var(--text-main)' }}
            />
          </div>

          <div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontSize: '13px', color: 'var(--text-muted)', fontWeight: '500' }}>
              <Users size={14} /> Party B (Receiving/Tenant/Recipient)
            </label>
            <input 
              type="text" 
              value={formData.partyB}
              onChange={e => setFormData({...formData, partyB: e.target.value})}
              placeholder="e.g. John Doe"
              style={{ width: '100%', padding: '12px', borderRadius: '8px', background: 'var(--bg-dark)', border: '1px solid var(--border-subtle)', color: 'var(--text-main)' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', color: 'var(--text-muted)', fontWeight: '500' }}>Effective Date</label>
            <input 
              type="date" 
              value={formData.date}
              onChange={e => setFormData({...formData, date: e.target.value})}
              style={{ width: '100%', padding: '12px', borderRadius: '8px', background: 'var(--bg-dark)', border: '1px solid var(--border-subtle)', color: 'var(--text-main)' }}
            />
          </div>

          <button 
            onClick={handleGenerate}
            disabled={generating}
            style={{ 
              marginTop: '8px', background: 'var(--accent)', color: 'white', border: 'none', padding: '16px', 
              borderRadius: '8px', fontWeight: 'bold', fontSize: '15px', display: 'flex', justifyContent: 'center',
              alignItems: 'center', gap: '8px', opacity: generating ? 0.7 : 1
            }}
          >
            <Settings size={18} className={generating ? "animate-spin" : ""} />
            {generating ? 'Drafting Document...' : 'Generate Template'}
          </button>
        </div>
      </div>

      {/* Output Panel */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: 'var(--bg-panel)', border: '1px solid var(--border-subtle)', borderRadius: '16px', overflow: 'hidden' }}>
        <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(0,0,0,0.2)' }}>
          <h3 style={{ fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FileSignature size={18} color="var(--accent)" /> Output Preview
          </h3>
          {generatedDoc && (
            <button style={{ 
              display: 'flex', alignItems: 'center', gap: '6px', background: 'transparent',
              border: '1px solid var(--accent)', color: 'var(--accent)', padding: '6px 12px', borderRadius: '6px',
              fontSize: '13px', fontWeight: '500'
            }}>
              <Download size={14} /> Download PDF
            </button>
          )}
        </div>
        
        <div className="custom-scrollbar" style={{ flex: 1, padding: '32px', overflowY: 'auto' }}>
          {!generatedDoc && !generating && (
            <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
              Fill the parameters to generate a specific legal document.
            </div>
          )}
          {generatedDoc && (
            <div className="animate-fade-in" style={{ 
              background: 'white', color: 'black', padding: '48px', minHeight: '100%',
              boxShadow: '0 0 20px rgba(0,0,0,0.5)', fontFamily: '"Times New Roman", serif', whiteSpace: 'pre-wrap', lineHeight: 1.6
            }}>
              {generatedDoc}
            </div>
          )}
        </div>
      </div>
      <style>{`.animate-spin { animation: spin 1s linear infinite; }`}</style>
    </div>
  );
}
