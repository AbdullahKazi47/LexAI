import { useState, useRef, useEffect } from 'react';
import { Send, Mic, Scale, User, Plus, FileText, FileSignature } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import ReactMarkdown from 'react-markdown';

export default function AIContextChat({ 
  country, apiKey, setActiveView, 
  chatSessions, currentSessionId, createNewChat, updateSessionMessages 
}) {
  const [showFeaturesMenu, setShowFeaturesMenu] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    if (chatSessions && currentSessionId) {
      const session = chatSessions.find(s => s.id === currentSessionId);
      if (session) {
        setMessages(session.messages);
      }
    } else {
      setMessages([]);
    }
  }, [currentSessionId]);

  useEffect(() => {
    if (!isGenerating && messages.length > 0) {
      if (!currentSessionId && typeof createNewChat === 'function') {
        const userMsg = messages.find(m => m.role === 'user');
        createNewChat(userMsg ? userMsg.content : 'New Chat', messages);
      } else if (currentSessionId && typeof updateSessionMessages === 'function') {
        updateSessionMessages(currentSessionId, messages);
      }
    }
  }, [isGenerating]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const adjustTextareaHeight = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  };

  useEffect(() => {
    adjustTextareaHeight();
  }, [input]);

  const handleSend = async () => {
    if (!input.trim() || isGenerating) return;

    if (!apiKey) {
      const updatedMessages = [...messages,
        { role: 'user', content: input },
        { role: 'assistant', content: '⚠️ You must configure a Google Gemini API Key in the settings (gear icon, top right) to connect to the live AI backend.' }
      ];
      setMessages(updatedMessages);
      setInput('');
      
      if (!currentSessionId && typeof createNewChat === 'function') {
        createNewChat(input, updatedMessages);
      } else if (currentSessionId && typeof updateSessionMessages === 'function') {
        updateSessionMessages(currentSessionId, updatedMessages);
      }
      return;
    }

    const userMsg = { role: 'user', content: input };
    const currentMessages = [...messages, userMsg];
    setMessages(currentMessages);
    setInput('');
    setIsListening(false);
    setIsGenerating(true);

    try {
      console.log('Using API key:', apiKey ? `${apiKey.substring(0, 10)}...` : 'No API key');
      
      const ai = new GoogleGenAI({ apiKey: apiKey });

      // Create a stream bubble placeholder
      setMessages(prev => [...prev, { role: 'assistant', content: '' }]);

      const systemInstruction = `Act as a highly specialized virtual attorney. Jurisdiction: ${country}. Give brutally honest, highly tactical advice based on the ${country} Constitution and laws. Address the user directly as your counsel. Do NOT dump massive blocks of text. Break down the legal standing and strategy strictly using scannable bullet points, prioritizing bolding key terms, and keeping it visibly organized and extremely brief. Provide enough detail to be highly actionable.`;

      const responseStream = await ai.models.generateContentStream({
        model: 'gemini-pro',
        contents: currentMessages.map(m => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.content }]
        })),
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.2
        }
      });

      for await (const chunk of responseStream) {
        setMessages(prev => {
          const newMessages = [...prev];
          const lastIndex = newMessages.length - 1;
          newMessages[lastIndex] = {
            ...newMessages[lastIndex],
            content: newMessages[lastIndex].content + chunk.text
          };
          return newMessages;
        });
      }
    } catch (error) {
      console.error('Full API Error:', error);
      console.error('Error details:', error.response?.data || error.message);
      
      let errorMessage = "❌ Connection failed.";
      
      if (error.message?.includes('API_KEY')) {
        errorMessage += " Invalid API key format.";
      } else if (error.message?.includes('PERMISSION_DENIED')) {
        errorMessage += " API key doesn't have permission.";
      } else if (error.message?.includes('QUOTA_EXCEEDED')) {
        errorMessage += " API quota exceeded.";
      } else if (error.message?.includes('BILLING')) {
        errorMessage += " Billing issue with API key.";
      } else if (!apiKey) {
        errorMessage += " No API key configured.";
      }
      
      errorMessage += " Please check your Google Gemini API key in settings.";
      
      setMessages(prev => {
        const newMessages = [...prev];
        const lastIndex = newMessages.length - 1;
        newMessages[lastIndex] = {
          ...newMessages[lastIndex],
          content: errorMessage
        };
        return newMessages;
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const toggleVoiceInput = () => {
    if (isListening) {
      setIsListening(false);
    } else {
      setIsListening(true);
      // Simulate speech recognition
      if ('webkitSpeechRecognition' in window) {
        const recognition = new window.webkitSpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.onresult = (event) => {
          const text = event.results[0][0].transcript;
          setInput(text);
          setIsListening(false);
        };
        recognition.onerror = () => setIsListening(false);
        recognition.start();
      } else {
        // Mock if not supported
        setTimeout(() => {
          setInput("What are my rights if my landlord evicts me without notice in " + country + "?");
          setIsListening(false);
        }, 2000);
      }
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', minWidth: 0, position: 'relative', overflowX: 'hidden' }}>
      <div className="custom-scrollbar" style={{
        flex: 1, overflowY: 'auto', overflowX: 'hidden', display: 'flex', flexDirection: 'column', paddingBottom: '40px', minWidth: 0
      }}>
        <div className="mobile-chat-container" style={{ maxWidth: '800px', width: '100%', minWidth: 0, margin: '0 auto', display: 'flex', flexDirection: 'column', padding: '24px 0', minHeight: '100%' }}>
          {messages.length === 0 && !input.trim() && (
            <div className="animate-fade-in" style={{
              flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexDirection: 'column', color: 'var(--text-main)', opacity: 0.8,
              marginTop: '25vh'
            }}>
              <Scale className="mobile-hero-icon" size={48} color="var(--accent)" style={{ marginBottom: '24px', opacity: 0.8 }} />
              <h2 className="mobile-hero-title" style={{ fontSize: '32px', fontWeight: '700', letterSpacing: '-0.02em', textAlign: 'center' }}>
                The Justice Will Be Served
              </h2>
            </div>
          )}
          {messages.map((msg, i) => (
            <div key={i} className="mobile-message-container" style={{
              display: 'flex',
              flexDirection: msg.role === 'user' ? 'row-reverse' : 'row',
              gap: '16px',
              padding: '16px 20px',
              marginBottom: '20px',
              width: '100%'
            }}>


              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: msg.role === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: msg.role === 'user' ? '70%' : '100%'
              }}>
                {msg.role === 'assistant' && (
                  <span style={{ fontWeight: '600', display: 'block', marginBottom: '6px', fontSize: '14px', color: 'var(--text-main)' }}>
                    LexAI Pro
                  </span>
                )}
                <div className={msg.role === 'user' ? 'mobile-message-bubble' : ''} style={{
                  background: msg.role === 'user' ? 'var(--bg-panel)' : 'transparent',
                  padding: msg.role === 'user' ? '16px 20px' : '0',
                  borderRadius: msg.role === 'user' ? '24px' : '0',
                  borderBottomRightRadius: msg.role === 'user' ? '4px' : '0',
                  border: msg.role === 'user' ? '1px solid var(--border-subtle)' : 'none',
                  color: msg.role === 'user' ? 'var(--text-main)' : 'var(--text-main)',
                  fontSize: '15px',
                  lineHeight: 1.6,
                  whiteSpace: msg.role === 'user' ? 'pre-wrap' : 'normal',
                }}>
                  {msg.role === 'user' ? (
                    msg.content
                  ) : (
                    <div className="markdown-body">
                      <ReactMarkdown>{msg.content}</ReactMarkdown>
                    </div>
                  )}
                  {/* Blinking cursor for thinking/typing state */}
                  {msg.role === 'assistant' && msg.content === '' && (
                    <span style={{ display: 'inline-block', width: '8px', height: '16px', background: 'var(--accent)', marginLeft: '4px', animation: 'blink 1s step-end infinite' }}></span>
                  )}
                </div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} style={{ height: '1px' }} />
        </div>
      </div>

      <div className="mobile-input-container" style={{
        maxWidth: '800px', width: '100%', margin: '0 auto', padding: '0 16px 0 16px',
        position: 'relative'
      }}>
        <div style={{
          background: 'var(--bg-dark)',
          border: '1px solid var(--border-subtle)',
          borderRadius: '24px',
          display: 'flex',
          alignItems: 'flex-end',
          padding: '8px 8px 8px 12px',
          boxShadow: '0 12px 40px rgba(0, 0, 0, 0.5)'
        }}>
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setShowFeaturesMenu(!showFeaturesMenu)}
              className="mobile-button"
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-muted)',
                width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', transition: 'all 0.2s', marginRight: '4px'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text-main)'; e.currentTarget.style.background = 'var(--bg-panel-hover)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.background = 'transparent'; }}
              title="Add feature"
            >
              <Plus size={20} />
            </button>

            {showFeaturesMenu && typeof setActiveView === 'function' && (
              <div className="glass-panel animate-fade-in mobile-features-menu" style={{
                position: 'absolute', bottom: '100%', left: '0', marginBottom: '12px',
                width: '220px', padding: '8px', zIndex: 100, border: '1px solid var(--border-subtle)',
                display: 'flex', flexDirection: 'column', gap: '4px', borderRadius: '12px'
              }}>
                <button
                  onClick={() => { setActiveView('review'); setShowFeaturesMenu(false); }}
                  style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 12px', borderRadius: '8px', border: 'none', background: 'transparent', color: 'var(--text-main)', textAlign: 'left', cursor: 'pointer', fontSize: '14px' }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-panel-hover)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                ><FileText size={16} color="var(--accent)" /> Document Review</button>
                <button
                  onClick={() => { setActiveView('cases'); setShowFeaturesMenu(false); }}
                  style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 12px', borderRadius: '8px', border: 'none', background: 'transparent', color: 'var(--text-main)', textAlign: 'left', cursor: 'pointer', fontSize: '14px' }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-panel-hover)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                ><Scale size={16} color="var(--accent)" /> Case Law Search</button>
                <button
                  onClick={() => { setActiveView('generator'); setShowFeaturesMenu(false); }}
                  style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 12px', borderRadius: '8px', border: 'none', background: 'transparent', color: 'var(--text-main)', textAlign: 'left', cursor: 'pointer', fontSize: '14px' }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-panel-hover)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                ><FileSignature size={16} color="var(--accent)" /> Doc Generator</button>
              </div>
            )}
          </div>

          <button
            onClick={toggleVoiceInput}
            className={`mobile-button ${isListening ? 'microphone-active' : ''}`}
            style={{
              background: isListening ? 'var(--danger)' : 'transparent',
              border: 'none',
              color: isListening ? '#fff' : 'var(--text-muted)',
              width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', transition: 'all 0.2s', marginRight: '8px'
            }}
            onMouseEnter={(e) => !isListening && (e.currentTarget.style.color = 'var(--text-main)')}
            onMouseLeave={(e) => !isListening && (e.currentTarget.style.color = 'var(--text-muted)')}
          >
            <Mic size={18} />
          </button>

          <textarea
            ref={textareaRef}
            className="mobile-textarea"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            disabled={isGenerating}
            placeholder={isGenerating ? "LexAI is typing..." : `Message LexAI about ${country} law...`}
            style={{
              flex: 1, background: 'var(--bg-panel)', border: '1px solid var(--border-subtle)', borderRadius: '12px',
              color: 'var(--text-main)', fontSize: '15px', outline: 'none', padding: '12px 16px',
              fontFamily: 'inherit', opacity: isGenerating ? 0.5 : 1, resize: 'none', minHeight: '44px',
              maxHeight: '120px', lineHeight: '1.4', transition: 'border-color 0.2s'
            }}
            onFocus={(e) => e.target.style.borderColor = 'var(--accent)'}
            onBlur={(e) => e.target.style.borderColor = 'var(--border-subtle)'}
          />

          <button
            onClick={handleSend}
            className="mobile-send-button"
            style={{
              background: input.trim() && !isGenerating ? 'var(--text-main)' : 'var(--bg-panel)',
              border: 'none', color: input.trim() && !isGenerating ? 'var(--bg-dark)' : 'var(--text-muted)',
              width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.2s', cursor: input.trim() && !isGenerating ? 'pointer' : 'default', marginLeft: '12px'
            }}
            disabled={!input.trim() || isGenerating}
          >
            <Send size={18} />
          </button>
        </div>
        <div style={{ textAlign: 'center', fontSize: '13px', color: 'var(--text-muted)', marginTop: '8px' }}>
          LexAI Pro acts as your specialized virtual attorney. Always verify complex strategies with a local Human Bar Member in <strong>{country}</strong>.
        </div>
      </div>

      <style>
        {`
          @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0; }
          }

          /* Mobile responsiveness */
          @media (max-width: 768px) {
            .mobile-chat-container {
              padding: 20px 16px 0 !important;
            }
            .mobile-input-container {
              padding: 0 16px 0 16px !important;
            }
            .mobile-message-bubble {
              max-width: 90% !important;
              padding: 16px 20px !important;
              margin-bottom: 12px !important;
            }
            .mobile-features-menu {
              width: 200px !important;
              left: -160px !important;
            }
            .mobile-button {
              width: 48px !important;
              height: 48px !important;
              margin: 0 4px !important;
            }
            .mobile-textarea {
              padding: 14px 16px !important;
              font-size: 16px !important; /* Prevents zoom on iOS */
              margin: 0 8px !important;
              min-height: 48px !important;
            }
            .mobile-send-button {
              width: 48px !important;
              height: 48px !important;
              margin-left: 8px !important;
            }
            .mobile-textarea {
              min-width: 0 !important;
              width: 100% !important;
              box-sizing: border-box !important;
            }
            .mobile-input-container > div {
              min-width: 0 !important;
              flex-wrap: wrap !important;
              gap: 8px !important;
              padding: 12px 12px 12px 16px !important;
            }
            .mobile-chat-container {
              max-width: 100% !important;
              padding: 16px 0 0 !important;
            }
            .mobile-hero-title {
              font-size: 28px !important;
              margin-bottom: 16px !important;
            }
            .mobile-hero-icon {
              width: 40px !important;
              height: 40px !important;
              margin-bottom: 20px !important;
            }
            .mobile-message-container {
              padding: 20px 16px !important;
              margin-bottom: 24px !important;
              gap: 12px !important;
            }
          }
        `}
      </style>
    </div>
  );
}
