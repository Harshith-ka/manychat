"use client";

import { 
  Instagram, 
  Smartphone, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  Settings, 
  RefreshCcw,
  ShieldCheck,
  Zap,
  ExternalLink,
  Lock
} from "lucide-react";
import "./platforms.css";

export default function Platforms() {
  return (
    <div className="platforms-container animate-fade-in">
      <div className="automation-header">
        <div>
          <h1>Platform Integrations</h1>
          <p>Connect your social accounts and manage integration health.</p>
        </div>
      </div>

      <div className="platforms-grid">
        <div className="platform-card glass glass-hover">
          <div className="platform-icon-large" style={{ color: '#E1306C' }}>
            <Instagram size={36} />
          </div>
          <h3 className="platform-name">Instagram</h3>
          <p className="platform-desc">
            Automate DMs, Story replies, and Comments. The most powerful channel for creators.
          </p>
          <div className="platform-meta">
            <div className="health-indicator good">
              <CheckCircle2 size={14} />
              Connected: @alex_rivers
            </div>
            <div style={{ color: 'var(--text-dim)', fontSize: '0.8rem' }}>Latency: 12ms</div>
          </div>
          <button className="connection-btn" style={{ background: 'rgba(255,255,255,0.05)', color: 'white' }}>
            Reconnect Account
          </button>
        </div>

        <div className="platform-card glass glass-hover">
          <div className="platform-icon-large" style={{ color: '#25D366' }}>
            <Smartphone size={36} />
          </div>
          <h3 className="platform-name">WhatsApp</h3>
          <p className="platform-desc">
            Official Cloud API integration. Best for high-ticket sales and customer support.
          </p>
          <div className="platform-meta">
            <div className="health-indicator critical">
              <AlertCircle size={14} />
              Token Expired
            </div>
          </div>
          <button className="connection-btn" style={{ background: 'var(--primary)', borderColor: 'var(--primary)' }}>
            Fix Connection
          </button>
        </div>

        <div className="platform-card glass glass-hover">
          <div className="platform-icon-large" style={{ color: '#0088cc' }}>
            <Send size={36} />
          </div>
          <h3 className="platform-name">Telegram</h3>
          <p className="platform-desc">
            Connect your Telegram bots to manage community groups and broadcasts.
          </p>
          <div className="platform-meta">
            <div className="health-indicator good">
              <CheckCircle2 size={14} />
              Active
            </div>
          </div>
          <button className="connection-btn" style={{ background: 'rgba(255,255,255,0.05)', color: 'white' }}>
            Manage Bot
          </button>
        </div>
      </div>

      <div className="settings-card glass">
        <h3 className="section-title" style={{ marginBottom: '2rem' }}>Global Connection Settings</h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <ShieldCheck size={20} color="var(--primary)" />
              <h4 style={{ fontSize: '1rem' }}>Data Privacy & Security</h4>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)', lineHeight: 1.5, marginBottom: '1.5rem' }}>
              Your integration tokens are encrypted using AES-256-GCM. We never store your account passwords.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button className="glass" style={{ padding: '0.6rem 1rem', borderRadius: '8px', border: '1px solid var(--border)', color: 'white', fontSize: '0.8rem', cursor: 'pointer' }}>
                Rotate API Keys
              </button>
              <button className="glass" style={{ padding: '0.6rem 1rem', borderRadius: '8px', border: '1px solid var(--border)', color: 'white', fontSize: '0.8rem', cursor: 'pointer' }}>
                View Audit Logs
              </button>
            </div>
          </div>

          <div style={{ borderLeft: '1px solid var(--border)', paddingLeft: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <Zap size={20} color="var(--accent)" />
              <h4 style={{ fontSize: '1rem' }}>Webhook Configuration</h4>
            </div>
            <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '12px', border: '1px solid var(--border)', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>Primary Webhook URL</span>
                <span style={{ fontSize: '0.75rem', color: '#10b981' }}>Active</span>
              </div>
              <div style={{ fontSize: '0.85rem', fontFamily: 'monospace', color: 'var(--accent)', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                hooks.creator.ai/v1/ig/callback/7y92...
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', fontSize: '0.8rem', color: 'var(--text-dim)' }}>
              <RefreshCcw size={14} />
              Last health check: 4 mins ago
            </div>
          </div>
        </div>
      </div>

      <div className="glass" style={{ marginTop: '2rem', padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(124, 58, 237, 0.05)', border: '1px solid rgba(124, 58, 237, 0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(124, 58, 237, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Lock size={18} color="var(--primary)" />
          </div>
          <div>
            <div style={{ fontWeight: 600 }}>Need more integrations?</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>Discord and Twitter DM support coming Q3 2024.</div>
          </div>
        </div>
        <button className="btn-primary" style={{ padding: '0.6rem 1.25rem' }}>
          Get Beta Access
          <ExternalLink size={16} />
        </button>
      </div>
    </div>
  );
}
