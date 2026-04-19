"use client";

import { 
  Users, 
  Search, 
  Filter, 
  Download, 
  MoreVertical, 
  Tag as TagIcon,
  ChevronLeft,
  ChevronRight,
  Mail,
  Phone,
  BarChart2
} from "lucide-react";
import "./leads.css";

const leads = [
  { id: 1, name: "Sarah Jenkins", handle: "@sarah_j", email: "sarah@gmail.com", phone: "+1 234 567 890", segments: ["Warm", "Instagram"], score: 85, lastSeen: "2m ago" },
  { id: 2, name: "Marcus Wright", handle: "@mwright_dev", email: "marcus@dev.io", phone: "+1 987 654 321", segments: ["Hot", "WhatsApp", "Customer"], score: 98, lastSeen: "15m ago" },
  { id: 3, name: "Elena Petrova", handle: "@elena_creat", email: "elena@design.ru", phone: "N/A", segments: ["Prospect", "Instagram"], score: 42, lastSeen: "1h ago" },
  { id: 4, name: "Jason Kim", handle: "@jkim_biz", email: "jason@kim.co", phone: "+82 10 1234 5678", segments: ["Warm", "Telegram"], score: 76, lastSeen: "4h ago" },
  { id: 5, name: "Taylor Swift", handle: "@taylorswift", email: "taylor@swift.me", phone: "N/A", segments: ["Prospect", "Instagram"], score: 99, lastSeen: "1d ago" },
  { id: 6, name: "Alex Chen", handle: "@achen_vlogs", email: "alex@chen.com", phone: "+65 9123 4567", segments: ["Warm", "Instagram"], score: 64, lastSeen: "2d ago" },
];

export default function Leads() {
  return (
    <div className="leads-container animate-fade-in">
      <div className="automation-header">
        <div>
          <h1>Audience Base (CRM)</h1>
          <p>Manage your leads, segments, and contact history.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="glass" style={{ padding: '0.75rem 1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-main)', border: '1px solid var(--border)', cursor: 'pointer', borderRadius: '10px' }}>
            <Download size={18} />
            <span>Export CSV</span>
          </button>
          <button className="btn-primary">
            <Users size={20} />
            <span>Import Base</span>
          </button>
        </div>
      </div>

      <div className="leads-filters">
        <div className="search-bar glass" style={{ width: '400px', padding: '0.6rem 1rem' }}>
          <Search size={16} color="var(--text-dim)" />
          <input 
            type="text" 
            placeholder="Search leads by name, email, or handle..." 
            style={{ background: 'transparent', border: 'none', color: 'var(--text-main)', marginLeft: '0.5rem', outline: 'none', width: '100%' }}
          />
        </div>
        
        <div className="filter-group">
          <div className="date-picker glass">
            <Filter size={16} />
            <span>Segments</span>
          </div>
          <div className="date-picker glass">
            <BarChart2 size={16} />
            <span>Min Score: 50</span>
          </div>
        </div>
      </div>

      <div className="leads-table-container glass" style={{ overflow: 'hidden' }}>
        <table className="leads-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Contact Info</th>
              <th>Segments & Tags</th>
              <th>Lead Score</th>
              <th>Last Seen</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead.id} className="glass-hover">
                <td>
                  <div className="lead-user">
                    <div className="lead-avatar">{lead.name.split(' ').map(n => n[0]).join('')}</div>
                    <div className="lead-info">
                      <span className="name">{lead.name}</span>
                      <span className="handle">{lead.handle}</span>
                    </div>
                  </div>
                </td>
                <td>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    <div className="lead-contact" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Mail size={12} color="var(--text-dim)" />
                      {lead.email}
                    </div>
                    {lead.phone !== "N/A" && (
                      <div className="lead-contact" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Phone size={12} color="var(--text-dim)" />
                        {lead.phone}
                      </div>
                    )}
                  </div>
                </td>
                <td>
                  <div className="lead-segments">
                    {lead.segments.map((seg, i) => (
                      <span key={i} className={`segment-pill ${seg.toLowerCase()}`}>
                        {seg}
                      </span>
                    ))}
                    <button className="icon-btn" style={{ padding: 0 }}><TagIcon size={14} /></button>
                  </div>
                </td>
                <td>
                  <div className="score-badge" style={{ color: lead.score > 80 ? '#10b981' : lead.score > 50 ? 'var(--highlight)' : 'var(--text-dim)' }}>
                    {lead.score}
                  </div>
                </td>
                <td>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>{lead.lastSeen}</span>
                </td>
                <td>
                  <MoreVertical size={18} className="action-menu" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pagination">
        <div>Showing 6 of 24,892 leads</div>
        <div className="page-controls">
          <button className="page-btn"><ChevronLeft size={16} /></button>
          <button className="page-btn active">1</button>
          <button className="page-btn">2</button>
          <button className="page-btn">3</button>
          <span style={{ margin: '0 0.5rem' }}>...</span>
          <button className="page-btn">415</button>
          <button className="page-btn"><ChevronRight size={16} /></button>
        </div>
      </div>
    </div>
  );
}
