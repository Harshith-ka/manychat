"use client";

import { 
  BarChart3, 
  TrendingUp, 
  MousePointer2, 
  MessageSquare, 
  Calendar,
  Download,
  Info,
  Instagram,
  Smartphone,
  Send
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';
import "./analytics.css";

const revenueData = [
  { name: 'Mon', revenue: 4200, sales: 12 },
  { name: 'Tue', revenue: 3800, sales: 10 },
  { name: 'Wed', revenue: 6500, sales: 18 },
  { name: 'Thu', revenue: 5100, sales: 14 },
  { name: 'Fri', revenue: 7200, sales: 22 },
  { name: 'Sat', revenue: 8400, sales: 26 },
  { name: 'Sun', revenue: 9100, sales: 30 },
];

const trafficData = [
  { name: 'Mon', ig: 2400, wa: 1200 },
  { name: 'Tue', ig: 3100, wa: 1500 },
  { name: 'Wed', ig: 4200, wa: 2100 },
  { name: 'Thu', ig: 3800, wa: 1800 },
  { name: 'Fri', ig: 5100, wa: 2800 },
  { name: 'Sat', ig: 6200, wa: 3100 },
  { name: 'Sun', ig: 5800, wa: 2900 },
];

export default function Analytics() {
  return (
    <div className="analytics-container animate-fade-in">
      <div className="automation-header">
        <div>
          <h1>Insights & ROI</h1>
          <p>Detailed performance breakdown of your automated funnels.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <div className="date-picker glass">
            <Calendar size={18} />
            <span>Apr 12 - Apr 19, 2024</span>
          </div>
          <button className="glass" style={{ padding: '0.75rem 1.25rem', border: '1px solid var(--border)', borderRadius: '10px', color: 'white', display: 'flex', gap: '0.5rem', alignItems: 'center', cursor: 'pointer' }}>
            <Download size={18} />
            <span>Report</span>
          </button>
        </div>
      </div>

      <div className="analytics-grid">
        <div className="analytics-card glass">
          <div className="analytics-header">
            <h3 className="section-title">Revenue Forecast</h3>
            <div className="metric-item">
              <span className="metric-value">$44,300</span>
              <span className="metric-label">7D Total</span>
            </div>
          </div>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'var(--text-dim)', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: 'var(--text-dim)', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-deep)', border: '1px solid var(--border)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--accent)' }}
                />
                <Bar dataKey="revenue" fill="var(--primary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="analytics-card glass">
          <div className="analytics-header">
            <h3 className="section-title">Message Engagement</h3>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <div className="metric-item">
                <span className="metric-value" style={{ color: 'var(--accent)' }}>84%</span>
                <span className="metric-label">Open Rate</span>
              </div>
              <div className="metric-item">
                <span className="metric-value" style={{ color: 'var(--highlight)' }}>22%</span>
                <span className="metric-label">Reply Rate</span>
              </div>
            </div>
          </div>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <LineChart data={trafficData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'var(--text-dim)', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: 'var(--text-dim)', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-deep)', border: '1px solid var(--border)', borderRadius: '8px' }}
                />
                <Line type="monotone" dataKey="ig" stroke="var(--primary)" strokeWidth={3} dot={{ fill: 'var(--primary)', r: 4 }} />
                <Line type="monotone" dataKey="wa" stroke="var(--accent)" strokeWidth={3} dot={{ fill: 'var(--accent)', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="analytics-grid">
        <div className="analytics-card glass">
          <h3 className="section-title" style={{ marginBottom: '2rem' }}>Conversion Funnel</h3>
          <div className="funnel-chart">
            <div className="funnel-level">
              <div className="funnel-bar-container">
                <div className="funnel-bar" style={{ width: '100%' }}>Triggers: 24,892</div>
              </div>
              <div className="funnel-conversion">100%</div>
            </div>
            <div className="funnel-level">
              <div className="funnel-bar-container">
                <div className="funnel-bar" style={{ width: '84%', background: 'rgba(124, 58, 237, 0.8)' }}>Opened: 20,909</div>
              </div>
              <div className="funnel-conversion">84%</div>
            </div>
            <div className="funnel-level">
              <div className="funnel-bar-container">
                <div className="funnel-bar" style={{ width: '32%', background: 'rgba(124, 58, 237, 0.6)' }}>CTA Clicked: 7,965</div>
              </div>
              <div className="funnel-conversion">32%</div>
            </div>
            <div className="funnel-level">
              <div className="funnel-bar-container">
                <div className="funnel-bar" style={{ width: '6.8%', background: 'var(--highlight)' }}>Purchased: 1,692</div>
              </div>
              <div className="funnel-conversion">6.8%</div>
            </div>
          </div>
          <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', padding: '1rem', background: 'rgba(124, 58, 237, 0.1)', borderRadius: '12px', border: '1px solid rgba(124, 58, 237, 0.2)' }}>
            <Info size={18} color="var(--primary)" style={{ flexShrink: 0 }} />
            <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>
              Your conversion rate is <b>2.4% higher</b> than the industry average for Digital Product creators.
            </p>
          </div>
        </div>

        <div className="analytics-card glass">
          <h3 className="section-title" style={{ marginBottom: '2rem' }}>Platform ROI Breakdown</h3>
          <div className="platform-breakdown">
            <div className="platform-row">
              <div className="platform-info">
                <Instagram size={18} color="#E1306C" />
                <span>Instagram DMs</span>
              </div>
              <div className="platform-progress-bg">
                <div className="platform-progress-fill" style={{ width: '72%', background: '#E1306C' }}></div>
              </div>
              <div style={{ fontWeight: 700 }}>$51,200</div>
            </div>
            
            <div className="platform-row">
              <div className="platform-info">
                <Smartphone size={18} color="#25D366" />
                <span>WhatsApp</span>
              </div>
              <div className="platform-progress-bg">
                <div className="platform-progress-fill" style={{ width: '18%', background: '#25D366' }}></div>
              </div>
              <div style={{ fontWeight: 700 }}>$12,850</div>
            </div>

            <div className="platform-row">
              <div className="platform-info">
                <Send size={18} color="#0088cc" />
                <span>Telegram</span>
              </div>
              <div className="platform-progress-bg">
                <div className="platform-progress-fill" style={{ width: '10%', background: '#0088cc' }}></div>
              </div>
              <div style={{ fontWeight: 700 }}>$7,664</div>
            </div>
          </div>

          <div style={{ marginTop: '3rem' }}>
            <h4 style={{ fontSize: '0.9rem', marginBottom: '1rem', color: 'var(--text-dim)' }}>Top Performing Tags</h4>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <div className="glass" style={{ padding: '0.5rem 1rem', borderRadius: '8px', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--primary)', fontWeight: 700 }}>#High-Intent</span> - 82% Conv.
              </div>
              <div className="glass" style={{ padding: '0.5rem 1rem', borderRadius: '8px', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--accent)', fontWeight: 700 }}>#Reel-Lead</span> - 12k Triggers
              </div>
              <div className="glass" style={{ padding: '0.5rem 1rem', borderRadius: '8px', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--highlight)', fontWeight: 700 }}>#Course-Buyer</span> - $42k Rev.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
