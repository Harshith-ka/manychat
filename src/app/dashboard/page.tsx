"use client";

import { 
  Users, 
  MessageSquare, 
  MousePointer2, 
  TrendingUp, 
  Calendar, 
  ArrowUpRight, 
  ArrowDownRight,
  PlusCircle,
  Zap,
  Layout
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import "./dashboard.css";

const data = [
  { name: 'Mon', messages: 4000, replies: 2400 },
  { name: 'Tue', messages: 3000, replies: 1398 },
  { name: 'Wed', messages: 2000, replies: 9800 },
  { name: 'Thu', messages: 2780, replies: 3908 },
  { name: 'Fri', messages: 1890, replies: 4800 },
  { name: 'Sat', messages: 2390, replies: 3800 },
  { name: 'Sun', messages: 3490, replies: 4300 },
];

const stats = [
  { label: "Total Subscribers", value: "24,892", trend: "+12.5%", icon: Users, color: "violet", up: true },
  { label: "Reply Rate", value: "84.2%", trend: "+5.2%", icon: MessageSquare, color: "cyan", up: true },
  { label: "Link CTR", value: "18.4%", trend: "-2.1%", icon: MousePointer2, color: "orange", up: false },
  { label: "Total Revenue", value: "$42,850", trend: "+24.8%", icon: TrendingUp, color: "green", up: true },
];

const activity = [
  { user: "Sarah J.", action: "Opted into 'Summer Giveaway'", time: "2 mins ago" },
  { user: "Mike D.", action: "Purchased 'AI Course Bundle'", time: "15 mins ago" },
  { user: "Elena P.", action: "Started 'Welcome Flow'", time: "24 mins ago" },
  { user: "Jason K.", action: "Triggered keyword 'COACH'", time: "1 hour ago" },
];

export default function Dashboard() {
  return (
    <div className="dashboard-content animate-fade-in">
      <div className="dashboard-header">
        <div>
          <h1>Performance Overview</h1>
          <p>Welcome back, Alex. Here's what's happening today.</p>
        </div>
        <div className="date-picker glass">
          <Calendar size={18} />
          <span>Last 7 Days</span>
        </div>
      </div>

      <div className="stats-grid">
        {stats.map((stat, i) => (
          <div key={i} className="stat-card glass glass-hover">
            <div className="stat-header">
              <div className={`stat-icon ${stat.color}`}>
                <stat.icon size={22} />
              </div>
              <div className={`stat-trend ${stat.up ? 'up' : 'down'}`}>
                {stat.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {stat.trend}
              </div>
            </div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="chart-container glass">
        <div className="chart-header">
          <h3 className="section-title">Message Volume</h3>
          <div className="chart-tabs">
            <div className="chart-tab active">Messages</div>
            <div className="chart-tab">Replies</div>
          </div>
        </div>
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorMsg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#7C3AED" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: 'var(--text-dim)', fontSize: 12}}
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: 'var(--text-dim)', fontSize: 12}}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'var(--bg-deep)', 
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  color: 'var(--text-main)'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="messages" 
                stroke="#7C3AED" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorMsg)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="content-bottom-grid">
        <div className="section-card glass">
          <h3 className="section-title">Recent Activity</h3>
          <div className="activity-list">
            {activity.map((item, i) => (
              <div key={i} className="activity-item">
                <div className="activity-avatar">{item.user.charAt(0)}</div>
                <div className="activity-info">
                  <div className="activity-user">{item.user}</div>
                  <div className="activity-text">{item.action}</div>
                </div>
                <div className="activity-time">{item.time}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="section-card glass">
          <h3 className="section-title">Quick Actions</h3>
          <div className="quick-actions">
            <button className="action-btn">
              <PlusCircle className="action-icon" size={20} />
              <span>Create New Flow</span>
            </button>
            <button className="action-btn">
              <Zap className="action-icon" size={20} />
              <span>Set Automation Trigger</span>
            </button>
            <button className="action-btn">
              <Layout className="action-icon" size={20} />
              <span>Broadcast Message</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
