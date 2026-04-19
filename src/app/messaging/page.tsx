"use client";

import { useState } from "react";
import { 
  Plus, 
  Search, 
  MoreHorizontal, 
  Send, 
  Paperclip, 
  Smile, 
  Image as ImageIcon,
  CheckCheck,
  Zap,
  Tag,
  History,
  Info
} from "lucide-react";
import "./messaging.css";

const chatList = [
  { id: 1, name: "Sarah Jenkins", avatar: "SJ", time: "2m", preview: "When does the next cohort start?", active: true, unread: 2 },
  { id: 2, name: "Marcus Wright", avatar: "MW", time: "15m", preview: "Thanks for the guide! 🚀", active: false, unread: 0 },
  { id: 3, name: "Elena Petrova", avatar: "EP", time: "1h", preview: "Is there a discount for groups?", active: false, unread: 0 },
  { id: 4, name: "Jason Kim", avatar: "JK", time: "4h", preview: "Just booked the call.", active: false, unread: 0 },
  { id: 5, name: "Taylor Swift", avatar: "TS", time: "1d", preview: "I love your content!", active: false, unread: 0 },
];

export default function Messaging() {
  const [activeChat, setActiveChat] = useState(chatList[0]);

  return (
    <div className="messaging-container animate-fade-in">
      <div className="messaging-layout">
        {/* Inbox Sidebar */}
        <div className="inbox-sidebar glass">
          <div className="inbox-header">
            <h3>Shared Inbox</h3>
            <button className="icon-btn"><Plus size={20} /></button>
          </div>
          <div style={{ padding: '0.75rem' }}>
            <div className="search-bar glass" style={{ width: '100%', padding: '0.4rem 0.75rem' }}>
              <Search size={14} color="var(--text-dim)" />
              <input type="text" placeholder="Search chats..." style={{ fontSize: '0.8rem', background: 'transparent', border: 'none', color: 'white', outline: 'none' }} />
            </div>
          </div>
          <div className="chat-list">
            {chatList.map(chat => (
              <div 
                key={chat.id} 
                className={`chat-item ${chat.id === activeChat.id ? 'active' : ''}`}
                onClick={() => setActiveChat(chat)}
              >
                <div className="chat-avatar">{chat.avatar}</div>
                <div className="chat-info">
                  <div className="chat-name">
                    {chat.name}
                    <span className="chat-time">{chat.time}</span>
                  </div>
                  <div className="chat-preview">{chat.preview}</div>
                </div>
                {chat.unread > 0 && <div className="pulse-dot" style={{ width: '6px', height: '6px' }}></div>}
              </div>
            ))}
          </div>
        </div>

        {/* Chat Window */}
        <div className="chat-window glass">
          <div className="chat-window-header">
            <div className="chat-avatar" style={{ width: '36px', height: '36px' }}>{activeChat.avatar}</div>
            <div style={{ flex: 1 }}>
              <h4 style={{ fontSize: '0.95rem' }}>{activeChat.name}</h4>
              <p style={{ fontSize: '0.75rem', color: '#10b981' }}>Active on Instagram</p>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button className="icon-btn"><Zap size={18} /></button>
              <button className="icon-btn"><MoreHorizontal size={18} /></button>
            </div>
          </div>

          <div className="chat-messages">
            <div className="message-bubble received">
              Hey there! I just watched your latest Reel about AI automation. 
              I'm really interested in your course but wanted to know when the next cohort actually starts?
            </div>
            <div className="message-bubble sent">
              Hi Sarah! Glad you enjoyed the Reel. 🚀 
              The next cohort starts on June 1st. We have about 5 spots left for the early bird discount.
              <div className="quick-replies">
                <button className="quick-reply-btn">See Curriculum</button>
                <button className="quick-reply-btn">Book Intro Call</button>
              </div>
            </div>
            <div className="message-bubble received">
              That's perfect! Can you send me the curriculum PDF?
            </div>
            <div style={{ alignSelf: 'center', fontSize: '0.75rem', color: 'var(--text-dim)', margin: '1rem 0' }}>
              AI Assistant triggered keyword "GUIDE"
            </div>
            <div className="message-bubble sent">
              Absolutely! Here is the link to the 2024 Course Roadmap: [Link]
              Let me know if you have any questions after reviewing it!
            </div>
          </div>

          <div className="chat-input-area">
            <div className="input-container">
              <Plus size={20} color="var(--text-dim)" style={{ cursor: 'pointer' }} />
              <input type="text" placeholder="Message Sarah Jenkins..." />
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <Smile size={20} color="var(--text-dim)" style={{ cursor: 'pointer' }} />
                <ImageIcon size={20} color="var(--text-dim)" style={{ cursor: 'pointer' }} />
                <button 
                  style={{ 
                    background: 'var(--primary)', 
                    border: 'none', 
                    color: 'white', 
                    width: '32px', 
                    height: '32px', 
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer'
                  }}
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* User Details Sidebar */}
        <div className="user-details glass">
          <div className="detail-section">
            <div className="detail-title">About User</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <div className="chat-avatar" style={{ width: '48px', height: '48px' }}>{activeChat.avatar}</div>
              <div>
                <div style={{ fontWeight: 600 }}>{activeChat.name}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>@sarah_creates</div>
              </div>
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)', lineHeight: 1.4 }}>
              Lifestyle creator from London. Interested in AI and Workflow automation.
            </div>
          </div>

          <div className="detail-section">
            <div className="detail-title">Platform Tags</div>
            <div className="tag-list">
              <span className="user-tag">Prospect</span>
              <span className="user-tag">AI-Interested</span>
              <span className="user-tag">Instagram</span>
              <button className="icon-btn" style={{ padding: 0 }}><Plus size={14} /></button>
            </div>
          </div>

          <div className="detail-section">
            <div className="detail-title">Recent Interactions</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem', fontSize: '0.75rem' }}>
                <CheckCheck size={14} color="#10b981" />
                <span>Opened "Price List"</span>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', fontSize: '0.75rem' }}>
                <History size={14} color="var(--text-dim)" />
                <span>Triggered "GUIDE" flow</span>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', fontSize: '0.75rem' }}>
                <Tag size={14} color="var(--primary)" />
                <span>Tagged as "High Intent"</span>
              </div>
            </div>
          </div>

          <button 
            className="glass" 
            style={{ 
              width: '100%', 
              padding: '0.75rem', 
              borderRadius: '10px', 
              border: '1px solid var(--border)', 
              color: 'white', 
              fontSize: '0.85rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              cursor: 'pointer'
            }}
          >
            <Info size={16} />
            View Full CRM Profile
          </button>
        </div>
      </div>
    </div>
  );
}
