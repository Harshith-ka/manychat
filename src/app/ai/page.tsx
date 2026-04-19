"use client";

import { useState, useEffect } from "react";
import { 
  Bot, 
  Sparkles, 
  Settings2, 
  MessageSquareText, 
  Save, 
  RefreshCcw,
  Zap
} from "lucide-react";
import "./ai.css";

export default function AIFeatures() {
  const [tone, setTone] = useState("Professional, helpful, and energetic. Focus on community growth and high-value delivery.");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'user', text: "Hey! How can your course help me growth my IG?" },
    { role: 'ai', text: "Great question! My 90-day accelerator focused specifically on short-form video strategy that converts followers into buyers. Would you like the curriculum overview?" }
  ]);

  const [settings, setSettings] = useState({
    autoReply: true,
    continuation: true,
    suggestReplies: true,
    humanHandoff: true
  });

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="ai-container animate-fade-in">
      <div className="automation-header">
        <div>
          <h1>AI Brain Control</h1>
          <p>Train your AI twin to handle conversations with your exact voice.</p>
        </div>
        <button className="btn-primary">
          <Save size={18} />
          <span>Save AI Brain</span>
        </button>
      </div>

      <div className="ai-grid">
        <div className="ai-left">
          <div className="ai-card glass">
            <div className="ai-card-title">
              <Sparkles size={20} color="var(--primary)" />
              <h3>Creator Voice Training</h3>
            </div>
            <p className="ai-card-desc">Paste sample messages or describe your tone to train the AI.</p>
            
            <textarea 
              className="tone-editor"
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              placeholder="E.g., Casual, uses emojis, always ends with a question..."
            />
            
            <div className="tag-cloud">
              <div className="tone-tag active">Energetic</div>
              <div className="tone-tag active">Helpful</div>
              <div className="tone-tag">Sarcastic</div>
              <div className="tone-tag">Formal</div>
              <div className="tone-tag active">Direct</div>
              <div className="tone-tag">Emoji-heavy</div>
            </div>
          </div>

          <div className="ai-card glass">
            <div className="ai-card-title">
              <Settings2 size={20} color="var(--accent)" />
              <h3>Capabilities & Limits</h3>
            </div>
            
            <div className="setting-row">
              <div className="setting-info">
                <h4>Context-Aware Replies</h4>
                <p>AI will scan user's recent posts/comments for context.</p>
              </div>
              <div 
                className={`toggle-switch ${settings.autoReply ? 'on' : ''}`}
                onClick={() => toggleSetting('autoReply')}
              >
                <div className="toggle-handle"></div>
              </div>
            </div>

            <div className="setting-row">
              <div className="setting-info">
                <h4>Auto Conversation Continuation</h4>
                <p>Follow up if a user goes silent for 24 hours.</p>
              </div>
              <div 
                className={`toggle-switch ${settings.continuation ? 'on' : ''}`}
                onClick={() => toggleSetting('continuation')}
              >
                <div className="toggle-handle"></div>
              </div>
            </div>

            <div className="setting-row">
              <div className="setting-info">
                <h4>Smart Reply Suggestions</h4>
                <p>Suggest replies for you to approve in the Inbox.</p>
              </div>
              <div 
                className={`toggle-switch ${settings.suggestReplies ? 'on' : ''}`}
                onClick={() => toggleSetting('suggestReplies')}
              >
                <div className="toggle-handle"></div>
              </div>
            </div>

            <div className="setting-row">
              <div className="setting-info">
                <h4>Smart Handoff</h4>
                <p>Detect frustration and notify a human team member.</p>
              </div>
              <div 
                className={`toggle-switch ${settings.humanHandoff ? 'on' : ''}`}
                onClick={() => toggleSetting('humanHandoff')}
              >
                <div className="toggle-handle"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="ai-right">
          <div className="ai-card glass" style={{ height: 'calc(100% - 1.5rem)', display: 'flex', flexDirection: 'column' }}>
            <div className="ai-card-title">
              <Bot size={20} color="var(--primary)" />
              <h3>AI Sandbox</h3>
              <div style={{ marginLeft: 'auto', display: 'flex', gap: '0.5rem' }}>
                <RefreshCcw size={16} className="action-menu" />
              </div>
            </div>
            <p className="ai-card-desc">Live preview of your AI brain in action.</p>
            
            <div className="preview-chat">
              {messages.map((m, i) => (
                <div key={i} className={`chat-bubble ${m.role}`}>
                  {m.text}
                </div>
              ))}
              {typing && (
                <div className="chat-bubble ai ai-typing">
                  <div className="typing-dot" style={{ animationDelay: '0s' }}></div>
                  <div className="typing-dot" style={{ animationDelay: '0.2s' }}></div>
                  <div className="typing-dot" style={{ animationDelay: '0.4s' }}></div>
                </div>
              )}
            </div>
            
            <div style={{ marginTop: 'auto', display: 'flex', gap: '0.75rem', paddingTop: '1.5rem' }}>
              <input 
                type="text" 
                placeholder="Test a message..." 
                className="glass"
                style={{ flex: 1, padding: '0.75rem 1rem', border: '1px solid var(--border)', borderRadius: '12px', background: 'rgba(0,0,0,0.2)', color: 'white', outline: 'none' }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    const text = (e.target as HTMLInputElement).value;
                    setMessages([...messages, { role: 'user', text }]);
                    (e.target as HTMLInputElement).value = '';
                    setTyping(true);
                    setTimeout(() => {
                      setTyping(false);
                      setMessages(prev => [...prev, { role: 'ai', text: "That sounds like a great strategy! Using AI to automate the first touch point is exactly what I recommend for scaling." }]);
                    }, 2000);
                  }
                }}
              />
              <button className="btn-primary" style={{ padding: '0.75rem' }}>
                <Zap size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
