"use client";

import { useState } from "react";
import { 
  Plus, 
  MessageSquare, 
  Zap, 
  GitBranch, 
  Save, 
  MousePointer2, 
  ZoomIn, 
  ZoomOut,
  Maximize,
  ArrowRight,
  Library
} from "lucide-react";
import "./flows.css";

const initialNodes = [
  { id: 1, type: 'trigger', title: 'Keyword "GUIDE"', content: 'Triggered from Instagram DM', x: 100, y: 150 },
  { id: 2, type: 'message', title: 'Send Free PDF', content: 'Here is your 2024 Creator Guide! 🚀', x: 400, y: 150 },
  { id: 3, type: 'condition', title: 'Is Customer?', content: 'Check database for email match', x: 700, y: 150 },
];

export default function FlowBuilder() {
  const [nodes, setNodes] = useState(initialNodes);
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="flows-container animate-fade-in">
      <div className="flows-toolbar">
        <div>
          <h1>Visual Flow Builder</h1>
          <p>Drag and drop nodes to build your perfect automation flow.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="glass" style={{ padding: '0.75rem 1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-main)', border: '1px solid var(--border)', cursor: 'pointer', borderRadius: '10px' }}>
            <Library size={18} />
            <span>Templates</span>
          </button>
          <button className="btn-primary" onClick={() => setNodes([...nodes, { id: nodes.length + 1, type: 'message', title: 'New Message', content: 'Type your message here...', x: 300, y: 300 }])}>
            <Save size={18} />
            <span>Publish Flow</span>
          </button>
        </div>
      </div>

      <div className="canvas-container glass">
        <svg className="connections-svg">
          <path d="M 320 200 C 360 200, 360 200, 400 200" className="connection-line" />
          <path d="M 620 200 C 660 200, 660 200, 700 200" className="connection-line" />
          <path d="M 920 180 C 960 180, 960 100, 1000 100" className="connection-line" style={{ stroke: '#10b981' }} />
          <path d="M 920 220 C 960 220, 960 300, 1000 300" className="connection-line" style={{ stroke: '#ef4444' }} />
        </svg>

        {nodes.map((node) => (
          <div 
            key={node.id} 
            className={`flow-node glass ${node.type}`}
            style={{ left: node.x, top: node.y }}
          >
            <div className="node-header">
              {node.type === 'trigger' && <Zap size={14} color="var(--highlight)" />}
              {node.type === 'message' && <MessageSquare size={14} color="var(--primary)" />}
              {node.type === 'condition' && <GitBranch size={14} color="var(--accent)" />}
              {node.type.toUpperCase()}
            </div>
            <div className="node-title">{node.title}</div>
            <div className="node-content">{node.content}</div>
            
            <div className="node-port input"></div>
            {node.type === 'condition' ? (
              <>
                <div className="node-port output true"></div>
                <div className="node-port output false"></div>
              </>
            ) : (
              <div className="node-port output"></div>
            )}
          </div>
        ))}

        <div className="canvas-overlay">
          <button className="overlay-tool"><Plus size={18} /></button>
          <button className="overlay-tool"><MousePointer2 size={18} /></button>
          <button className="overlay-tool"><ZoomIn size={18} /></button>
          <button className="overlay-tool"><ZoomOut size={18} /></button>
          <button className="overlay-tool"><Maximize size={18} /></button>
        </div>

        <button 
          className="glass-hover"
          style={{ 
            position: 'absolute', 
            bottom: '1.5rem', 
            left: '1.5rem', 
            padding: '0.75rem 1.25rem', 
            background: 'var(--bg-card)', 
            border: '1px solid var(--border)', 
            borderRadius: '10px',
            color: 'var(--text-dim)',
            fontSize: '0.85rem',
            zIndex: 20,
            cursor: 'pointer'
          }}
          onClick={() => setDrawerOpen(!drawerOpen)}
        >
          {drawerOpen ? 'Close Library' : 'Open Template Library'}
        </button>
      </div>

      <div className={`prebuilt-drawer ${drawerOpen ? 'open' : ''}`}>
        <h3 style={{ marginBottom: '1rem' }}>Prebuilt Automation Templates</h3>
        <div className="template-grid">
          <div className="template-card glass-hover">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--highlight)' }}>
              <Zap size={16} />
              <span style={{ fontSize: '0.75rem', fontWeight: 700 }}>ESSENTIAL</span>
            </div>
            <h4>Ebook Delivery</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)', marginTop: '0.25rem' }}>Auto-send a PDF link when someone comments a keyword.</p>
          </div>
          <div className="template-card glass-hover">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--accent)' }}>
              <MessageSquare size={16} />
              <span style={{ fontSize: '0.75rem', fontWeight: 700 }}>ENGAGEMENT</span>
            </div>
            <h4>Webinar Invite</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)', marginTop: '0.25rem' }}>Multi-step flow with reminder messages and link tags.</p>
          </div>
          <div className="template-card glass-hover">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--primary)' }}>
              <Zap size={16} />
              <span style={{ fontSize: '0.75rem', fontWeight: 700 }}>SALES</span>
            </div>
            <h4>Abandoned Cart</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)', marginTop: '0.25rem' }}>Follow up with users who clicked but didn't buy.</p>
          </div>
          <div className="template-card glass-hover">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--highlight)' }}>
              <Zap size={16} />
              <span style={{ fontSize: '0.75rem', fontWeight: 700 }}>LEADS</span>
            </div>
            <h4>Call Booking</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)', marginTop: '0.25rem' }}>Automated vetting flow before sending Calendly link.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
