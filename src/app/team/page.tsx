"use client";

import { 
  Users, 
  UserPlus, 
  Mail, 
  Shield, 
  MoreVertical, 
  MessageSquare, 
  Clock, 
  CheckCircle,
  BarChart2,
  Settings,
  ChevronRight,
  UserCircle,
  TrendingUp
} from "lucide-react";
import "./team.css";

const team = [
  { id: 1, name: "Alex Rivers", role: "Owner", avatar: "AR", email: "alex@rivers.co", status: "Online", assigned: 12 },
  { id: 2, name: "Sarah Miller", role: "Manager", avatar: "SM", email: "sarah@rivers.co", status: "Away", assigned: 42 },
  { id: 3, name: "Jordan Lee", role: "Agent", avatar: "JL", email: "jordan@rivers.co", status: "Online", assigned: 24 },
  { id: 4, name: "Maria Garcia", role: "Agent", avatar: "MG", email: "maria@rivers.co", status: "Offline", assigned: 0 },
];

export default function Team() {
  return (
    <div className="team-container animate-fade-in">
      <div className="automation-header">
        <div>
          <h1>Team & Collaboration</h1>
          <p>Manage permissions and share the inbox workload.</p>
        </div>
        <button className="btn-primary">
          <UserPlus size={20} />
          <span>Invite Member</span>
        </button>
      </div>

      <div className="team-grid">
        <div className="team-left">
          <div className="team-list-card glass">
            <div className="inbox-header" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1.1rem' }}>Active Team Members</h3>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div className="search-bar glass" style={{ width: '200px', padding: '0.4rem 0.75rem' }}>
                  <input type="text" placeholder="Filter team..." style={{ fontSize: '0.8rem', background: 'transparent', border: 'none', color: 'white', outline: 'none' }} />
                </div>
              </div>
            </div>
            
            <div className="member-list">
              {team.map(member => (
                <div key={member.id} className="member-item glass-hover">
                  <div className="member-info">
                    <div className="member-avatar">{member.avatar}</div>
                    <div className="member-details">
                      <h4>{member.name}</h4>
                      <p>{member.email}</p>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '3rem' }}>
                    <div className="permission-column">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}>
                        <Shield size={14} color="var(--primary)" />
                        {member.role}
                      </div>
                    </div>
                    
                    <div style={{ width: '120px' }}>
                      <div className="assignment-badge">
                        {member.assigned} Conversations
                      </div>
                    </div>

                    <div className="member-status">
                      <div className="pulse-dot" style={{ 
                        width: '8px', 
                        height: '8px', 
                        background: member.status === 'Online' ? '#10b981' : member.status === 'Away' ? 'var(--highlight)' : 'var(--text-dim)',
                        boxShadow: `0 0 8px ${member.status === 'Online' ? '#10b981' : member.status === 'Away' ? 'var(--highlight)' : 'transparent'}`
                      }}></div>
                      {member.status}
                    </div>

                    <MoreVertical size={18} className="action-menu" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="team-right">
          <div className="team-inbox-stats glass">
            <h3 className="section-title" style={{ marginBottom: '1.5rem' }}>Inbox Performance</h3>
            
            <div className="inbox-metric">
              <span>Avg. Response Time</span>
              <span style={{ color: '#10b981' }}>12m 45s</span>
            </div>
            <div className="inbox-metric">
              <span>Resolution Rate</span>
              <span>94.2%</span>
            </div>
            <div className="inbox-metric">
              <span>Open Tickets</span>
              <span style={{ color: 'var(--highlight)' }}>78</span>
            </div>
            
            <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h4 style={{ fontSize: '0.9rem' }}>Efficiency Trend</h4>
                <TrendingUp size={16} color="var(--primary)" />
              </div>
              <div style={{ height: '4px', background: 'var(--bg-card)', borderRadius: '100px', overflow: 'hidden' }}>
                <div style={{ width: '75%', height: '100%', background: 'var(--primary)' }}></div>
              </div>
              <p style={{ fontSize: '0.7rem', color: 'var(--text-dim)', marginTop: '0.5rem' }}>
                +14% faster than last month
              </p>
            </div>
          </div>

          <div className="glass" style={{ padding: '1.5rem' }}>
            <h3 className="section-title" style={{ marginBottom: '1rem' }}>Internal Tools</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <button className="action-btn" style={{ padding: '0.75rem' }}>
                <MessageSquare size={16} className="action-icon" />
                <span style={{ fontSize: '0.85rem' }}>Team Chat (Internal)</span>
              </button>
              <button className="action-btn" style={{ padding: '0.75rem' }}>
                <Clock size={16} className="action-icon" />
                <span style={{ fontSize: '0.85rem' }}>Working Hours</span>
              </button>
              <button className="action-btn" style={{ padding: '0.75rem' }}>
                <Settings size={16} className="action-icon" />
                <span style={{ fontSize: '0.85rem' }}>Assignment Rules</span>
              </button>
            </div>
          </div>

          <div className="glass" style={{ padding: '1.5rem', marginTop: '1.5rem', background: 'rgba(6, 182, 212, 0.05)', border: '1px solid rgba(6, 182, 212, 0.1)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
              <UserCircle size={18} color="var(--accent)" />
              <h4 style={{ fontSize: '0.9rem' }}>Smart Assigning</h4>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)', lineHeight: 1.4 }}>
              Automatic handoff is currently routing **AI-unsolved** chats to **Jordan Lee**.
            </p>
            <button className="glass-hover" style={{ marginTop: '1rem', width: '100%', padding: '0.5rem', borderRadius: '6px', border: '1px solid rgba(6, 182, 212, 0.2)', color: 'var(--accent)', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer' }}>
              Change Routing
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
