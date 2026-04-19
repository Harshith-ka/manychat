"use client";

import { 
  Briefcase, 
  Link as LinkIcon, 
  FileUp, 
  ExternalLink, 
  Copy, 
  Smartphone, 
  FileText, 
  Video, 
  MoreVertical,
  Download,
  Eye,
  Instagram,
  Settings
} from "lucide-react";
import "./creator-tools.css";

const assets = [
  { id: 1, name: "Instagram Strategy 2024.pdf", type: "PDF", size: "12.4 MB", downloads: 1420 },
  { id: 2, name: "Hook Library Masterclass.mp4", type: "Video", size: "1.2 GB", downloads: 840 },
  { id: 3, name: "Automation Template Bundle.zip", type: "Archive", size: "45.1 MB", downloads: 2105 },
];

export default function CreatorTools() {
  return (
    <div className="tools-container animate-fade-in">
      <div className="automation-header">
        <div>
          <h1>Creator Logistics</h1>
          <p>Host digital assets and build your unified Link-in-Bio profile.</p>
        </div>
        <button className="btn-primary">
          <FileUp size={20} />
          <span>Upload Asset</span>
        </button>
      </div>

      <div className="tools-grid">
        <div className="tools-left">
          <h3 className="section-title" style={{ marginBottom: '1.5rem' }}>Digital Fulfillment</h3>
          <div className="asset-list">
            {assets.map(asset => (
              <div key={asset.id} className="asset-card glass glass-hover">
                <div className="asset-info">
                  <div className="asset-icon">
                    {asset.type === 'PDF' ? <FileText size={22} color="var(--primary)" /> : 
                     asset.type === 'Video' ? <Video size={22} color="var(--accent)" /> : 
                     <Briefcase size={22} color="var(--highlight)" />}
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.95rem' }}>{asset.name}</h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: '0.15rem' }}>
                      {asset.type} • {asset.size} • {asset.downloads.toLocaleString()} Downloads
                    </p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <div className="payment-link-row" style={{ marginTop: 0, padding: '0.4rem 0.75rem' }}>
                    <span className="link-text">cdn.creator.ai/d/{asset.id}</span>
                    <Copy size={12} style={{ cursor: 'pointer' }} />
                  </div>
                  <button className="icon-btn"><MoreVertical size={18} /></button>
                </div>
              </div>
            ))}
          </div>

          <div className="dropzone glass" style={{ marginTop: '2rem' }}>
            <FileUp size={32} color="var(--text-dim)" style={{ marginBottom: '1rem' }} />
            <h4>Drop assets here to host</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)', marginTop: '0.5rem' }}>
              Drag PDFs, Videos, or ZIPs (Max 2GB). Automatically generates secure DM-links.
            </p>
          </div>

          <div className="audience-insight-card glass">
            <h3 className="section-title" style={{ marginBottom: '1.5rem' }}>Audience Interests</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
              <div className="glass" style={{ padding: '1rem', textAlign: 'center' }}>
                <h2 style={{ color: 'var(--primary)' }}>#1</h2>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>AI WORKFLOWS</div>
              </div>
              <div className="glass" style={{ padding: '1rem', textAlign: 'center' }}>
                <h2 style={{ color: 'var(--accent)' }}>#2</h2>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>REEL HOOKS</div>
              </div>
              <div className="glass" style={{ padding: '1rem', textAlign: 'center' }}>
                <h2 style={{ color: 'var(--highlight)' }}>#3</h2>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>FACLESS CHANNELS</div>
              </div>
            </div>
          </div>
        </div>

        <div className="tools-right">
          <div className="glass" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <h3 className="section-title">Smart Link Preview</h3>
              <button className="icon-btn"><Settings size={18} /></button>
            </div>
            
            <div className="smart-link-preview">
              <div className="phone-frame">
                <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'linear-gradient(45deg, var(--primary), var(--accent))', marginBottom: '1rem' }}></div>
                <h4 style={{ marginBottom: '0.25rem' }}>Alex Rivers</h4>
                <p style={{ fontSize: '0.7rem', color: 'var(--text-dim)', marginBottom: '1.5rem' }}>Helping you scale with AI</p>
                
                <div className="link-bio-item">🚀 90-Day Content Accelerator</div>
                <div className="link-bio-item">📚 Free AI Hook Guide</div>
                <div className="link-bio-item">🎙️ The Creator AI Podcast</div>
                <div className="link-bio-item">☕ Buy me a coffee</div>
                
                <div style={{ marginTop: 'auto', display: 'flex', gap: '1rem', color: 'var(--text-dim)' }}>
                  <Instagram size={18} />
                  <Smartphone size={18} />
                  <ExternalLink size={18} />
                </div>
              </div>

              <div style={{ marginTop: '2rem', width: '100%' }}>
                <div className="payment-link-row">
                  <LinkIcon size={14} color="var(--text-dim)" />
                  <span className="link-text">bio.creator.ai/alexrivers</span>
                  <Copy size={14} style={{ cursor: 'pointer' }} />
                </div>
                <button className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                  Customize Link-in-Bio
                  <Smartphone size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
