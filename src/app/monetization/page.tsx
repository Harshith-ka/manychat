"use client";

import { 
  DollarSign, 
  ShoppingCart, 
  CreditCard, 
  ArrowRight, 
  Plus, 
  Copy, 
  Zap, 
  BarChart3, 
  Package,
  ExternalLink,
  ChevronDown
} from "lucide-react";
import "./monetization.css";

const products = [
  { id: 1, name: "90-Day Content Accelerator", price: "$497", sales: 84, revenue: "$41,748" },
  { id: 2, name: "AI Automation PDF Guide", price: "$19", sales: 1242, revenue: "$23,598" },
  { id: 3, name: "Private Coaching Call", price: "$199", sales: 32, revenue: "$6,368" },
];

export default function Monetization() {
  return (
    <div className="monetization-container animate-fade-in">
      <div className="automation-header">
        <div>
          <h1>Monetization Console</h1>
          <p>Turn your DMs into a high-converting sales machine.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="glass" style={{ padding: '0.75rem 1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-main)', border: '1px solid var(--border)', cursor: 'pointer', borderRadius: '10px' }}>
            <BarChart3 size={18} />
            <span>Revenue Analytics</span>
          </button>
          <button className="btn-primary">
            <Plus size={20} />
            <span>Create Product</span>
          </button>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card glass">
          <div className="stat-header">
            <div className="stat-icon green"><DollarSign size={22} /></div>
            <div className="stat-trend up">+18%</div>
          </div>
          <div className="stat-value">$71,714</div>
          <div className="stat-label">Total DM Sales</div>
        </div>
        <div className="stat-card glass">
          <div className="stat-header">
            <div className="stat-icon cyan"><ShoppingCart size={22} /></div>
            <div className="stat-trend up">+12%</div>
          </div>
          <div className="stat-value">1,358</div>
          <div className="stat-label">Units Sold via Chat</div>
        </div>
        <div className="stat-card glass">
          <div className="stat-header">
            <div className="stat-icon orange"><Zap size={22} /></div>
            <div className="stat-trend up">+5.4%</div>
          </div>
          <div className="stat-value">6.8%</div>
          <div className="stat-label">Funnel Conv. Rate</div>
        </div>
      </div>

      <div className="monetization-grid">
        <div className="monetization-left">
          <h3 className="section-title" style={{ marginBottom: '1.5rem' }}>Active Products</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
            {products.map(product => (
              <div key={product.id} className="product-card glass glass-hover">
                <div className="product-image-placeholder">
                  <Package size={48} color="rgba(255,255,255,0.1)" />
                </div>
                <h4 className="product-title">{product.name}</h4>
                <div style={{ display: 'flex', gap: '1.5rem', marginTop: '0.5rem' }}>
                  <div style={{ fontSize: '0.8rem' }}>
                    <div style={{ color: 'var(--text-dim)' }}>Sales</div>
                    <div style={{ fontWeight: 600 }}>{product.sales}</div>
                  </div>
                  <div style={{ fontSize: '0.8rem' }}>
                    <div style={{ color: 'var(--text-dim)' }}>Earnings</div>
                    <div style={{ fontWeight: 600 }}>{product.revenue}</div>
                  </div>
                </div>
                <div className="payment-link-row">
                  <CreditCard size={14} color="var(--text-dim)" />
                  <span className="link-text">pay.creator.ai/p/{product.id}x92</span>
                  <Copy size={14} color="var(--text-dim)" style={{ cursor: 'pointer' }} />
                </div>
                <div className="product-meta">
                  <div className="product-price">{product.price}</div>
                  <button className="icon-btn"><ChevronDown size={20} /></button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="monetization-right">
          <div className="glass" style={{ padding: '2rem' }}>
            <h3 className="section-title">Sales Funnel Preview</h3>
            <p style={{ color: 'var(--text-dim)', fontSize: '0.85rem', marginBottom: '2rem' }}>
              Optimized flow for "90-Day Accelerator"
            </p>
            
            <div className="funnel-container">
              <div className="funnel-step">
                <div className="step-icon">
                  <Zap size={18} color="var(--highlight)" />
                </div>
                <div className="step-info">
                  <div className="step-title">Trigger: Keyword "GUIDE"</div>
                  <div className="step-desc">User sends "GUIDE" in any DM or comment.</div>
                </div>
              </div>
              
              <div className="funnel-step">
                <div className="step-icon">
                  <ShoppingCart size={18} color="var(--primary)" />
                </div>
                <div className="step-info">
                  <div className="step-title">Offer: Product PDF</div>
                  <div className="step-desc">Send automated link to pricing & curriculum.</div>
                </div>
              </div>
              
              <div className="funnel-step">
                <div className="step-icon">
                  <CreditCard size={18} color="var(--accent)" />
                </div>
                <div className="step-info">
                  <div className="step-title">Payment Link</div>
                  <div className="step-desc">Interactive button with checkout link.</div>
                </div>
              </div>
              
              <div className="funnel-step">
                <div className="step-icon" style={{ background: 'rgba(124, 58, 237, 0.2)', borderColor: 'var(--primary)' }}>
                  <Plus size={18} color="var(--primary)" />
                </div>
                <div className="step-info" style={{ borderBottom: 'none' }}>
                  <div className="step-title">Upsell Sequence</div>
                  <div className="step-desc">Wait 24h → Send "One-on-one Intro" offer.</div>
                </div>
              </div>
            </div>

            <button className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
              Edit Funnel Flow
              <ArrowRight size={18} />
            </button>
          </div>

          <div className="glass" style={{ padding: '1.5rem', marginTop: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <ExternalLink size={20} color="var(--accent)" />
                <h4 style={{ fontSize: '0.9rem' }}>Stripe Connection</h4>
              </div>
              <div className="status-badge active">
                <div className="dot active"></div>
                Active
              </div>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>
              Connected to Alex Rivers (alex@rivers.co)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
