"use client";

import { 
  TrendingUp, 
  Zap, 
  Gift, 
  Share2, 
  Plus, 
  Camera, 
  Instagram, 
  Users, 
  ArrowUpRight,
  MoreVertical,
  PlayCircle
} from "lucide-react";
import "./growth.css";

const campaigns = [
  { id: 1, title: 'Comment "FAST" for Cheat Sheet', type: 'Comment Growth', triggers: '8.4k', growth: '+24%', status: 'active', color: 'var(--primary)' },
  { id: 2, title: 'Summer Solstice Giveaway', type: 'Viral Giveaway', triggers: '12.1k', growth: '+56%', status: 'active', color: 'var(--highlight)' },
  { id: 3, title: 'Course Beta Waitlist', type: 'Conversion', triggers: '2.1k', growth: '+12%', status: 'paused', color: 'var(--accent)' },
];

const leaders = [
  { rank: 1, name: "Jessica L.", referrals: 142, reward: "Free iPad Pro" },
  { rank: 2, name: "Marcus W.", referrals: 98, reward: "Course Lifetime" },
  { rank: 3, name: "Elena P.", referrals: 84, reward: "$100 Gift Card" },
];

export default function GrowthTools() {
  return (
    <div className="growth-container animate-fade-in">
      <div className="automation-header">
        <div>
          <h1>Growth Campaigns</h1>
          <p>Viral loops and comment-to-DM campaigns to skyrocket your reach.</p>
        </div>
        <button className="btn-primary">
          <Plus size={20} />
          <span>Launch Campaign</span>
        </button>
      </div>

      <div className="campaign-grid">
        {campaigns.map(camp => (
          <div key={camp.id} className="campaign-card glass glass-hover">
            <div className="campaign-image" style={{ borderColor: camp.color }}>
              <div className="campaign-type-badge">{camp.type}</div>
              <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: `linear-gradient(135deg, rgba(0,0,0,0.4), ${camp.color}22)` }}>
                {camp.type.includes('Comment') ? <Instagram size={48} color={camp.color} /> : <Gift size={48} color={camp.color} />}
              </div>
            </div>
            
            <h4 style={{ fontSize: '1.05rem', fontWeight: 600 }}>{camp.title}</h4>
            
            <div className="campaign-stats">
              <div className="campaign-stat-item">
                <span className="campaign-stat-value">{camp.triggers}</span>
                <span className="campaign-stat-label">Opt-ins</span>
              </div>
              <div className="campaign-stat-item">
                <span className="campaign-stat-value" style={{ color: '#10b981', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                  {camp.growth}
                  <ArrowUpRight size={14} />
                </span>
                <span className="campaign-stat-label">Virality</span>
              </div>
              <div className="campaign-stat-item">
                <span className="campaign-stat-value">12%</span>
                <span className="campaign-stat-label">Conv.</span>
              </div>
            </div>

            <div className="campaign-footer">
              <div className={`status-badge ${camp.status}`}>
                <div className={`dot ${camp.status}`}></div>
                {camp.status.charAt(0).toUpperCase() + camp.status.slice(1)}
              </div>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button className="icon-btn"><PlayCircle size={18} /></button>
                <button className="icon-btn"><MoreVertical size={18} /></button>
              </div>
            </div>
          </div>
        ))}

        <div className="campaign-card glass" style={{ borderStyle: 'dashed', justifyContent: 'center', alignItems: 'center', textAlign: 'center', cursor: 'pointer' }}>
          <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
            <Share2 size={24} color="var(--text-dim)" />
          </div>
          <h4 style={{ color: 'var(--text-dim)' }}>New Viral Template</h4>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)', marginTop: '0.5rem', maxWidth: '200px' }}>
            Choose from 50+ proven growth frameworks.
          </p>
        </div>
      </div>

      <div className="referral-leaderboard glass" style={{ padding: '2rem', marginTop: '3rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h3 className="section-title">Referral Leaderboard</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>Top referrers for your "August Masterclass" campaign.</p>
          </div>
          <button className="glass" style={{ padding: '0.6rem 1rem', borderRadius: '8px', border: '1px solid var(--border)', color: 'white' }}>
            Refreshes in 12h
          </button>
        </div>

        <div className="leaderboard-table">
          <div className="leaderboard-row" style={{ color: 'var(--text-dim)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            <div style={{ display: 'flex', gap: '2rem' }}>
              <div className="leaderboard-rank">#</div>
              <div>Ambassador</div>
            </div>
            <div style={{ display: 'flex', gap: '4rem' }}>
              <div style={{ width: '100px' }}>Referrals</div>
              <div style={{ width: '150px' }}>Current Reward</div>
            </div>
          </div>
          
          {leaders.map(lead => (
            <div key={lead.rank} className="leaderboard-row glass-hover">
              <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                <div className="leaderboard-rank">{lead.rank}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div className="lead-avatar" style={{ width: '32px', height: '32px', fontSize: '0.7rem' }}>{lead.name.split(' ').map(n => n[0]).join('')}</div>
                  <span style={{ fontWeight: 600 }}>{lead.name}</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '4rem', alignItems: 'center' }}>
                <div style={{ width: '100px', fontWeight: 700, color: 'var(--accent)' }}>{lead.referrals}</div>
                <div style={{ width: '150px', fontSize: '0.9rem' }}>{lead.reward}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
