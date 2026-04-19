"use client";

import { useState } from "react";
import { 
  Plus, 
  MoreVertical, 
  MessageCircle, 
  Zap, 
  Hash, 
  Instagram, 
  ChevronRight,
  Filter,
  Search
} from "lucide-react";
import "./automation.css";

const keywords = [
  { id: 1, keyword: "GUIDE", triggers: 1242, flow: "Lead Magnet v1", status: "active", platform: "Instagram" },
  { id: 2, keyword: "COACH", triggers: 843, flow: "High Ticket Close", status: "active", platform: "Instagram" },
  { id: 3, keyword: "READY", triggers: 312, flow: "Quick Call Booking", status: "active", platform: "WhatsApp" },
  { id: 4, keyword: "SALE", triggers: 56, flow: "Ecom Upsell", status: "inactive", platform: "Instagram" },
];

export default function Automation() {
  const [activeTab, setActiveTab] = useState("keywords");

  return (
    <div className="automation-container animate-fade-in">
      <div className="automation-header">
        <div>
          <h1>DM Automation</h1>
          <p>Create rules to trigger flows based on user actions.</p>
        </div>
        <button className="btn-primary">
          <Plus size={20} />
          <span>New Automation</span>
        </button>
      </div>

      <div className="automation-tabs">
        <div 
          className={`automation-tab ${activeTab === 'keywords' ? 'active' : ''}`}
          onClick={() => setActiveTab('keywords')}
        >
          Keywords
        </div>
        <div 
          className={`automation-tab ${activeTab === 'comments' ? 'active' : ''}`}
          onClick={() => setActiveTab('comments')}
        >
          Comment → DM
        </div>
        <div 
          className={`automation-tab ${activeTab === 'welcome' ? 'active' : ''}`}
          onClick={() => setActiveTab('welcome')}
        >
          Welcome Messages
        </div>
      </div>

      <div className="automation-actions">
        <div className="search-bar glass" style={{ width: '300px', padding: '0.6rem 1rem' }}>
          <Search size={16} color="var(--text-dim)" />
          <input 
            type="text" 
            placeholder="Filter rules..." 
            style={{ background: 'transparent', border: 'none', color: 'var(--text-main)', marginLeft: '0.5rem', outline: 'none', width: '100%' }}
          />
        </div>
        <div className="date-picker glass">
          <Filter size={16} />
          <span>Filter</span>
        </div>
      </div>

      <div className="glass" style={{ overflow: 'hidden' }}>
        <table className="rules-table">
          <thead>
            <tr>
              <th>Trigger Type</th>
              <th>Rule / Keyword</th>
              <th>Destination Flow</th>
              <th>Total Triggers</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {keywords.map((rule) => (
              <tr key={rule.id} className="glass-hover">
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Hash size={16} color="var(--primary)" />
                    <span style={{ fontSize: '0.9rem' }}>DM Keyword</span>
                  </div>
                </td>
                <td>
                  <span className="keyword-pill">{rule.keyword}</span>
                </td>
                <td>
                  <div className="flow-preview">
                    <Zap size={14} color="var(--accent)" />
                    {rule.flow}
                    <span><ChevronRight size={14} /></span>
                  </div>
                </td>
                <td>
                  <span style={{ fontWeight: 600 }}>{rule.triggers.toLocaleString()}</span>
                </td>
                <td>
                  <div className={`status-badge ${rule.status}`}>
                    <div className={`dot ${rule.status}`}></div>
                    {rule.status.charAt(0).toUpperCase() + rule.status.slice(1)}
                  </div>
                </td>
                <td>
                  <MoreVertical size={18} className="action-menu" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {activeTab === 'comments' && (
        <div className="glass" style={{ padding: '3rem', textAlign: 'center', marginTop: '2rem' }}>
          <MessageCircle size={48} color="var(--text-dim)" style={{ marginBottom: '1rem', opacity: 0.3 }} />
          <h3>No Comment Rules Yet</h3>
          <p style={{ color: 'var(--text-dim)', maxWidth: '400px', margin: '0.5rem auto 1.5rem' }}>
            Automatically send a DM to anyone who comments a specific keyword on your Reels or Posts.
          </p>
          <button className="btn-primary" style={{ margin: '0 auto' }}>Setup Comment Rule</button>
        </div>
      )}

      {activeTab === 'welcome' && (
        <div className="glass" style={{ padding: '3rem', textAlign: 'center', marginTop: '2rem' }}>
          <Instagram size={48} color="var(--text-dim)" style={{ marginBottom: '1rem', opacity: 0.3 }} />
          <h3>Welcome Greeting</h3>
          <p style={{ color: 'var(--text-dim)', maxWidth: '400px', margin: '0.5rem auto 1.5rem' }}>
            Send a personalized message to new followers or first-time messagers.
          </p>
          <button className="btn-primary" style={{ margin: '0 auto' }}>Enable Welcome Message</button>
        </div>
      )}
    </div>
  );
}
